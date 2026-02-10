import { useEffect, useRef, useCallback } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const CustomCursor = () => {
  const isMobile = useIsMobile();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleContainerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const dotScale = useRef(1);
  const ringScale = useRef(1);
  const targetDotScale = useRef(1);
  const targetRingScale = useRef(1);
  const isInput = useRef(false);
  const targetIsInput = useRef(false);
  const visible = useRef(false);
  const rafId = useRef(0);

  const spawnRipple = useCallback((x: number, y: number) => {
    const container = rippleContainerRef.current;
    if (!container) return;
    const ripple = document.createElement("div");
    ripple.style.cssText = `
      position:fixed;left:${x}px;top:${y}px;width:0;height:0;
      border-radius:50%;pointer-events:none;z-index:9998;
      border:1.5px solid hsl(var(--neon) / 0.5);
      transform:translate(-50%,-50%);
      animation:cursor-ripple 0.5s ease-out forwards;
    `;
    container.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  }, []);

  useEffect(() => {
    if (isMobile) {
      document.body.style.cursor = "";
      return;
    }
    document.body.style.cursor = "none";

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const MAGNETIC_RADIUS = 60;
    const MAGNETIC_STRENGTH = 0.25;

    const onMouseMove = (e: MouseEvent) => {
      if (!visible.current) {
        visible.current = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }

      let tx = e.clientX;
      let ty = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el) {
        target.current = { x: tx, y: ty };
        targetDotScale.current = 1;
        targetRingScale.current = 1;
        targetIsInput.current = false;
        return;
      }

      // Detect element type
      const isInteractive = el.tagName === "BUTTON" || el.tagName === "A" ||
        el.closest("button") || el.closest("a") || el.closest("[data-interactive]");
      const isCard = el.closest("[data-card]") || el.closest(".flip-card");
      const isInputEl = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.closest("[contenteditable]");
      const isSidebarItem = el.closest("[data-sidebar-item]") || el.closest("nav a") || el.closest("nav button");

      if (isInputEl) {
        targetDotScale.current = 0.3;
        targetRingScale.current = 0.6;
        targetIsInput.current = true;
      } else if (isInteractive || isSidebarItem) {
        targetDotScale.current = 1.5;
        targetRingScale.current = 1.8;
        targetIsInput.current = false;
      } else if (isCard) {
        targetDotScale.current = 1.3;
        targetRingScale.current = 1.5;
        targetIsInput.current = false;
      } else {
        targetDotScale.current = 1;
        targetRingScale.current = 1;
        targetIsInput.current = false;
      }

      // Magnetic effect for buttons
      if (isInteractive) {
        const btn = (el.closest("button") || el.closest("a") || el) as HTMLElement;
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAGNETIC_RADIUS) {
          const pull = (1 - dist / MAGNETIC_RADIUS) * MAGNETIC_STRENGTH;
          tx += dx * pull;
          ty += dy * pull;
        }
      }

      target.current = { x: tx, y: ty };
    };

    const onMouseLeave = () => {
      visible.current = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onMouseDown = () => {
      spawnRipple(pos.current.x, pos.current.y);
      targetDotScale.current *= 0.8;
      targetRingScale.current *= 0.85;
    };

    const onMouseUp = () => {
      // Scales will naturally lerp back via the animate loop
    };

    const animate = () => {
      // Dot follows faster
      pos.current.x += (target.current.x - pos.current.x) * 0.2;
      pos.current.y += (target.current.y - pos.current.y) * 0.2;
      // Ring follows slower for trailing effect
      ringPos.current.x += (target.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (target.current.y - ringPos.current.y) * 0.1;

      dotScale.current += (targetDotScale.current - dotScale.current) * 0.15;
      ringScale.current += (targetRingScale.current - ringScale.current) * 0.12;
      isInput.current = targetIsInput.current;

      if (dot) {
        const w = isInput.current ? 2 : 8;
        const h = isInput.current ? 20 : 8;
        const br = isInput.current ? "1px" : "50%";
        dot.style.transform = `translate(${pos.current.x - w / 2}px, ${pos.current.y - h / 2}px) scale(${dotScale.current})`;
        dot.style.width = `${w}px`;
        dot.style.height = `${h}px`;
        dot.style.borderRadius = br;
      }
      if (ring) {
        ring.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px) scale(${ringScale.current})`;
        ring.style.opacity = isInput.current ? "0" : (visible.current ? "1" : "0");
      }

      rafId.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(rafId.current);
      document.body.style.cursor = "";
    };
  }, [isMobile, spawnRipple]);

  if (isMobile) return null;

  return (
    <>
      {/* Ripple container */}
      <div ref={rippleContainerRef} className="fixed inset-0 z-[9998] pointer-events-none" />
      {/* Dot cursor */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "hsl(var(--neon))",
          boxShadow: "0 0 8px hsl(var(--neon) / 0.6), 0 0 16px hsl(var(--neon) / 0.25)",
          opacity: 0,
          transition: "width 0.2s, height 0.2s, border-radius 0.2s, background 0.2s",
          willChange: "transform",
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid hsl(var(--neon) / 0.35)",
          boxShadow: "0 0 12px hsl(var(--neon) / 0.1)",
          opacity: 0,
          willChange: "transform",
          transition: "opacity 0.3s",
        }}
      />
    </>
  );
};

export default CustomCursor;
