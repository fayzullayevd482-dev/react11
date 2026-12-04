import { useEffect, useRef } from "react";

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    let frameId = 0;
    let flakes = [];
    let pointerX = 0;
    let pointerY = 0;
    let snowPile = [];

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (event.clientX - rect.left - rect.width / 2) / rect.width;
      pointerY = (event.clientY - rect.top - rect.height / 2) / rect.height;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      flakes = Array.from({ length: 170 }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        depth: 0.25 + Math.random() * 0.75,
        radius: 1.2 + Math.random() * 3.2,
        speed: 42 + Math.random() * 63,
        drift: (Math.random() - 0.5) * 22,
        phase: Math.random() * Math.PI * 2,
        settled: false,
        settleX: 0,
        settleY: 0,
        recycleDelay: 0,
      }));
      snowPile = Array.from({ length: 90 }, (_, index) => ({
        x: (index / 89) * rect.width,
        y: rect.height - 2 - Math.random() * 12,
        radius: 3 + Math.random() * 7,
      }));
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
    });

    const draw = (time) => {
      const rect = canvas.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);

      context.save();
      const pileGradient = context.createLinearGradient(
        0,
        rect.height - 26,
        0,
        rect.height,
      );
      pileGradient.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      pileGradient.addColorStop(1, "rgba(210, 225, 240, 0.98)");
      context.fillStyle = pileGradient;
      context.beginPath();
      context.moveTo(0, rect.height);
      context.lineTo(0, rect.height - 8);
      snowPile.forEach((pile, index) => {
        const nextX = pile.x;
        const wave = index % 2 === 0 ? 4 : 8;
        context.quadraticCurveTo(
          nextX - 5,
          pile.y - wave,
          nextX,
          pile.y,
        );
      });
      context.lineTo(rect.width, rect.height);
      context.closePath();
      context.fill();
      context.restore();

      flakes.forEach((flake) => {
        if (!flake.settled) {
          flake.y += (flake.speed * flake.depth) / 60;
          flake.x +=
            ((flake.drift + Math.sin(time / 850 + flake.phase) * 9) *
              flake.depth) /
            60;

          if (flake.y >= rect.height - 3 - flake.radius) {
            flake.settled = true;
            flake.settleX = flake.x;
            flake.settleY = rect.height - flake.radius - Math.random() * 2;
          }
        } else {
          flake.settleX +=
            (Math.sin(time / 1800 + flake.phase) * 0.08 * flake.depth);
          if (flake.settleX < 0) flake.settleX = 0;
          if (flake.settleX > rect.width) flake.settleX = rect.width;

          flake.recycleDelay -= 1;
          if (flake.recycleDelay <= 0) {
            flake.settled = false;
            flake.y = -flake.radius - Math.random() * rect.height * 0.45;
            flake.x = Math.random() * rect.width;
            flake.recycleDelay = 75 + Math.random() * 220;
          }
        }

        const parallaxX = pointerX * flake.depth * 38;
        const parallaxY = pointerY * flake.depth * 24;
        const displayX = (flake.settled ? flake.settleX : flake.x) + parallaxX;
        const displayY = (flake.settled ? flake.settleY : flake.y) + parallaxY;
        const radius = flake.radius * (0.55 + flake.depth * 0.8);

        if (flake.y > rect.height + 8) {
          flake.y = -8;
          flake.x = Math.random() * rect.width;
        }
        if (flake.x > rect.width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = rect.width + 8;

        context.beginPath();
        context.arc(displayX, displayY, radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${0.35 + flake.depth * 0.65})`;
        context.shadowColor = "rgba(220, 242, 255, 0.95)";
        context.shadowBlur = 2 + flake.depth * 10;
        context.fill();
      });

      context.shadowBlur = 0;
      frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
