"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import { projects } from "@/features/projects";

const GAP = 24;
const LINK = 56;
const EDGE = 16;
const MAX_SPEED = 700;

interface CardState {
  el: HTMLElement;
  rot: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  left: number;
  top: number;
  w: number;
  h: number;
  drag: {
    id: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    vx: number;
    vy: number;
  } | null;
  moved: boolean;
  visible: boolean;
}

interface Zone {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), Math.max(min, max));
}

const SLOTS = [
  { baseX: 0.04, baseY: 0.14, rot: -2.5 },
  { baseX: 0.76, baseY: 0.14, rot: 2 },
  { baseX: 0.06, baseY: 0.64, rot: 1.8 },
  { baseX: 0.74, baseY: 0.66, rot: -2 },
];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const cardsRef = useRef<CardState[]>([]);
  const zoneRef = useRef<Zone | null>(null);
  const stageWidthRef = useRef(0);

  const visibleProjects = projects
    .filter((p) => p.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, SLOTS.length);

  // Periodic typeface transition for "Arya".
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const word = wordRef.current;
    if (!word || motion.matches) return;

    const FONT_STYLES = [
      { fontFamily: "var(--font-display)", fontWeight: "900", fontStyle: "normal", letterSpacing: "-0.04em" },
      { fontFamily: "var(--font-serif-cycle)", fontWeight: "400", fontStyle: "italic", letterSpacing: "-0.01em" },
      { fontFamily: "var(--font-mono)", fontWeight: "600", fontStyle: "normal", letterSpacing: "-0.05em" },
    ];
    let idx = 0;
    const interval = window.setInterval(() => {
      idx = (idx + 1) % FONT_STYLES.length;
      word.style.opacity = "0";
      window.setTimeout(() => {
        const next = FONT_STYLES[idx];
        word.style.fontFamily = next.fontFamily;
        word.style.fontWeight = next.fontWeight;
        word.style.fontStyle = next.fontStyle;
        word.style.letterSpacing = next.letterSpacing;
        word.style.opacity = "1";
      }, 150);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  // Floating cards: measure, drag, throw, momentum, and damping loop.
  useEffect(() => {
    const stage = stageRef.current;
    const intro = introRef.current;
    if (!stage || !intro) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cardEls = Array.from(stage.querySelectorAll<HTMLElement>(`.${styles.scatterCard}`));

    cardsRef.current = cardEls.map((el, i) => ({
      el,
      rot: Number(el.dataset.rot || 0),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      t: i * 7,
      ax: 5 + i,
      ay: 8 - i,
      fx: 0.31 + i * 0.07,
      fy: 0.47 - i * 0.05,
      left: 0,
      top: 0,
      w: 0,
      h: 0,
      drag: null,
      moved: false,
      visible: false,
    }));

    const hitsZone = (c: CardState, x: number, y: number) => {
      const zone = zoneRef.current;
      if (!zone) return false;
      const left = c.left + x;
      const top = c.top + y;
      return (
        left < zone.right &&
        left + c.w > zone.left &&
        top < zone.bottom &&
        top + c.h > zone.top
      );
    };

    const move = (c: CardState, dx: number, dy: number) => {
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 16));
      const sx = dx / steps;
      const sy = dy / steps;
      for (let i = 0; i < steps; i++) {
        const inside = hitsZone(c, c.x, c.y);

        let nx = clamp(c.x + sx, EDGE - c.left, stageWidthRef.current - EDGE - c.w - c.left);
        if (nx !== c.x + sx) c.vx *= -0.5;
        if (!inside && hitsZone(c, nx, c.y)) {
          nx = c.x;
          c.vx *= -0.5;
        }
        c.x = nx;

        let ny = clamp(c.y + sy, EDGE - c.top, stage.clientHeight - EDGE - c.h - c.top);
        if (ny !== c.y + sy) c.vy *= -0.5;
        if (!inside && hitsZone(c, c.x, ny)) {
          ny = c.y;
          c.vy *= -0.5;
        }
        c.y = ny;
      }
    };

    const measure = () => {
      const reset = stage.clientWidth !== stageWidthRef.current;
      stageWidthRef.current = stage.clientWidth;
      zoneRef.current = {
        left: intro.offsetLeft - GAP,
        top: intro.offsetTop - GAP,
        right: intro.offsetLeft + intro.offsetWidth + GAP,
        bottom: intro.offsetTop + intro.offsetHeight + LINK + GAP,
      };
      cardsRef.current.forEach((c) => {
        c.visible = c.el.offsetWidth > 0;
        if (!c.visible) return;
        c.left = c.el.offsetLeft;
        c.top = c.el.offsetTop;
        c.w = c.el.offsetWidth;
        c.h = c.el.offsetHeight;
        if (reset) {
          c.x = 0;
          c.y = 0;
          c.vx = 0;
          c.vy = 0;
        }
        if (hitsZone(c, c.x, c.y)) {
          const zone = zoneRef.current!;
          const above = c.top + c.h / 2 < (zone.top + zone.bottom) / 2;
          const y = (above ? zone.top - c.h : zone.bottom) - c.top;
          c.y = clamp(y, EDGE - c.top, stage.clientHeight - EDGE - c.h - c.top);
        }
      });
    };

    const cleanups: Array<() => void> = [];

    cardsRef.current.forEach((c) => {
      const el = c.el;
      el.draggable = false;

      const onDragStart = (e: Event) => e.preventDefault();
      el.addEventListener("dragstart", onDragStart);

      const onPointerDown = (e: PointerEvent) => {
        if (e.button !== 0) return;
        c.moved = false;
        c.vx = 0;
        c.vy = 0;
        c.drag = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          originX: c.x,
          originY: c.y,
          lastX: e.clientX,
          lastY: e.clientY,
          lastTime: e.timeStamp,
          vx: 0,
          vy: 0,
        };
        el.setPointerCapture(e.pointerId);
        el.classList.add(styles.isDragging);
      };
      el.addEventListener("pointerdown", onPointerDown);

      const onPointerMove = (e: PointerEvent) => {
        const d = c.drag;
        if (!d || e.pointerId !== d.id) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (!c.moved && Math.hypot(dx, dy) < 6) return;
        c.moved = true;
        move(c, d.originX + dx - c.x, d.originY + dy - c.y);
        const dt = Math.max(e.timeStamp - d.lastTime, 8) / 1000;
        d.vx = d.vx * 0.5 + ((e.clientX - d.lastX) / dt) * 0.5;
        d.vy = d.vy * 0.5 + ((e.clientY - d.lastY) / dt) * 0.5;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
        d.lastTime = e.timeStamp;
      };
      el.addEventListener("pointermove", onPointerMove);

      const release = (e: PointerEvent) => {
        const d = c.drag;
        if (!d || e.pointerId !== d.id) return;
        const thrown =
          e.type === "pointerup" && c.moved && e.timeStamp - d.lastTime < 80 && !motion.matches;
        c.vx = thrown ? clamp(d.vx, -MAX_SPEED, MAX_SPEED) : 0;
        c.vy = thrown ? clamp(d.vy, -MAX_SPEED, MAX_SPEED) : 0;
        c.drag = null;
        el.classList.remove(styles.isDragging);
      };
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);

      const onClick = (e: MouseEvent) => {
        if (c.moved && e.detail !== 0) e.preventDefault();
      };
      el.addEventListener("click", onClick);

      cleanups.push(() => {
        el.removeEventListener("dragstart", onDragStart);
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", release);
        el.removeEventListener("pointercancel", release);
        el.removeEventListener("click", onClick);
      });
    });

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(intro);
    window.addEventListener("resize", measure);
    measure();

    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const still = motion.matches;

      cardsRef.current.forEach((c) => {
        if (!c.visible) return;
        if (!c.drag) {
          if (!c.el.matches(":hover, :focus-visible")) c.t += dt;
          if (c.vx || c.vy) {
            move(c, c.vx * dt, c.vy * dt);
            const damping = Math.exp(-2.2 * dt);
            c.vx *= damping;
            c.vy *= damping;
            if (Math.hypot(c.vx, c.vy) < 3) {
              c.vx = 0;
              c.vy = 0;
            }
          }
        }
        const fx = still ? 0 : Math.sin(c.t * c.fx) * c.ax;
        const fy = still ? 0 : Math.cos(c.t * c.fy) * c.ay;
        const tilt = still ? 0 : Math.sin(c.t * c.fy * 0.7) * 0.8;
        c.el.style.transform = `translate3d(${c.x + fx}px, ${c.y + fy}px, 0) rotate(${c.rot + tilt}deg)`;
      });

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      cleanups.forEach((fn) => fn());
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.topBand} aria-hidden="true" />
      <div className={styles.dotGrid} aria-hidden="true" />

      <div ref={stageRef} className={styles.stage}>
        {visibleProjects.map((p, i) => (
          <a
            key={p.id}
            href="#projects"
            className={`${styles.scatterCard} ${styles[`slot${i}`]}`}
            style={{ left: `${SLOTS[i].baseX * 100}%`, top: `${SLOTS[i].baseY * 100}%` }}
            data-rot={SLOTS[i].rot}
            aria-label={`${p.title} — view project`}
          >
            <span className={styles.cardFrame}>
              <img
                src={p.image}
                alt={`${p.title} preview`}
                className={styles.cardImage}
                draggable={false}
              />
            </span>
            <span className={styles.cardLabel}>
              <span className={styles.cardTitle}>{p.title}</span>
              <span className={styles.cardIndex}>0{i + 1}</span>
            </span>
          </a>
        ))}

        <div ref={introRef} className={styles.intro}>
          <h1 id="hero-heading" className={styles.heading}>
            <span className={styles.greeting}>Hi, I&apos;m </span>
            <span className={styles.aryaWrap}>
              <span ref={wordRef} id="arya-word" className={styles.aryaWord}>
                Aryasatya
              </span>
            </span>
          </h1>
          <a href="#about" className={styles.knowMe}>
            Get to know me
          </a>
        </div>
      </div>
    </section>
  );
}
