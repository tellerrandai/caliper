use crate::{
    model::now,
    store::{Store, read, write},
};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::{fs::File, os::unix::fs::FileExt, time::Instant};

const PAGE: usize = 64;

#[derive(Serialize, Deserialize)]
pub struct Entry {
    #[serde(default)]
    page: u64,
    #[serde(default)]
    turn: u64,
    #[serde(default)]
    finished: bool,
    time: u64,
    role: String,
    kind: String,
    text: String,
}

pub fn recent(store: &Store) -> Vec<Entry> {
    read(&store.file("activity.json")).unwrap_or_default()
}

pub fn older(store: &Store, page: u64) -> anyhow::Result<Vec<Entry>> {
    read(&store.file(&format!("activity-{page}.json")))
}

pub fn record_reply(store: &Store, role: &str, text: &str) {
    let mut feed = Feed {
        role: role.to_owned(),
        entries: recent(store),
        offset: 0,
        buffer: vec![],
        response: String::new(),
        last: Instant::now(),
    };
    feed.finish(store, text);
}

pub struct Feed {
    role: String,
    entries: Vec<Entry>,
    offset: u64,
    buffer: Vec<u8>,
    response: String,
    last: Instant,
}

impl Feed {
    pub fn new(store: &Store, role: &str, program: &str) -> Self {
        let mut feed = Self {
            role: role.to_owned(),
            entries: recent(store),
            offset: 0,
            buffer: vec![],
            response: String::new(),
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
            text.chars().take(16384).collect()
        };
        if !matches!(kind, "tool" | "start")
            && self.entries.last().is_some_and(|last| {
                last.text == text && last.role == self.role && last.kind == kind
            })
        {
            return;
        }
        let time = now();
        let turn = if kind == "start" {
            time.max(
                self.entries
                    .last()
                    .map_or(0, |entry| entry.turn.saturating_add(1)),
            )
        } else {
            self.entries.last().map_or(time, |entry| entry.turn)
        };
        self.entries.push(Entry {
            turn,
            finished: false,
            page: self.entries.last().map_or(0, |entry| entry.page),
            time,
            role: self.role.clone(),
            kind: kind.into(),
            text,
        });
    }

    fn publish(&mut self, store: &Store) {
        while self.entries.len() >= 2 * PAGE {
            let page = self.entries[0].page;
            if write(
                &store.file(&format!("activity-{page}.json")),
                &&self.entries[..PAGE],
            )
            .is_err()
            {
                break;
            }
            self.entries.drain(..PAGE);
            for entry in &mut self.entries {
                entry.page = page + 1;
            }
        }
        if let Some(first) = self.entries.first() {
            let page = first.page;
            for (index, entry) in self.entries.iter_mut().enumerate() {
                entry.page = page + (index / PAGE) as u64;
            }
        }
        let _ = write(&store.file("activity.json"), &self.entries);
    }

