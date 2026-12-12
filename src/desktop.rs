use crate::{
    model::*,
    store::Store,
    ui::{Monitor, number},
};
use gpui::{
    App, Bounds, Context, FocusHandle, FontWeight, KeyDownEvent, PathBuilder, Window, WindowBounds,
    WindowOptions, canvas, div, fill, point, prelude::*, px, relative, rgb, size,
};
use std::time::Duration;

const INK: u32 = 0x202824;
const MUTED: u32 = 0x64726c;
const STROKE: u32 = 0xe0e7e2;
const GREEN: u32 = 0x107253;
const MINT: u32 = 0xe0f3ea;
const PAPER: u32 = 0xf8faf8;

struct Dashboard {
    monitor: Monitor,
    focus: FocusHandle,
}
fn stat(label: &str, value: String, accent: bool) -> impl IntoElement {
    div()
        .flex_1()
        .flex()
        .flex_col()
        .gap_1()
        .child(
            div()
                .text_color(rgb(MUTED))
                .text_size(px(12.))
                .child(label.to_owned()),
        )
        .child(
            div()
                .text_size(px(23.))
                .text_color(rgb(if accent { GREEN } else { INK }))
                .font_weight(FontWeight::MEDIUM)
                .child(value),
        )
}
fn plot(m: &Monitor) -> impl IntoElement {
    let samples = m.series();
    let target = m.plan.as_ref().and_then(|p| p.method.target);
    let extent = samples.iter().map(|(_, value)| *value).chain(target);
    let low = extent.clone().reduce(f64::min).unwrap_or_default();
    let high = extent.reduce(f64::max).unwrap_or_default();
    let count = m.run.count.max(1);
    let width = (high - low).max(f64::EPSILON);
    let improved = m
        .records
        .iter()
        .filter(|record| record.outcome == Outcome::Improved)
        .map(|record| record.id)
        .collect::<std::collections::HashSet<_>>();
    div()
        .flex()
        .gap_4()
        .w_full()
        .h(px(174.))
        .child(
            div()
                .flex()
                .flex_col()
                .justify_between()
                .py_2()
                .text_size(px(11.))
                .text_color(rgb(MUTED))
                .child(number(high))
                .child(number((low + high) * 0.5))
                .child(number(low)),
        )
        .child(
            canvas(
                |_, _, _| (),
                move |bounds, _, window, _| {
                    let origin = bounds.origin;
                    let h = bounds.size.height - px(32.);
                    let w = bounds.size.width - px(14.);
                    let y = |value: f64| {
                        origin.y
                            + px(16.)
                            + h * if high == low {
                                0.5
                            } else {
                                ((high - value) / width) as f32
                            }
                    };
                    let x = |id: usize| origin.x + px(7.) + w * (id as f32 / count as f32);
                    for fraction in [0., 0.25, 0.5, 0.75, 1.] {
                        window.paint_quad(fill(
                            Bounds::new(
                                point(origin.x, origin.y + px(16.) + h * fraction),
                                size(bounds.size.width, px(1.)),
                            ),
                            rgb(STROKE),
                        ));
                    }
                    if let Some(target) = target {
                        let mut line = PathBuilder::stroke(px(1.5)).dash_array(&[px(4.), px(5.)]);
                        line.move_to(point(x(0), y(target)));
                        line.line_to(point(x(count), y(target)));
                        if let Ok(path) = line.build() {
                            window.paint_path(path, rgb(0xba8641))
                        }
                    }
                    if samples.len() > 1 {
                        let mut series = PathBuilder::stroke(px(2.));
                        for (index, (id, value)) in samples.iter().enumerate() {
                            let p = point(x(*id), y(*value));
                            if index == 0 {
                                series.move_to(p)
                            } else {
                                series.line_to(p)
                            }
                        }
                        if let Ok(path) = series.build() {
                            window.paint_path(path, rgb(0x75af99))
                        }
                    }
                    for (id, value) in &samples {
                        let color = if *id == 0 || improved.contains(id) {
                            GREEN
                        } else {
                            0x87948e
                        };
                        let marker = Bounds::new(
                            point(x(*id) - px(4.), y(*value) - px(4.)),
                            size(px(8.), px(8.)),
                        );
                        window.paint_quad(fill(marker, rgb(color)).corner_radii(px(4.)));
                    }
                },
            )
            .size_full(),
        )
}
impl Dashboard {
    fn new(store: Store, window: &mut Window, cx: &mut Context<Self>) -> Self {
        let focus = cx.focus_handle();
        window.focus(&focus, cx);
        window.set_window_title("Caliper");
        #[cfg(feature = "visual-tests")]
        if let Some(path) = std::env::var_os("CALIPER_SNAPSHOT") {
            cx.spawn_in(window, async move |_, cx| {
                cx.background_executor()
                    .timer(Duration::from_millis(650))
                    .await;
                cx.update(move |window, cx| {
                    window
                        .render_to_image()
                        .expect("Render dashboard")
                        .save(path)
                        .expect("Write dashboard image");
                    cx.quit()
                })
                .unwrap();
            })
            .detach();
        }
        cx.spawn(async move |this, cx| {
            loop {
                cx.background_executor()
                    .timer(Duration::from_millis(500))
                    .await;
                if this
                    .update(cx, |dashboard, cx| {
                        let m = &mut dashboard.monitor;
                        let old = (
                            m.run.status.clone(),
                            m.run.count,
                            m.run.version,
                            m.busy.is_some(),
                            m.run.message.clone(),
                            m.action(),
                        );
                        m.refresh();
                        if m.run.status == "running"
                            || old
                                != (
                                    m.run.status.clone(),
                                    m.run.count,
                                    m.run.version,
                                    m.busy.is_some(),
                                    m.run.message.clone(),
                                    m.action(),
                                )
                        {
                            cx.notify()
                        }
                    })
                    .is_err()
                {
                    break;
                }
            }
        })
        .detach();
        Self {
            monitor: Monitor::new(store),
            focus,
        }
    }
    fn button(
        &self,
        label: &str,
        command: &str,
        primary: bool,
        cx: &mut Context<Self>,
    ) -> impl IntoElement {
        let action = command.to_owned();
        div()
            .id(gpui::SharedString::from(label.to_owned()))
            .cursor_pointer()
            .rounded_md()
            .px_3()
            .py_1p5()
            .bg(rgb(if primary { INK } else { PAPER }))
            .text_color(rgb(if primary { 0xffffff } else { MUTED }))
            .hover(move |style| style.bg(rgb(if primary { GREEN } else { STROKE })))
            .child(label.to_owned())
            .on_click(cx.listener(move |this, _, window, cx| {
                window.focus(&this.focus, cx);
                let m = &mut this.monitor;
                match action.as_str() {
                    "back" => m.output.clear(),
                    "command" => {
                        m.editing = true;
                        m.composing = false;
                    }
                    "apply" => {
                        m.input = "apply".into();
                        m.editing = true
                    }
                    _ => m.command(&action),
                }
                cx.notify()
            }))
    }
    fn key(&mut self, event: &KeyDownEvent, window: &mut Window, cx: &mut Context<Self>) {
        let key = &event.keystroke;
        let m = &mut self.monitor;
        match key.key.as_str() {
            "q" | "w" if key.modifiers.platform => window.remove_window(),
            "escape" => {
                m.editing = false;
                m.composing = false;
                m.output.clear();
                m.input.clear()
            }
            "k" if key.modifiers.platform || key.modifiers.control => {
                m.editing = true;
                m.composing = false;
            }
            "v" if m.editing && (key.modifiers.platform || key.modifiers.control) => {
                if let Some(text) = cx.read_from_clipboard().and_then(|item| item.text()) {
                    m.input.push_str(&text.replace(['\n', '\r'], " "))
                }
            }
            "enter" if m.editing => m.submit(),
            "backspace" if m.editing => m.backspace(),
            "space" if m.editing => m.input.push(' '),
            _ if m.editing => {
                if let Some(c) = &key.key_char {
                    m.input.push_str(c)
                }
            }
            _ => (),
        }
        cx.notify();
    }
}
impl Render for Dashboard {
    fn render(&mut self, _: &mut Window, cx: &mut Context<Self>) -> impl IntoElement {
        let m = &self.monitor;
        let repo = m
            .store
            .root
            .file_name()
            .unwrap_or_default()
            .to_string_lossy()
            .to_string();
        let state = if m.busy.is_some() {
            "Working".to_string()
        } else if m.run.status.is_empty() {
            "New objective".to_string()
        } else if !m.run.phase.is_empty() {
            m.run.phase.clone()
        } else {
            m.run.status.clone()
        };
        let action = m.action();
        let label = match action {
            "plan" => "Review plan",
            "run" => "Start run",
            "stop" => "Stop",
            "resume" => "Resume",
            "init" => "New objective",
            _ => "View diff",
        };
        let mut body = div().flex().flex_col().gap_4().p_6();
        if !m.output.is_empty() {
            body = body
                .child(
                    div()
                        .flex()
                        .items_center()
                        .gap_2()
                        .child(self.button("Back", "back", false, cx))
                        .when_some(m.reviewed(), |el, command| {
                            el.child(self.button("Approve", &command, true, cx))
                        }),
                )
                .child(
                    div()
                        .text_size(px(13.))
                        .font_family("Monaco")
                        .child(m.detail()),
                );
        } else {
            body = body.child(
                div()
                    .flex()
                    .items_center()
                    .gap_3()
                    .child(
                        div()
                            .flex_1()
                            .text_size(px(24.))
                            .font_weight(FontWeight::SEMIBOLD)
                            .child(m.label()),
                    )
                    .child(self.button(label, action, true, cx)),
            );
            if let Some(plan) = &m.plan {
                let target = plan
                    .method
                    .target
                    .map(|v| format!("Target  {} {}", number(v), plan.method.unit))
                    .unwrap_or_else(|| format!("{:?}", plan.method.direction));
                let progress =
                    (m.run.elapsed() as f32 / 1000. / plan.budget.seconds as f32).clamp(0., 1.);
                let mut summary = div()
                    .flex()
                    .flex_col()
                    .gap_3()
                    .bg(rgb(0xffffff))
                    .rounded_lg()
                    .border_1()
                    .border_color(rgb(STROKE))
                    .p_5()
                    .child(
                        div()
                            .flex()
                            .gap_3()
                            .child(stat("Best verified", m.metric(m.run.score.as_ref()), true))
                            .child(stat("Baseline", m.metric(m.run.initial.as_ref()), false))
                            .child(stat("Improvement", m.gain(), false))
                            .child(stat(
                                "Experiments",
                                format!("{} / {}", m.run.count, plan.budget.experiments),
                                false,
                            )),
                    );
                if m.run.initial.is_some() {
                    summary = summary.child(plot(m))
                }
                summary = summary
                    .child(
                        div()
                            .flex()
                            .justify_between()
                            .text_color(rgb(MUTED))
                            .child(target)
                            .child(format!(
                                "{}  /  {}",
                                m.elapsed(),
                                crate::codex::fmt_elapsed_compact(plan.budget.seconds)
                            )),
                    )
                    .child(
                        div()
                            .h(px(3.))
                            .w_full()
                            .bg(rgb(STROKE))
                            .child(div().bg(rgb(GREEN)).h_full().w(relative(progress))),
                    );
                body = body.child(summary);
                if !m.run.message.is_empty() {
                    body = body.child(div().text_color(rgb(0x995031)).child(m.run.message.clone()))
                }
                if let Some(pending) = &m.run.pending {
                    body = body.child(
                        div()
                            .rounded_md()
                            .p_3()
                            .bg(rgb(MINT))
                            .text_color(rgb(GREEN))
                            .child(format!("Now    {}", pending.idea.hypothesis)),
                    )
                }
                body = body.child(
                    div()
                        .flex()
                        .items_center()
                        .gap_1()
                        .child(
                            div()
                                .flex_1()
                                .text_size(px(16.))
                                .font_weight(FontWeight::SEMIBOLD)
                                .child("Experiments"),
                        )
                        .child(self.button("Plan", "plan", false, cx))
                        .child(self.button("Journal", "journal", false, cx))
                        .child(self.button("Scratchpad", "scratchpad", false, cx))
                        .when(m.run.best != m.run.baseline, |el| {
                            el.child(self.button("Apply", "apply", false, cx))
                        }),
                );
                for record in m.records.iter().rev().take(100) {
                    let id = record.id;
                    let color = match record.outcome {
                        Outcome::Improved => GREEN,
                        Outcome::Invalid | Outcome::Regressed => 0xa35637,
                        _ => MUTED,
                    };
                    body = body.child(
                        div()
                            .id(("experiment", id))
                            .cursor_pointer()
                            .flex()
                            .items_center()
                            .gap_3()
                            .pb_3()
                            .border_b_1()
                            .border_color(rgb(STROKE))
                            .hover(|s| s.bg(rgb(0xeef4ef)))
                            .child(div().text_color(rgb(MUTED)).child(format!("{id:03}")))
                            .child(div().flex_1().child(record.hypothesis.clone()))
                            .child(m.metric(record.reading.as_ref()))
                            .child(
                                div()
                                    .w(px(100.))
                                    .text_color(rgb(color))
                                    .child(format!("{:?}", record.outcome)),
                            )
                            .on_click(cx.listener(move |this, _, _, cx| {
                                this.monitor.command(&format!("experiment show {id}"));
                                cx.notify()
                            })),
                    )
                }
            } else {
                body = body
                    .child(
                        div()
                            .text_color(rgb(MUTED))
                            .child("Choose an objective, review the benchmark, then start a run."),
                    )
                    .child(
                        div()
                            .rounded_lg()
                            .border_1()
                            .border_color(rgb(STROKE))
                            .p_6()
                            .bg(rgb(0xffffff))
                            .flex()
                            .flex_col()
                            .gap_4()
                            .child("Try an objective")
                            .children(
                                [
                                    "Reduce startup time",
                                    "Make the test suite faster",
                                    "Shrink the release binary",
                                ]
                                .into_iter()
                                .enumerate()
                                .map(|(index, example)| {
                                    div()
                                        .id(("example", index))
                                        .cursor_pointer()
                                        .text_color(rgb(GREEN))
                                        .child(example)
                                        .on_click(cx.listener(move |this, _, _, cx| {
                                            this.monitor.editing = true;
                                            this.monitor.composing = true;
                                            this.monitor.input = example.to_owned();
                                            cx.notify()
                                        }))
                                }),
                            ),
                    );
            }
        }
        div()
            .size_full()
            .flex()
            .flex_col()
            .font_family(if cfg!(target_os = "macos") {
                "Helvetica Neue"
            } else {
                "sans-serif"
            })
            .track_focus(&self.focus)
            .on_key_down(cx.listener(Self::key))
            .bg(rgb(PAPER))
            .text_color(rgb(INK))
            .text_size(px(14.))
            .child(
                div()
                    .flex()
                    .items_center()
                    .px_6()
                    .py_3()
                    .gap_3()
                    .border_b_1()
                    .border_color(rgb(STROKE))
                    .child(
                        div()
                            .text_size(px(19.))
                            .font_weight(FontWeight::BOLD)
                            .child("caliper"),
                    )
                    .child(
                        div()
                            .flex_1()
                            .text_color(rgb(MUTED))
                            .child(format!("/   {repo}")),
                    )
                    .child(
                        div()
                            .rounded_md()
                            .bg(rgb(MINT))
                            .text_color(rgb(GREEN))
                            .px_3()
                            .py_1()
                            .child(state),
                    ),
            )
            .child(
                div()
                    .id("scroll")
                    .flex_1()
                    .min_h_0()
                    .overflow_y_scroll()
                    .child(body),
            )
            .child(
                div()
                    .px_6()
                    .py_3()
                    .border_t_1()
                    .border_color(rgb(STROKE))
                    .flex()
                    .items_center()
                    .gap_2()
                    .child(self.button("Command", "command", false, cx))
                    .child(
                        div()
                            .id("prompt")
                            .cursor_text()
                            .flex_1()
                            .text_color(rgb(if m.editing { INK } else { MUTED }))
                            .child(if m.editing {
                                if m.composing {
                                    format!("Objective    {}▏", m.input)
                                } else {
                                    format!("caliper {}▏", m.input)
                                }
                            } else {
                                "Run any CLI command".to_owned()
                            })
                            .on_click(cx.listener(|this, _, window, cx| {
                                window.focus(&this.focus, cx);
                                this.monitor.editing = true;
                                cx.notify()
                            })),
                    )
                    .child(div().text_color(rgb(MUTED)).child(if m.editing {
                        "Enter to run"
                    } else {
                        "⌘ K"
                    })),
            )
    }
}
pub fn start(store: Store) -> anyhow::Result<()> {
    gpui_platform::application().run(move |cx: &mut App| {
        cx.on_window_closed(|cx, _| cx.quit()).detach();
        let bounds = Bounds::centered(None, size(px(920.), px(720.)), cx);
        cx.open_window(
            WindowOptions {
                window_bounds: Some(WindowBounds::Windowed(bounds)),
                window_min_size: Some(size(px(680.), px(480.))),
                ..Default::default()
            },
            |window, cx| cx.new(|cx| Dashboard::new(store, window, cx)),
        )
        .detach_and_log_err(cx);
        cx.activate(true);
    });
    Ok(())
}
