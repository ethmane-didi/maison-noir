"use client";

import { useEffect, useRef, type RefObject } from "react";
import { lockScroll, unlockScroll } from "@/lib/scroll";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Safari (and Firefox on macOS) do not focus a button when it is clicked, so
 * document.activeElement is <body> when a dialog opens from a mouse click and
 * focus could not be returned on close. Remember the focusable element the
 * pointer last pressed, briefly, as a fallback opener.
 */
let pointerOpener: { el: HTMLElement; at: number } | null = null;
let trackingPointer = false;
const POINTER_OPENER_MS = 1000;

function trackPointerOpener() {
  if (trackingPointer) return;
  trackingPointer = true;
  document.addEventListener(
    "pointerdown",
    (event) => {
      const el = event.target instanceof Element ? event.target.closest<HTMLElement>(FOCUSABLE) : null;
      pointerOpener = el ? { el, at: performance.now() } : null;
    },
    true,
  );
}

function openerOf(): HTMLElement | null {
  const active = document.activeElement as HTMLElement | null;
  if (active && active !== document.body) return active;
  if (pointerOpener && performance.now() - pointerOpener.at < POINTER_OPENER_MS) return pointerOpener.el;
  return null;
}

/**
 * Modal behaviour shared by the bag drawer, search overlay, mobile menu and
 * filter sheet: focus moves in and is contained, Escape closes, page scroll
 * is locked, and focus returns to the element that opened the dialog.
 */
export function useDialog(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(trackPointerOpener, []);

  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;
    const previouslyFocused = openerOf();
    lockScroll();

    const focusFirst = () => {
      const preferred = node.querySelector<HTMLElement>("[data-autofocus]");
      const first = preferred ?? node.querySelector<HTMLElement>(FOCUSABLE) ?? node;
      first.focus({ preventScroll: true });
    };
    const frame = window.requestAnimationFrame(focusFirst);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (items.length === 0) {
        event.preventDefault();
        node.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === node)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      unlockScroll();
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open, ref]);
}
