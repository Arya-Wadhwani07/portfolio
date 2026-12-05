import { useEffect, useState } from "react";

/**
 * Progress (0..1) of scrolling through `ref`'s element, or through the whole page when no ref is given.
 * 0 = element top reaches `start` of viewport height, 1 = element bottom reaches it.
 */
export default function useScrollProgress(ref, start = 0.6) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      let p;
      if (ref && ref.current) {
        const r = ref.current.getBoundingClientRect();
        const line = vh * start;
        p = (line - r.top) / (r.height || 1);
      } else {
        const doc = document.documentElement;
        const max = doc.scrollHeight - vh;
        p = max > 0 ? window.scrollY / max : 0;
      }
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, start]);

  return progress;
}
