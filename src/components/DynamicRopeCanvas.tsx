import React, { useEffect, useRef } from 'react';

interface DynamicRopeCanvasProps {
  activeTab: string;
  theme: 'dark' | 'light';
}

export const DynamicRopeCanvas: React.FC<DynamicRopeCanvasProps> = ({ activeTab, theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Target morphing parameters for each tab
  const tabConfigs: Record<string, { spiral: number; rotationSpeed: number; colorShift: number; radius: number; heightScale: number }> = {
    whatsapp: { spiral: 2.8, rotationSpeed: 0.008, colorShift: 0, radius: 140, heightScale: 1.0 },
    schedule: { spiral: 4.2, rotationSpeed: 0.012, colorShift: 60, radius: 155, heightScale: 1.2 },
    notes: { spiral: 1.8, rotationSpeed: 0.006, colorShift: 120, radius: 120, heightScale: 0.8 },
    skills: { spiral: 5.5, rotationSpeed: 0.015, colorShift: 180, radius: 165, heightScale: 1.4 },
    solver: { spiral: 3.5, rotationSpeed: 0.010, colorShift: 240, radius: 145, heightScale: 1.1 },
    news: { spiral: 2.2, rotationSpeed: 0.007, colorShift: 300, radius: 130, heightScale: 0.9 },
    analytics: { spiral: 4.8, rotationSpeed: 0.014, colorShift: 330, radius: 160, heightScale: 1.3 }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Current interpolated state for smooth physics easing
    let currentSpiral = 3.0;
    let currentSpeed = 0.008;
    let currentColorShift = 0;
    let currentRadius = 140;
    let currentHeightScale = 1.0;

    let angle = 0;

    const render = () => {
      const target = tabConfigs[activeTab] || tabConfigs.whatsapp;

      // Smooth lerp easing
      currentSpiral += (target.spiral - currentSpiral) * 0.04;
      currentSpeed += (target.rotationSpeed - currentSpeed) * 0.04;
      currentColorShift += (target.colorShift - currentColorShift) * 0.04;
      currentRadius += (target.radius - currentRadius) * 0.04;
      currentHeightScale += (target.heightScale - currentHeightScale) * 0.04;

      angle += currentSpeed;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2 - 10;
      const isLight = theme === 'light';

      // 1. Draw Ground Contact Shadow (For 3D depth matching reference screenshot)
      ctx.save();
      const shadowY = centerY + currentRadius * 1.15;
      const shadowRadiusX = currentRadius * 1.1;
      const shadowRadiusY = 22;

      ctx.beginPath();
      ctx.ellipse(centerX, shadowY, shadowRadiusX, shadowRadiusY, 0, 0, Math.PI * 2);
      const shadowGrad = ctx.createRadialGradient(
        centerX,
        shadowY,
        5,
        centerX,
        shadowY,
        shadowRadiusX
      );

      if (isLight) {
        shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
        shadowGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.08)');
        shadowGrad.addColorStop(1, 'transparent');
      } else {
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.6)');
        shadowGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.2)');
        shadowGrad.addColorStop(1, 'transparent');
      }

      ctx.fillStyle = shadowGrad;
      ctx.fill();
      ctx.restore();

      // 2. Draw 3D Coiled Tube Strand Bundle (Matching exact reference screenshot)
      const strands = isLight ? 42 : 32; // Dense multi-grooved strands in light mode
      const points = 180;

      // Light direction for 3D specular sheen calculations
      const lx = -0.6;
      const ly = -0.8;
      const lz = 0.5;

      for (let s = 0; s < strands; s++) {
        const strandOffset = (s / strands) * Math.PI * 2;
        ctx.beginPath();

        for (let i = 0; i < points; i++) {
          const t = (i / points) * Math.PI * 4;
          
          // Coiled torus tube geometry
          const r = currentRadius + Math.sin(t * currentSpiral + angle + strandOffset) * 42;

          // 3D rotations & perspective
          const x3d = Math.cos(t + angle) * r;
          const y3d = Math.sin(t * 1.4 + angle * 0.7) * (r * 0.7) * currentHeightScale;
          const z3d = Math.sin(t + angle) * r;

          const perspective = 420 / (420 + z3d);
          const canvasX = centerX + x3d * perspective;
          const canvasY = centerY + y3d * perspective;

          if (i === 0) {
            ctx.moveTo(canvasX, canvasY);
          } else {
            ctx.lineTo(canvasX, canvasY);
          }
        }

        if (isLight) {
          // Exact Color Spectrum from reference image: Coral Red, Mint Teal, Electric Cyan, Deep Magenta
          const colorIndex = (s / strands);
          let baseHue = 190; // Teal/Cyan default

          if (colorIndex < 0.25) {
            baseHue = 350; // Coral Red / Rose
          } else if (colorIndex < 0.5) {
            baseHue = 175; // Mint Teal
          } else if (colorIndex < 0.75) {
            baseHue = 205; // Electric Cyan
          } else {
            baseHue = 310; // Deep Magenta / Purple
          }

          const hue = (baseHue + currentColorShift * 0.3) % 360;
          const lightness = 42 + Math.sin(s * 0.5 + angle * 2) * 12;

          ctx.strokeStyle = `hsl(${hue}, 85%, ${lightness}%)`;
          ctx.lineWidth = 4 + (s % 3) * 1.5;
          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(15, 23, 42, 0.12)';
        } else {
          // Neon dark mode rendering
          const hue = (currentColorShift + (s / strands) * 160 + angle * 20) % 360;
          const alpha = 0.45 + Math.sin(s + angle) * 0.25;

          ctx.strokeStyle = `hsla(${hue}, 95%, 65%, ${alpha})`;
          ctx.lineWidth = 4 + (s % 3) * 2;
          ctx.shadowBlur = 15;
          ctx.shadowColor = `hsla(${hue}, 100%, 60%, 0.6)`;
        }

        ctx.stroke();
      }

      // 3. Highlight Ambient Light Sheen (Specular Glow Overlay in Light Mode)
      if (isLight) {
        ctx.save();
        const sheenGrad = ctx.createRadialGradient(
          centerX - currentRadius * 0.3,
          centerY - currentRadius * 0.4,
          10,
          centerX,
          centerY,
          currentRadius * 1.2
        );
        sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
        sheenGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = sheenGrad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, currentRadius * 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeTab, theme]);

  return (
    <div className="relative w-full h-full min-h-[440px] lg:min-h-[580px] flex items-center justify-center pointer-events-none select-none">
      <canvas ref={canvasRef} className="w-full h-full max-w-[650px] max-h-[650px]" />
    </div>
  );
};
