import { useEffect, useState } from "react";

/** Ignores tiny movements, such as a resting finger. */
const MIN_MOVE = 8;

/**
 * True after scrolling down, false after scrolling up. Always false within
 * the first `offset` pixels of the page.
 */
export function useHiddenOnScroll(offset: number) {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    function update() {
      // Safari scrolls past both ends and bounces back, which isn't a real move.
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, end));
      if (y > offset && Math.abs(y - lastY) < MIN_MOVE) return;

      setIsHidden(y > offset && y > lastY);
      lastY = y;
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);

  return isHidden;
}
