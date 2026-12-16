use crate::{
    model::Record,
    store::{Store, save},
};
use anyhow::Result;
use serde_json::json;
use std::{fs::File, io::Write};

const INDEX: &str = "history.jsonl";
const MAX_SNIPPET_CHARS: usize = 240;

fn compact_line(text: &str, max_chars: usize) -> String {
    let collapsed = text.split_whitespace().collect::<Vec<_>>().join(" ");
    truncate_chars(&collapsed, max_chars)
}

fn truncate_chars(text: &str, max_chars: usize) -> String {
    if max_chars == 0 {
        return String::new();
    }
    let count = text.chars().count();
    if count <= max_chars {
        return text.to_owned();
    }
    let keep = max_chars.saturating_sub(1);
    let mut out: String = text.chars().take(keep).collect();
    out.push('…');
    out
}

fn entry(record: &Record) -> Result<Vec<u8>> {
    let mut line = serde_json::to_vec(&json!({
        "id": record.id,
        "method_version": record.version,
        "hypothesis": compact_line(&record.hypothesis, MAX_SNIPPET_CHARS),
        "parent": record.parent,
        "revision": record.revision,
        "outcome": record.outcome,
        "score": record.reading.as_ref().map(|reading| reading.mean),
        "reason": compact_line(&record.reason, MAX_SNIPPET_CHARS),
    }))?;
    line.push(b'\n');
    Ok(line)
}

pub fn rebuild(store: &Store, records: &[Record]) -> Result<()> {
    let mut index = Vec::new();
    for record in records {
        index.extend(entry(record)?);
    }
    save(&store.file(INDEX), index)
}

pub fn append(store: &Store, record: &Record) -> Result<()> {
    File::options()
        .append(true)
        .open(store.file(INDEX))?
        .write_all(&entry(record)?)?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::Outcome;
    use serde_json::Value;
    use std::fs;

    #[test]
    fn replay_repairs_a_partial_index_without_duplicating_results() {
        let temp = tempfile::tempdir().unwrap();
        let store = Store {
            home: temp.path().into(),
            project: temp.path().into(),
            root: temp.path().into(),
            dir: temp.path().into(),
        };
        let record = Record {
            id: 1,
            title: None,
            hypothesis: "some\nidea".into(),
            parent: "baseline".into(),
            revision: None,
            reading: None,
            evaluation: None,
            outcome: Outcome::Invalid,
            reason: "測".repeat(500),
            version: 3,
        };
        rebuild(&store, &[]).unwrap();
        append(&store, &record).unwrap();
        let index = fs::read_to_string(store.file(INDEX)).unwrap();
        assert_eq!(index.lines().count(), 1);
        let row: Value = serde_json::from_str(&index).unwrap();
        assert_eq!(row["hypothesis"], "some idea");
        assert_eq!(row["method_version"], 3);
        assert!(row["score"].is_null());
        assert_eq!(
            row["reason"].as_str().unwrap().chars().count(),
            MAX_SNIPPET_CHARS
        );
        fs::write(store.file(INDEX), format!("{index}{{")).unwrap();
        rebuild(&store, &[record]).unwrap();
        assert_eq!(fs::read_to_string(store.file(INDEX)).unwrap(), index);
    }
}
