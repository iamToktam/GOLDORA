"use client";

import { useEffect, useRef } from "react";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "summary",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function getFocusableElements(panel) {
  return Array.from(panel.querySelectorAll(focusableSelector)).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.hasAttribute("hidden") &&
      element.getClientRects().length > 0,
  );
}

export default function useDrawer({
  open,
  onClose,
  panelRef,
  initialFocusRef,
}) {
  const onCloseRef = useRef(onClose);
  const restoreFocusRef = useRef(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return undefined;

    const previouslyFocused = document.activeElement;
    restoreFocusRef.current = previouslyFocused;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      const target =
        initialFocusRef?.current || getFocusableElements(panel)[0] || panel;
      target?.focus({ preventScroll: true });
    });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements(panel);
      if (focusableElements.length === 0) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;
      const focusIsOutside = !panel.contains(activeElement);

      if (
        event.shiftKey &&
        (activeElement === firstElement || focusIsOutside)
      ) {
        event.preventDefault();
        lastElement.focus({ preventScroll: true });
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement || focusIsOutside)
      ) {
        event.preventDefault();
        firstElement.focus({ preventScroll: true });
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      const restoreTarget = restoreFocusRef.current;
      if (
        restoreTarget?.isConnected &&
        typeof restoreTarget.focus === "function"
      ) {
        restoreTarget.focus({ preventScroll: true });
      }
    };
  }, [open, panelRef, initialFocusRef]);
}
