use block2::RcBlock;
use objc2::MainThreadMarker;
use objc2_app_kit::{NSEvent, NSEventMask, NSEventType, NSView, NSWindow, NSWindowStyleMask};
use std::ptr::{NonNull, null_mut};
use std::sync::atomic::{AtomicUsize, Ordering};

const HEADER_HEIGHT: f64 = 41.0;
const CONTROL_END: f64 = 84.0;
static RIGHT_INSET: AtomicUsize = AtomicUsize::new(usize::MAX);

#[tauri::command]
pub async fn set_header_inset(inset: usize) {
    RIGHT_INSET.store(inset, Ordering::Relaxed);
}

pub fn focus_webview(webview: &tauri::Webview) {
    let _ = webview.with_webview(|platform| {
        let ns_window = platform.ns_window().cast::<NSWindow>();
        let wk_view = platform.inner().cast::<NSView>();
        if ns_window.is_null() || wk_view.is_null() {
            return;
        }
        // `with_webview` runs on the AppKit main thread while both objects are alive.
        let (window, view) = unsafe { (&*ns_window, &*wk_view) };
        window.setInitialFirstResponder(Some(view));
        if window.isKeyWindow() {
            let webview_is_responder = window
                .firstResponder()
                .and_then(|responder| responder.downcast::<NSView>().ok())
                .is_some_and(|responder| responder.isDescendantOf(view));
            if !webview_is_responder {
                window.makeFirstResponder(Some(view));
            }
            window.invalidateCursorRectsForView(view);
        }
    });
}

fn draggable(x: f64, top: f64, width: f64, inset: usize) -> bool {
    (0.0..HEADER_HEIGHT).contains(&top) && x >= CONTROL_END && x < width - inset as f64
}

#[derive(Clone, Copy, Default)]
struct Gesture {
    anchor: Option<(f64, f64)>,
    zoom_on_release: bool,
}

impl Gesture {
    fn press(hit: bool, clicks: isize, x: f64, y: f64) -> Self {
        Self {
            anchor: hit.then_some((x, y)),
            zoom_on_release: hit && clicks == 2,
        }
    }

    fn drag(&mut self, screen_x: f64, screen_y: f64) -> Option<(f64, f64)> {
        let (x, y) = self.anchor?;
        self.zoom_on_release = false;
        Some((screen_x - x, screen_y - y))
    }
}

pub fn install(window: &tauri::WebviewWindow) -> Result<(), Box<dyn std::error::Error>> {
    let main_window = window.ns_window()?;
    let main_thread = MainThreadMarker::new().ok_or("Expected AppKit main thread")?;
    let gesture = std::cell::Cell::new(Gesture::default());
    let handler = RcBlock::new(move |pointer: NonNull<NSEvent>| {
        // AppKit owns the event for the duration of this synchronous monitor callback.
        let event = unsafe { pointer.as_ref() };
        let Some(window) = event.window(main_thread).filter(|window| {
            std::ptr::from_ref(&**window).cast() == main_window
                && !window.styleMask().contains(NSWindowStyleMask::FullScreen)
        }) else {
            gesture.set(Gesture::default());
            return pointer.as_ptr();
        };
        let point = event.locationInWindow();
        let kind = event.r#type();
        if kind == NSEventType::LeftMouseDown {
            let size = window.frame().size;
            let hit = draggable(
                point.x,
                size.height - point.y,
                size.width,
                RIGHT_INSET.load(Ordering::Relaxed),
            );
            gesture.set(Gesture::press(hit, event.clickCount(), point.x, point.y));
            if hit && !window.isKeyWindow() {
                window.makeKeyAndOrderFront(None);
            }
        }
        if gesture.get().anchor.is_none() {
            return pointer.as_ptr();
        }
        // Keep the entire gesture here, including mouse-up. Starting a second
        // AppKit move from the event monitor leaves two owners of the same drag.
        if kind == NSEventType::LeftMouseDragged {
            let mut origin = window.convertPointToScreen(point);
            let mut drag = gesture.get();
            if let Some((x, y)) = drag.drag(origin.x, origin.y) {
                gesture.set(drag);
                origin.x = x;
                origin.y = y;
                window.setFrameOrigin(origin);
            }
        } else if kind == NSEventType::LeftMouseUp && gesture.take().zoom_on_release {
            window.performZoom(None);
        }
        null_mut()
    });
    unsafe {
        NSEvent::addLocalMonitorForEventsMatchingMask_handler(
            NSEventMask::LeftMouseDown | NSEventMask::LeftMouseDragged | NSEventMask::LeftMouseUp,
            &handler,
        )
    }
    .ok_or("Could not install title bar event handler")?;
    focus_webview(window.as_ref());
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn repeated_drags_keep_the_grab_point_and_end_on_release() {
        for (x, clicks) in [(100., 1), (500., 1), (760., 2), (135., 1)] {
            let mut gesture = Gesture::press(true, clicks, x, 720.);
            assert_eq!(gesture.drag(x + 300., 800.), Some((300., 80.)));
            assert_eq!(gesture.drag(x - 120., 760.), Some((-120., 40.)));
            assert!(!std::mem::take(&mut gesture).zoom_on_release);
            assert_eq!(gesture.drag(600., 900.), None);
        }
    }

    #[test]
    fn only_a_stationary_double_click_in_the_header_zooms() {
        for clicks in [1, 2] {
            let mut control = Gesture::press(false, clicks, 25., 720.);
            assert_eq!(control.drag(400., 800.), None);
            assert!(!std::mem::take(&mut control).zoom_on_release);
            let mut header = Gesture::press(true, clicks, 300., 720.);
            assert_eq!(std::mem::take(&mut header).zoom_on_release, clicks == 2);
            assert!(!std::mem::take(&mut header).zoom_on_release);
        }
    }

    #[test]
    fn header_excludes_controls_and_repository_picker() {
        for width in [640., 1060., 1600.] {
            assert!(!draggable(70., 20., width, 140));
            assert!(draggable(100., 20., width, 140));
            assert!(draggable(width - 141., 40., width, 140));
            assert!(!draggable(width - 140., 20., width, 140));
            assert!(!draggable(150., 41., width, 140));
            assert!(!draggable(150., 20., width, usize::MAX));
            assert!(draggable(width - 20., 20., width, 0));
        }
    }

    #[test]
    fn set_header_inset_updates_right_inset_asynchronously() {
        tauri::async_runtime::block_on(set_header_inset(180));
        assert_eq!(RIGHT_INSET.load(Ordering::Relaxed), 180);
        tauri::async_runtime::block_on(set_header_inset(usize::MAX));
    }
}
