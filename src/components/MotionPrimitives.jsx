import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Smooth scroll-reveal wrapper using Framer Motion.
 */
export function Reveal({ children, delay = 0, className = '', y = 20 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animates numeric values like "8+", "2,500+", "100%", "4" when scrolled into view.
 */
export function AnimatedMetricValue({ value = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const str = String(value || '');

  const match = str.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  const [display, setDisplay] = useState(str);

  useEffect(() => {
    if (!inView || !match) {
      setDisplay(str);
      return;
    }

    const prefix = match[1] || '';
    const numRaw = match[2].replace(/,/g, '');
    const suffix = match[3] || '';
    const target = parseInt(numRaw, 10);

    if (Number.isNaN(target) || target <= 0) {
      setDisplay(str);
      return;
    }

    const hasCommas = match[2].includes(',');
    const durationMs = 950;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = hasCommas ? current.toLocaleString('en-IN') : String(current);
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(str);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, str]);

  return <span ref={ref}>{display}</span>;
}