    fn event(&mut self, event: &Value) {
        if event["event"] == "step_update" {
            let step = &event["step_update"];
            match step["step_type"].as_str() {
                Some("agent_response") => {
                    if let Some(delta) = step["text_delta"].as_str() {
                        if !self.response.is_empty()
                            && self
                                .entries
                                .last()
                                .is_some_and(|entry| entry.kind == "stream")
                        {
                            self.entries.pop();
                        }
                        if self.response.len() < 65536 {
                            self.response.push_str(delta);
                        }
                        let text = self.response.trim_start().to_owned();
                        if !text.starts_with(['{', '`']) {
                            self.push("stream", &text);
                        }
                    }
                }
                Some("tool") => {
                    self.response.clear();
                    self.tool(&step["tool_name"], &step["tool_info"]["parameters"]);
                }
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
                        Some("tool_use") => self.tool(&part["name"], &part["input"]),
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
                    Some("file_change") => {
                        for change in item["changes"].as_array().into_iter().flatten() {
                            self.tool(
                                &Value::from("Edit"),
                                &serde_json::json!({"file_path":change["path"]}),
                            );
                        }
                    }
                    Some("mcp_tool_call") => self.tool(&item["tool"], &item["arguments"]),
                    _ => {}
                }
            }
            Some("text") => self.message(&event["part"]["text"]),
            Some("tool_use") => self.tool(
                event.pointer("/part/tool").unwrap_or(&event["name"]),
                &event["part"]["state"]["input"],
            ),

            _ => {}
        }
    }

    fn tool(&mut self, name: &Value, parameters: &Value) {
        if let Some(name) = name.as_str() {
            let file = ["TargetFile", "AbsolutePath", "file_path", "filePath"]
                .iter()
                .find_map(|key| parameters[*key].as_str())
                .and_then(|path| std::path::Path::new(path).file_name()?.to_str())
                .filter(|file| file.len() <= 150 && !file.contains(['?', '#', '\n']));
            if let Some(file) = file {
                self.push("tool", &format!("{name} {file}"));
            } else {
                self.push("tool", name);
            }
        }
    }

    fn message(&mut self, value: &Value) {
        if let Some(text) = value.as_str() {
            let plain = text
                .trim()
                .strip_prefix("```json")
                .and_then(|body| body.strip_suffix("```"))
                .unwrap_or(text);
            if let Ok(Value::Object(object)) = serde_json::from_str::<Value>(plain) {
                for key in [
                    "title",
                    "hypothesis",
                    "rationale",
                    "expected",
                    "summary",
                    "reason",
                ] {
                    if let Some(line) = object.get(key).and_then(Value::as_str) {
                        self.push(key, line)
                    }
                }
            } else if !text.trim_start().starts_with('{') {
                self.push("output", text)
            }
        }
    }

    pub fn finish(&mut self, store: &Store, text: &str) {
        if self
            .entries
            .last()
            .is_some_and(|entry| entry.kind == "stream" && entry.text == text.trim())
        {
            self.entries.pop();
        }
        let start = self.entries.len();
        self.message(&Value::String(text.into()));
        let added = self.entries.len() - start;
        if added > 0
            && start >= added
            && self.entries[start - added..start]
                .iter()
                .zip(&self.entries[start..])
                .all(|(left, right)| {
                    left.kind == right.kind && left.role == right.role && left.text == right.text
                })
        {
            self.entries.truncate(start);
        }
        if let Some(last) = self.entries.last_mut() {
            last.finished = true;
        }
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
            response: String::new(),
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

    #[test]
    fn streams_join_deltas_keep_repeated_tools_and_page_by_invocation() {
        let temp = tempfile::tempdir().unwrap();
        let store = Store {
            home: temp.path().into(),
            project: temp.path().into(),
            root: temp.path().into(),
            dir: temp.path().into(),
        };
        let mut feed = Feed::new(&store, "experiment", "agy");
        for delta in ["Inspecting ", "the render pass"] {
            feed.event(&serde_json::json!({"event":"step_update","step_update":{"step_type":"agent_response","text_delta":delta}}));
        }
        assert_eq!(feed.entries.len(), 2);
        assert_eq!(feed.entries[1].text, "Inspecting the render pass");
        for _ in 0..2 * PAGE {
            feed.event(&serde_json::json!({"event":"step_update","step_update":{"step_type":"tool","tool_name":"read_file","tool_info":{"parameters":{"TargetFile":"/private/path/shader.wgsl","CommandLine":"secret"}}}}));
        }
        feed.publish(&store);
        record_reply(&store, "experiment", "Done");
        let archive = older(&store, 0).unwrap();
        assert_eq!(archive.len(), PAGE);
        assert_eq!(archive[2].text, "read_file shader.wgsl");
        let tail = recent(&store);
        assert_eq!(tail.len(), PAGE + 3);
        assert_eq!(tail[0].turn, archive[0].turn);
        assert!(tail.last().unwrap().finished);
        let next = Feed::new(&store, "experiment", "agy");
        assert_ne!(next.entries.last().unwrap().turn, archive[0].turn);
    }
}
