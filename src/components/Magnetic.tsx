import { motion, useMotionValue, useSpring } from "framer-motion";
import { type ReactNode } from "react";
import { useInteractivePointer } from "../hooks/useInteractivePointer";

export default function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const enabled = useInteractivePointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  return (
    <motion.div
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        if (!enabled) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
        y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 10);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}
