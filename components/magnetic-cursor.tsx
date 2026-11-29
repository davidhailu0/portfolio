'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () =>
      setEnabled(finePointer.matches && !reduceMotion.matches);

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reduceMotion.addEventListener('change', updateEnabled);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      reduceMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let frame = 0;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;

    const render = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      frame = window.requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) setVisible(true);

      const target = event.target;
      setHovering(
        target instanceof Element &&
          Boolean(
            target.closest(
              'a, button, [role="button"], [data-magnetic], input, textarea, select',
            ),
          ),
      );
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, visible]);

  useEffect(() => {
    if (!innerRef.current) return;
    innerRef.current.style.transform = hovering ? 'scale(1.7)' : 'scale(1)';
    innerRef.current.style.opacity = visible ? '1' : '0';
    innerRef.current.style.borderColor = hovering
      ? 'rgba(255,255,255,0.9)'
      : 'rgba(255,255,255,0.45)';
  }, [hovering, visible]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] hidden mix-blend-difference md:block"
    >
      <span
        ref={innerRef}
        className={cn(
          'ease-out-expo block size-[30px] rounded-full border opacity-0 transition-[transform,opacity,border-color] duration-200',
        )}
      />
    </div>
  );
}
