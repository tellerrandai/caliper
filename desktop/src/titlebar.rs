use block2::RcBlock;
use objc2::MainThreadMarker;
use objc2_app_kit::{NSEvent, NSEventMask, NSEventType, NSWindowStyleMask};
use std::ptr::{NonNull, null_mut};
use std::sync::atomic::{AtomicUsize, Ordering};

const HEADER_HEIGHT: f64 = 41.0;
const CONTROL_END: f64 = 84.0;
static RIGHT_INSET: AtomicUsize = AtomicUsize::new(usize::MAX);

#[tauri::command]
pub fn set_header_inset(inset: usize) {
    RIGHT_INSET.store(inset, Ordering::Relaxed);
}

fn draggable(x: f64, top: f64, width: f64, inset: usize) -> bool {
    (0.0..HEADER_HEIGHT).contains(&top) && x >= CONTROL_END && x < width - inset as f64
}

pub fn install(window: &tauri::WebviewWindow) -> Result<(), Box<dyn std::error::Error>> {
    let main_window = window.ns_window()?;
    let main_thread = MainThreadMarker::new().ok_or("Expected AppKit main thread")?;
    let anchor = std::cell::Cell::new(None::<(f64, f64)>);
    let handler = RcBlock::new(move |pointer: NonNull<NSEvent>| {
        // AppKit supplies a live event for this synchronous callback. WebKit IPC can arrive
        // after the original mouse-down, too late to use it for a native window drag.
        let event = unsafe { pointer.as_ref() };
        let kind = event.r#type();
        if kind != NSEventType::LeftMouseDragged {
            anchor.set(None);
        }
        let Some(window) = event.window(main_thread) else {
            return pointer.as_ptr();
        };
        if std::ptr::from_ref(&*window).cast() != main_window
            || window.styleMask().contains(NSWindowStyleMask::FullScreen)
        {
            return pointer.as_ptr();
        }
        let point = event.locationInWindow();
        // When the window server takes over, drag events stop reaching this app.
        // Otherwise keep the original grab point under the pointer ourselves.
        if kind == NSEventType::LeftMouseDragged
            && let Some((x, y)) = anchor.get()
        {
            let mut origin = window.convertPointToScreen(point);
            origin.x -= x;
            origin.y -= y;
            window.setFrameOrigin(origin);
            return null_mut();
        }
        if kind != NSEventType::LeftMouseDown {
            return pointer.as_ptr();
        }
        let size = window.frame().size;
        if !draggable(
            point.x,
            size.height - point.y,
            size.width,
            RIGHT_INSET.load(Ordering::Relaxed),
        ) {
            return pointer.as_ptr();
        }
        if event.clickCount() == 2 {
            window.performZoom(None);
        } else {
            anchor.set(Some((point.x, point.y)));
            window.performWindowDragWithEvent(event);
        }
        null_mut()
    });
    // The local monitor lives for this single-window app's lifetime. Return either
    // the original event or null when AppKit has handled it.
    unsafe {
        NSEvent::addLocalMonitorForEventsMatchingMask_handler(
            NSEventMask::LeftMouseDown | NSEventMask::LeftMouseDragged | NSEventMask::LeftMouseUp,
            &handler,
        )
    }
    .ok_or("Could not install title bar event handler")?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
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
}
