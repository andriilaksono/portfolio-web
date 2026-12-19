import { useRef, useState, type PointerEvent } from 'react';
import { animate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

type Gesture = {
  id: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
  width: number;
  leftLimit: number;
  rightLimit: number;
  mode: 'pending' | 'pull' | 'flip';
};

export function useLanyard() {
  const reduced = useReducedMotion();
  const gesture = useRef<Gesture | null>(null);
  const [flipped, setFlipped] = useState(false);
  // Keep complete turns so a second swipe continues in the chosen direction.
  const target = useRef(0);
  const angle = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hoverX = useSpring(0, { stiffness: 125, damping: 13 });
  const hoverY = useSpring(0, { stiffness: 160, damping: 17 });
  const positionX = useTransform(() => x.get() + hoverX.get());
  const positionY = useTransform(() => y.get() + hoverY.get());
  const swing = useTransform(positionX, [-110, 110], [9, -9]);

  function hover(e: PointerEvent<HTMLDivElement>) {
    if (reduced || gesture.current || e.pointerType !== 'mouse' || e.buttons) return;
    // Measure the stationary wrapper so the badge never chases its own movement.
    const rect = e.currentTarget.getBoundingClientRect();
    const u = (e.clientX - rect.left) / rect.width;
    const v = (e.clientY - rect.top) / rect.height;
    hoverX.set(Math.max(-14, Math.min(14, (u - 0.5) * 28)));
    hoverY.set(2 + v * 7);
  }

  function leave() {
    hoverX.set(0);
    hoverY.set(0);
  }

  function turn(direction: number) {
    target.current += direction * 180;
    setFlipped(target.current % 360 !== 0);
    if (reduced) angle.jump(target.current);
    else animate(angle, target.current, { type: 'spring', stiffness: 230, damping: 25 });
  }

  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || gesture.current) return;
    const hit = e.target as Element;
    if (hit.closest('a, button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    x.stop();
    y.stop();
    x.set(x.get() + hoverX.get());
    y.set(y.get() + hoverY.get());
    hoverX.jump(0);
    hoverY.jump(0);
    const bounds = e.currentTarget.getBoundingClientRect();
    // Leave space for the lower corners to swing around the clip.
    const travel = (space: number) => Math.max(4, Math.min(110, (space - 5) / 1.75));
    const left = travel(bounds.left);
    const right = travel(document.documentElement.clientWidth - bounds.right);
    gesture.current = {
      id: e.pointerId, startX: e.clientX, startY: e.clientY,
      originX: x.get(), originY: y.get(), width: e.currentTarget.offsetWidth,
      leftLimit: Math.min(left, right * 2), rightLimit: Math.min(right, left * 2),
      mode: hit.closest('[data-grip]') ? 'pull' : 'pending',
    };
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g) return hover(e);
    if (g.id !== e.pointerId) return;
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (g.mode === 'pending') {
      if (Math.hypot(dx, dy) < 7) return;
      g.mode = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'flip' : 'pull';
    }
    if (g.mode === 'flip') {
      const progress = Math.max(-1, Math.min(1, dx / (g.width * 0.52)));
      if (!reduced) angle.jump(target.current + progress * 180);
    } else {
      // Increase resistance near the end of the strap's range.
      const offset = (delta: number, origin: number, min: number, max: number) => {
        const range = Math.max(1, delta < 0 ? min + origin : max - origin);
        return origin + range * Math.tanh(delta / range);
      };
      x.set(offset(dx, g.originX, g.leftLimit, g.rightLimit));
      y.set(offset(dy, g.originY, 34, 84));
    }
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const released = e.type === 'pointerup';
    if (released) move(e);
    gesture.current = null;
    const dx = e.clientX - g.startX;
    if (g.mode === 'flip') {
      turn(released && Math.abs(dx) >= g.width * 0.2 ? Math.sign(dx) : 0);
    } else if (released && g.mode === 'pending') {
      turn(1);
    }
    if (reduced) {
      x.jump(0);
      y.jump(0);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 78, damping: 6, velocity: 0 });
      animate(y, 0, { type: 'spring', stiffness: 175, damping: 14, velocity: 0 });
    }
  }

  return {
    x: positionX, y: positionY, swing, angle, flipped,
    flip: () => { if (!gesture.current) turn(1); },
    handlers: {
      onPointerEnter: hover, onPointerLeave: leave,
      onPointerDown: start, onPointerMove: move, onPointerUp: finish,
      onPointerCancel: finish, onLostPointerCapture: finish,
    },
  };
}
