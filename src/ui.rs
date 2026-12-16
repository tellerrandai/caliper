use crate::{codex::*, model::*, store::*};
use anyhow::{Result, ensure};
use crossterm::{
    SynchronizedUpdate,
    event::{self, Event, KeyCode, KeyEventKind, KeyModifiers},
    execute, terminal,
};
use ratatui::{
    buffer::Buffer,
    layout::Rect,
    style::{Color, Style, Stylize},
    text::Line,
    widgets::{Paragraph, Widget, Wrap},
};
use std::{
    io::{self, IsTerminal, Write},
    process::Command,
    sync::mpsc::{Receiver, channel},
    thread,
    time::Duration,
};
use unicode_segmentation::UnicodeSegmentation;

pub struct Monitor {
    pub store: Store,
    pub run: Run,
    pub plan: Option<Plan>,
    pub records: Vec<Record>,
    pub input: String,
    pub output: String,
    pub busy: Option<Receiver<String>>,
    pub editing: bool,
    pub composing: bool,
    pub reviewing: bool,
    pub offset: u16,
}
pub fn number(value: f64) -> String {
    if value.abs() > 0. && value.abs() < 0.001 {
        return format!("{value:.3e}");
    }
    format!("{value:.3}")
        .trim_end_matches('0')
        .trim_end_matches('.')
        .into()
}
impl Monitor {
    pub fn new(store: Store) -> Self {
        let mut monitor = Self {
            store,
            run: Run::default(),
            plan: None,
            records: vec![],
            input: String::new(),
            output: String::new(),
            busy: None,
            editing: false,
            composing: false,
            reviewing: false,
            offset: 0,
        };
        monitor.refresh();
        monitor
    }
    pub fn refresh(&mut self) {
        if let Some(receiver) = &self.busy
            && let Ok(result) = receiver.try_recv()
        {
            self.output = result;
            self.busy = None;
            self.offset = 0;
        }
        let Ok(mut run) = self.store.state() else {
            self.plan = None;
            self.run = Run::default();
            self.records.clear();
            return;
        };
        if run.status == "running" && self.store.lock().is_ok() {
            run.recover();
        }
        if run.baseline != self.run.baseline
            || run.method_version != self.run.method_version
            || run.has_baseline() != self.run.has_baseline()
            || run.count < self.records.len()
        {
            self.records.clear()
        }
        for id in self.records.len() + 1..=run.count {
            if let Ok(mut record) = self.store.record(id) {
                if record.version != run.method_version {
                    let dir = self.store.experiment(id);
                    record.evaluation = read(&dir.join(format!(
                        "reevaluated-evaluation-{}.json",
                        run.method_version
                    )))
                    .ok();
                    record.reading =
                        read(&dir.join(format!("reevaluated-{}.json", run.method_version))).ok();
                    record.outcome = Outcome::Invalid;
                    record.reason.clear();
                    let previous = self
                        .records
                        .iter()
                        .rev()
                        .find(|r| r.outcome == Outcome::Improved);
                    if let Ok(plan) = self.store.plan() {
                        if let Some(eval) = &record.evaluation
                            && let Some(best) = previous
                                .and_then(|r| r.evaluation.as_ref())
                                .or(run.baseline_evaluation.as_ref())
                        {
                            (record.outcome, record.reason) =
                                crate::evaluation::classify(&plan.method, best, eval);
                        } else if run.baseline_evaluation.is_none()
                            && let Some(reading) = &record.reading
                            && let Some(best) = previous
                                .and_then(|r| r.reading.as_ref())
                                .or(run.initial.as_ref())
                        {
                            record.outcome = plan.method.classify(best, reading);
                        }
                    }
                }
                self.records.push(record)
            } else {
                break;
            }
        }
        self.plan = read(&self.store.file("plan.json")).ok();
        self.run = run;
    }
    pub fn action(&self) -> &'static str {
        if self.plan.is_none() {
            return "init";
        }
        if self.run.status == "running" {
            return "stop";
        }
        if self
            .plan
            .as_ref()
            .and_then(|p| crate::engine::signature(p).ok())
            .as_ref()
            != Some(&self.run.approved)
        {
            return "plan";
        }
        match self.run.status.as_str() {
            "ready" => "run",
            "success" | "exhausted" | "stagnated" => "diff",
            _ => "resume",
        }
    }
    pub fn label(&self) -> String {
        match self.plan.as_ref() {
            Some(plan) => plan.objective.clone(),
            None => "What should Looper improve?".into(),
        }
    }
    pub fn metric(&self, reading: Option<&Reading>) -> String {
        reading
            .map(|r| {
                format!(
                    "{} {}",
                    number(r.mean),
                    self.plan
                        .as_ref()
                        .map(|p| p.method.unit.as_str())
                        .unwrap_or_default()
                )
            })
            .unwrap_or_else(|| "—".into())
    }
    pub fn gain(&self) -> String {
        if let (Some(plan), Some(a), Some(b)) = (&self.plan, &self.run.initial, &self.run.score)
            && a.mean != 0.
        {
            return format!(
                "{:.1}%",
                100. * plan.method.gain(a.mean, b.mean) / a.mean.abs()
            );
        }
        "—".into()
    }
    pub fn elapsed(&self) -> String {
        fmt_elapsed_compact(self.run.elapsed() / 1000)
    }
    pub fn command(&mut self, text: &str) {
        if self.busy.is_some() {
            return;
        }
        if text == "init" {
            self.input.clear();
            self.composing = true;
            self.editing = true;
            return;
        }
        let Ok(mut args) = shell_words::split(text) else {
            self.output = "Unclosed quote".into();
            return;
        };
        if args.is_empty()
            || args
                .iter()
                .any(|arg| matches!(arg.as_str(), "gui" | "web" | "tui"))
        {
            return;
        }
        self.reviewing = matches!(args[0].as_str(), "plan" | "init" | "revise");
        let background = matches!(args[0].as_str(), "run" | "resume");
        if background && !args.iter().any(|s| s == "--background") {
            args.push("--background".into())
        }
        let root = self.store.root.clone();
        let silent = matches!(args[0].as_str(), "approve" | "stop");
        let (sender, receiver) = channel();
        self.busy = Some(receiver);
        self.output.clear();
        self.offset = 0;
        thread::spawn(move || {
            let result = std::env::current_exe()
                .and_then(|bin| Command::new(bin).args(args).current_dir(root).output());
            let text = match result {
                Ok(out) if out.status.success() && (background || silent) => String::new(),
                Ok(out) => format!(
                    "{}{}",
                    String::from_utf8_lossy(&out.stdout),
                    String::from_utf8_lossy(&out.stderr)
                ),
                Err(err) => err.to_string(),
            };
            let _ = sender.send(
                text.chars()
                    .filter(|c| !c.is_control() || *c == '\n')
                    .collect(),
            );
        });
    }
    pub fn detail(&self) -> String {
        let Ok(value) = serde_json::from_str::<serde_json::Value>(&self.output) else {
            return self.output.clone();
        };
        if self.reviewing
            && let Ok(plan) = serde_json::from_value::<Plan>(value["plan"].clone())
        {
            let method = plan.method;
            let budget = plan.budget;
            let mut lines = vec![plan.objective, method.rationale];
            if !method.metric.is_empty() {
                lines.extend([
                    format!(
                        "{:?}   {}   ·   {}",
                        method.direction,
                        method.unit,
                        method
                            .target
                            .map(|v| format!("target {v}"))
                            .unwrap_or_else(|| "best within budget".into())
                    ),
                    format!(
                        "{} samples   ·   {} warmups   ·   minimum gain {}",
                        method.samples, method.warmups, method.min_gain
                    ),
                ]);
                lines.push(format!("Measure\n{}", method.metric));
            }
            if let Some(rubric) = method.rubric {
                lines.extend(
                    rubric
                        .criteria
                        .into_iter()
                        .map(|text| format!("Criterion   {text}")),
                );
                if !rubric.instructions.is_empty() {
                    lines.push(rubric.instructions);
                }
            }
            lines.extend([
                format!(
                    "{} experiments   ·   {}s total   ·   {}s per command   ·   {} MB",
                    budget.experiments, budget.seconds, budget.step_seconds, budget.disk_mb
                ),
                format!(
                    "{} follow-ups   ·   reflect after {}   ·   {} redirections",
                    budget.explore, budget.reflect_after, budget.reflections
                ),
            ]);
            if let Some(cost) = budget.cost_usd {
                lines.push(format!("Cost limit   ${cost:.2} (reported spend)"))
            }
            for (name, agent) in [
                ("Orchestrator", plan.agents.orchestrator),
                ("Experiment", plan.agents.experiment),
                ("Verification", plan.agents.verification),
            ] {
                lines.push(format!(
                    "{name}    {:?}  {}  {}",
                    agent.provider,
                    agent.model.unwrap_or_default(),
                    agent.effort.unwrap_or_default()
                ));
            }
            if !method.setup.is_empty() {
                lines.push(format!("Setup\n{}", method.setup))
            }
            for check in method.checks {
                lines.push(format!("Check\n{check}"))
            }
            for path in method.protect {
                lines.push(format!("Protected    {}", path.display()))
            }
            if let Some(path) = value["path"].as_str() {
                lines.push(path.into())
            }
            return lines.join("\n\n");
        }
        if let (Ok(record), Ok(pending)) = (
            serde_json::from_value::<Record>(value["result"].clone()),
            serde_json::from_value::<Pending>(value["idea"].clone()),
        ) {
            let samples = record
                .reading
                .as_ref()
                .map(|r| format!("{:?}", r.samples))
                .unwrap_or_default();
            return [
                format!("#{}    {}", record.id, record.hypothesis),
                format!(
                    "{:?}    {}    {samples}",
                    record.outcome,
                    self.metric(record.reading.as_ref())
                ),
                pending.idea.rationale,
                pending.idea.expected,
                record.reason,
                value["report"].as_str().unwrap_or_default().into(),
            ]
            .into_iter()
            .filter(|s| !s.is_empty())
            .collect::<Vec<_>>()
            .join("\n\n");
        }
        self.output.clone()
    }
    pub fn reviewed(&self) -> Option<String> {
        if !self.reviewing || self.action() != "plan" {
            return None;
        }
        let response = serde_json::from_str::<serde_json::Value>(&self.output).ok()?;
        let hash = response["digest"].as_str()?;
        if crate::engine::signature(self.plan.as_ref()?).ok()?.as_str() != hash {
            return None;
        }
        Some(format!("approve {hash}"))
    }
    pub fn submit(&mut self) {
        self.editing = false;
        let input = std::mem::take(&mut self.input);
        if std::mem::take(&mut self.composing) {
            if !input.trim().is_empty() {
                self.command(&format!("init {}", shell_words::quote(input.trim())))
            }
        } else {
            self.command(input.trim())
        }
    }
    pub fn backspace(&mut self) {
        if let Some((index, _)) = self.input.grapheme_indices(true).next_back() {
            self.input.truncate(index)
        }
    }
    pub fn series(&self) -> Vec<(usize, f64)> {
        let mut points = vec![];
        if let Some(value) = &self.run.initial {
            points.push((0, value.mean))
        }
        for item in &self.records {
            if let Some(reading) = &item.reading {
                points.push((item.id, reading.mean))
            }
        }
        points
    }
}
fn frame(m: &Monitor, area: Rect) -> Buffer {
    let mut buffer = Buffer::empty(area);
    if area.width < 8 || area.height < 5 {
        return buffer;
    }
    let width = area.width - 4;
    let height = area.height;
    let mut rows: Vec<Line> = vec![
        Line::from(vec![
            "looper   ".bold(),
            m.run.status.clone().green(),
            format!("   {}   {}", m.run.phase, m.elapsed()).dim(),
        ]),
        m.label().bold().into(),
        Line::default(),
    ];
    if m.output.is_empty() {
        rows.push(
            format!(
                "Baseline {}     Best {}     Gain {}     Trials {}",
                m.metric(m.run.initial.as_ref()),
                m.metric(m.run.score.as_ref()),
                m.gain(),
                m.run.count
            )
            .cyan()
            .into(),
        );
        let points = m.series();
        if points.len() > 1 {
            let min = points.iter().map(|p| p.1).fold(f64::INFINITY, f64::min);
            let max = points.iter().map(|p| p.1).fold(f64::NEG_INFINITY, f64::max);
            let levels = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
            let bars: String = points
                .iter()
                .skip(points.len().saturating_sub(width as usize))
                .map(|(_, value)| {
                    levels[((value - min) / (max - min).max(f64::EPSILON) * 7.).round() as usize]
                })
                .collect();
            rows.push(bars.green().into())
        }
        if let Some(pending) = &m.run.pending {
            rows.push(format!("Now   {}", pending.idea.hypothesis).yellow().into())
        }
        rows.push(Line::default());
        if !m.run.message.is_empty() {
            rows.push(m.run.message.clone().red().into())
        }
        for item in m
            .records
            .iter()
            .rev()
            .skip(m.offset as usize)
            .take(height as usize)
        {
            rows.push(
                format!(
                    "{:03}   {:13}  {:12}  {}",
                    item.id,
                    format!("{:?}", item.outcome),
                    m.metric(item.reading.as_ref()),
                    item.hypothesis
                )
                .into(),
            );
        }
        if m.plan.is_none() {
            rows.push("Press : and enter init 'Reduce startup time'".dim().into())
        }
    } else {
        Paragraph::new(m.detail())
            .wrap(Wrap { trim: false })
            .scroll((m.offset, 0))
            .render(
                Rect::new(2, 3, width, height.saturating_sub(6)),
                &mut buffer,
            );
    }
    for (y, row) in rows.into_iter().take((height - 3) as usize).enumerate() {
        buffer.set_line(
            2,
            y as u16,
            &truncate_line_with_ellipsis_if_overflow(row, width as usize),
            width,
        );
    }
    let footer = if m.editing {
        let prefix = if m.composing { "Objective" } else { ":" };
        let tail = m
            .input
            .graphemes(true)
            .rev()
            .take((width as usize).saturating_sub(prefix.len() + 3))
            .collect::<Vec<_>>()
            .into_iter()
            .rev()
            .collect::<String>();
        format!("{prefix} {tail}▏")
    } else if m.busy.is_some() {
        "Working…".into()
    } else {
        format!(
            "Enter {}    : command    j journal    d diff    Esc back    q close",
            if m.reviewed().is_some() {
                "approve"
            } else {
                m.action()
            }
        )
    };
    buffer.set_stringn(
        2,
        height - 2,
        footer,
        width as usize,
        Style::default().fg(Color::Green),
    );
    buffer
}
pub fn terminal(store: Store) -> Result<()> {
    ensure!(
        io::stdout().is_terminal() && io::stdin().is_terminal(),
        "Use looper status --json without a terminal"
    );
    let _terminal = enter()?;
    let mut out = io::stdout();
    let mut previous = Buffer::empty(Rect::default());
    let mut m = Monitor::new(store);
    loop {
        m.refresh();
        let (width, height) = terminal::size()?;
        let area = Rect::new(0, 0, width, height);
        if area != previous.area {
            execute!(out, terminal::Clear(terminal::ClearType::All))?;
            previous = Buffer::empty(area)
        }
        let next = frame(&m, area);
        if previous != next {
            out.sync_update(|out| paint(out, &previous, &next))??;
            out.flush()?;
            previous = next;
        }
        if !event::poll(Duration::from_millis(300))? {
            continue;
        }
        match event::read()? {
            Event::Paste(text) if m.editing => m.input.push_str(&text.replace(['\n', '\r'], " ")),
            Event::Key(key) if key.kind != KeyEventKind::Release => {
                if key.code == KeyCode::Char('c') && key.modifiers.contains(KeyModifiers::CONTROL) {
                    break;
                }
                match key.code {
                    KeyCode::Esc => {
                        m.output.clear();
                        m.editing = false;
                        m.composing = false;
                        m.input.clear();
                        m.offset = 0
                    }
                    KeyCode::Backspace if m.editing => m.backspace(),
                    KeyCode::Char(c) if m.editing => m.input.push(c),
                    KeyCode::Enter if m.editing => m.submit(),
                    KeyCode::Char('q') => break,
                    KeyCode::Char(':') => m.editing = true,
                    KeyCode::Enter => {
                        if let Some(command) = m.reviewed() {
                            m.command(&command)
                        } else {
                            m.command(m.action())
                        }
                    }
                    KeyCode::Char('j') => m.command("journal"),
                    KeyCode::Char('d') => m.command("diff"),
                    KeyCode::Down => m.offset = m.offset.saturating_add(1),
                    KeyCode::Up => m.offset = m.offset.saturating_sub(1),
                    _ => (),
                }
            }
            _ => (),
        }
    }
    Ok(())
}
