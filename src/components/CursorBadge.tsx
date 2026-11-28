import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

interface CursorBadgeProps {
  x: number;
  y: number;
  visible: boolean;
}

export default function CursorBadge({ x, y, visible }: CursorBadgeProps) {
  const mouseX = useMotionValue(x);
  const mouseY = useMotionValue(y);
  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY, x, y]);

  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute z-20 whitespace-nowrap rounded-full border border-blue-300/30 bg-[#08111f]/90 px-3 py-1.5 font-mono text-[10px] font-medium text-blue-100 shadow-[0_8px_24px_rgba(37,99,235,0.28)] backdrop-blur-md"
      style={{ left: 0, top: 0, x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.92 }}
      transition={{ duration: 0.16 }}
    >
      Lihat Detail ↗
    </motion.span>
  );
}
