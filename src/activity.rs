use crate::{
    model::now,
    store::{Store, read, write},
};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::{fs::File, os::unix::fs::FileExt, time::Instant};

#[derive(Serialize, Deserialize)]
pub struct Entry {
    time: u64,
    role: String,
    kind: String,
    text: String,
}

pub fn recent(store: &Store) -> Vec<Entry> {
    read(&store.file("activity.json")).unwrap_or_default()
}

pub fn record_reply(store: &Store, role: &str, text: &str) {
    let mut feed = Feed {
        role: role.to_owned(),
        entries: recent(store),
        offset: 0,
        buffer: vec![],
        last: Instant::now(),
    };
    feed.finish(store, text);
}

pub struct Feed {
    role: String,
    entries: Vec<Entry>,
    offset: u64,
    buffer: Vec<u8>,
    last: Instant,
}

impl Feed {
    pub fn new(store: &Store, role: &str, program: &str) -> Self {
        let mut feed = Self {
            role: role.to_owned(),
            entries: recent(store),
            offset: 0,
            buffer: vec![],
            last: Instant::now(),
        };
        feed.push("start", if program == "/bin/sh" { "t3" } else { program });
        feed.publish(store);
        feed
    }

    fn push(&mut self, kind: &str, text: &str) {
        let text = text.trim();
        if text.is_empty() {
            return;
        }
        let text = if text.contains("BEGIN PRIVATE KEY") || text.to_lowercase().contains("bearer ")
        {
            "[redacted]".to_string()
        } else {
            text.chars().take(1200).collect()
        };
        if self
            .entries
            .last()
            .is_some_and(|last| last.text == text && last.role == self.role && last.kind == kind)
        {
            return;
        }
        self.entries.push(Entry {
            time: now(),
            role: self.role.clone(),
            kind: kind.into(),
            text,
        });
        self.entries.drain(..self.entries.len().saturating_sub(60));
    }

    fn publish(&self, store: &Store) {
        let _ = write(&store.file("activity.json"), &self.entries);
    }

    fn event(&mut self, event: &Value) {
        if event["event"] == "step_update" {
            let step = &event["step_update"];
            match step["step_type"].as_str() {
                Some("agent_response") => self.message(&step["text_delta"]),
                Some("tool") => self.tool(&step["tool_name"]),
                _ => {}
            }
            return;
        }
        match event["type"].as_str() {
            Some("tool_call") => {
                if let Some(name) = event["tool_call"]
                    .as_object()
                    .and_then(|tools| tools.keys().next())
                {
                    self.push("tool", name.trim_end_matches("ToolCall"));
                }
            }
            Some("assistant") => {
                for part in event
                    .pointer("/message/content")
                    .and_then(Value::as_array)
                    .into_iter()
                    .flatten()
                {
                    match part["type"].as_str() {
                        Some("text") => self.message(&part["text"]),
                        Some("tool_use") => self.tool(&part["name"]),
                        _ => {}
                    }
                }
            }
            Some("item.completed" | "item.started") => {
                let item = &event["item"];
                match item["type"].as_str() {
                    Some("agent_message") => self.message(&item["text"]),
                    Some("command_execution") => self.push(
                        "tool",
                        if event["type"] == "item.started" {
                            "Running command"
                        } else {
                            "Command completed"
                        },
                    ),
                    Some("file_change") => self.push("tool", "Editing files"),
                    Some("mcp_tool_call") => self.tool(&item["tool"]),
                    _ => {}
                }
            }
            Some("text") => self.message(&event["part"]["text"]),
            Some("tool_use") => self.tool(event.pointer("/part/tool").unwrap_or(&event["name"])),

            _ => {}
        }
    }

    fn tool(&mut self, name: &Value) {
        if let Some(name) = name.as_str() {
            self.push("tool", name)
        }
    }

    fn message(&mut self, value: &Value) {
        if let Some(text) = value.as_str() {
            if let Ok(object) = serde_json::from_str::<Value>(text) {
                for key in ["hypothesis", "rationale", "summary", "reason"] {
                    if let Some(line) = object[key].as_str() {
                        self.push(key, line)
                    }
                }
            } else if !text.trim_start().starts_with('{') {
                self.push("output", text)
            }
        }
    }

    pub fn finish(&mut self, store: &Store, text: &str) {
        self.message(&Value::String(text.into()));
        self.publish(store);
    }

    // Positional reads leave the child process's shared file offset untouched.
    pub fn sample(&mut self, store: &Store, file: &File, done: bool) {
        if !done && self.last.elapsed().as_millis() < 300 {
            return;
        }
        self.last = Instant::now();
        let mut block = [0; 16384];
        let mut changed = false;
        while let Ok(size) = file.read_at(&mut block, self.offset) {
            if size == 0 {
                break;
            }
            self.offset += size as u64;
            self.buffer.extend_from_slice(&block[..size]);
            while let Some(end) = self.buffer.iter().position(|byte| *byte == b'\n') {
                if let Ok(event) = serde_json::from_slice(&self.buffer[..end]) {
                    self.event(&event);
                    changed = true;
                }
                self.buffer.drain(..=end);
            }
            if self.buffer.len() > 256 * 1024 {
                self.buffer.clear()
            }
            if !done {
                break;
            }
        }
        if changed {
            self.publish(store)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn streams_only_public_messages_and_tool_names() {
        let mut feed = Feed {
            role: "experiment".into(),
            entries: vec![],
            offset: 0,
            buffer: vec![],
            last: Instant::now(),
        };
        feed.event(&serde_json::json!({"type":"assistant","message":{"content":[{"type":"thinking","thinking":"private"},{"type":"tool_use","name":"Read","input":{"path":"private"}},{"type":"text","text":"Checking scene bounds"}]}}));
        feed.event(&serde_json::json!({"type":"item.completed","item":{"type":"agent_message","text":"Done"}}));
        assert_eq!(
            feed.entries
                .iter()
                .map(|item| item.text.as_str())
                .collect::<Vec<_>>(),
            ["Read", "Checking scene bounds", "Done"]
        );
    }
}
