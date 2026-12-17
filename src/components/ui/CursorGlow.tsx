import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const springX = useSpring(x, { stiffness: 90, damping: 20, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    // Only enable on devices with a fine pointer (desktop)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ left: springX, top: springY }}
      className="pointer-events-none fixed z-0 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[100px] lg:block"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.16),rgba(124,58,237,0.10)_45%,transparent_70%)]" />
    </motion.div>
  );
}
