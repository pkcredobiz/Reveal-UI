import { useState, useRef, useCallback } from "react";

/**
 * useResizable
 * Returns [size, onMouseDown] for a drag-to-resize panel.
 *
 * @param {number} initialSize  - Starting size in px
 * @param {"horizontal"|"vertical"} direction
 * @param {number} min          - Minimum size in px
 * @param {number} max          - Maximum size in px
 */
export function useResizable(initialSize, direction = "horizontal", min = 150, max = 500) {
  const [size, setSize] = useState(initialSize);
  const dragging = useRef(false);
  const startPos = useRef(0);
  const startSize = useRef(0);

  const onMouseDown = useCallback(
    (e) => {
      e.preventDefault();
      dragging.current = true;
      startPos.current = direction === "horizontal" ? e.clientX : e.clientY;
      startSize.current = size;
      document.body.style.cursor = direction === "horizontal" ? "col-resize" : "row-resize";
      document.body.style.userSelect = "none";

      const onMove = (ev) => {
        if (!dragging.current) return;
        const delta =
          (direction === "horizontal" ? ev.clientX : ev.clientY) - startPos.current;
        setSize(Math.min(max, Math.max(min, startSize.current + delta)));
      };

      const onUp = () => {
        dragging.current = false;
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      };

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [size, direction, min, max]
  );

  return [size, onMouseDown];
}
