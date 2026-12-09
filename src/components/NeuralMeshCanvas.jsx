import React, { useEffect, useRef } from "react";

export default function NeuralMeshCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let time = 0;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const cols = 24;
    const rows = 14;
    const nodes = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        nodes.push({
          baseX: c / (cols - 1),
          baseY: r / (rows - 1),
          phase: Math.random() * Math.PI * 2,
          amp: 0.018 + Math.random() * 0.022,
          isOrange: (r * cols + c) % 7 === 0,
          radius: (r * cols + c) % 5 === 0 ? 2.6 : 1.7,
        });
      }
    }

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent ? parent.offsetWidth : window.innerWidth;
      const h = parent ? parent.offsetHeight : window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
    };

    const render = () => {
      time += 0.012;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const w = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
      const h = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Rich Orion-inspired Deep Navy + Royal Indigo + Subtle Orange Glow
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
      bg.addColorStop(0, "#102a63");
      bg.addColorStop(0.52, "#081738");
      bg.addColorStop(1, "#040b1c");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft atmospheric light blobs
      const glowLeft = ctx.createRadialGradient(w * 0.22, h * 0.55, 10, w * 0.22, h * 0.55, w * 0.35);
      glowLeft.addColorStop(0, "rgba(56, 189, 248, 0.16)");
      glowLeft.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glowLeft;
      ctx.fillRect(0, 0, w, h);

      const glowRight = ctx.createRadialGradient(w * 0.78, h * 0.5, 10, w * 0.78, h * 0.5, w * 0.36);
      glowRight.addColorStop(0, "rgba(249, 115, 22, 0.18)");
      glowRight.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = glowRight;
      ctx.fillRect(0, 0, w, h);

      const px = (pointer.x - 0.5) * 28;
      const py = (pointer.y - 0.5) * 22;

      const computed = nodes.map((n) => {
        const wave =
          Math.sin(n.baseX * 6 + time * 1.3 + n.phase) * n.amp +
          Math.cos(n.baseY * 5 - time * 1.1) * n.amp;
        // Full-screen edge-to-edge coverage (top to bottom & left to right)
        const x = (n.baseX * 1.12 - 0.06) * w + Math.cos(time + n.phase) * 10 + px * (0.4 + n.baseY);
        const y = (n.baseY * 1.08 - 0.04 + wave) * h + py * (0.4 + n.baseX);
        return { ...n, x, y };
      });

      const maxDist = Math.max(w, h) * 0.11;

      // Draw mesh connections
      for (let i = 0; i < computed.length; i++) {
        const a = computed[i];
        const neighbors = [i + 1, i + cols, i + cols + 1, i + cols - 1];

        for (const j of neighbors) {
          if (j < 0 || j >= computed.length) continue;
          const b = computed[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.36;
            ctx.strokeStyle =
              a.isOrange || b.isOrange
                ? `rgba(251, 146, 60, ${alpha * 1.15})`
                : `rgba(125, 211, 252, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of computed) {
        ctx.fillStyle = n.isOrange ? "rgba(251, 146, 60, 0.92)" : "rgba(186, 230, 253, 0.85)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle center dark vignette so white headline pops effortlessly
      const centerScrim = ctx.createRadialGradient(w * 0.5, h * 0.48, 40, w * 0.5, h * 0.48, w * 0.48);
      centerScrim.addColorStop(0, "rgba(4, 11, 28, 0.62)");
      centerScrim.addColorStop(1, "rgba(4, 11, 28, 0)");
      ctx.fillStyle = centerScrim;
      ctx.fillRect(0, 0, w, h);

      animId = requestAnimationFrame(render);
    };

    resize();
    render();

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none block"
    />
  );
}