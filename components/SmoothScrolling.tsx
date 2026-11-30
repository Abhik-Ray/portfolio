import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothScrolling() {
  useEffect(() => {
    // Smooth scrolling is motion too: keep native scrolling for reduced-motion users
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      // Lenis runs (and stops) its own requestAnimationFrame loop, so no
      // loop is leaked when React re-runs this effect.
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
