"use client";

import React, { useEffect, useRef } from "react";

interface Bolt {
  points: { x: number; y: number }[];
  opacity: number;
  width: number;
  color: string;
}

interface CloudCircle {
  x: number;
  y: number;
  r: number;
}

interface StormCloud {
  x: number;
  y: number;
  speed: number;
  circles: CloudCircle[];
}

export default function LightningCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const activeBolts = useRef<Bolt[]>([]);
  const clouds = useRef<StormCloud[]>([]);
  const flashAlpha = useRef<number>(0);
  const frameId = useRef<number>(0);

  // Fractal displacement algorithm to generate lightning path
  const generateLightningPath = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    displace: number,
    minSegmentLength = 10
  ) => {
    const points = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
    let iterations = 5;

    while (iterations > 0) {
      const newPoints = [];
      newPoints.push(points[0]);

      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > minSegmentLength) {
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;

          // Perpendicular vector
          let nx = -dy / dist;
          let ny = dx / dist;

          // Random displacement
          const offset = (Math.random() - 0.5) * displace;
          const newPt = {
            x: midX + nx * offset,
            y: midY + ny * offset,
          };
          newPoints.push(newPt);
        }
        newPoints.push(p2);
      }
      
      // Update points and reduce displacement for finer details
      // @ts-ignore
      points.length = 0;
      points.push(...newPoints);
      displace *= 0.5;
      iterations--;
    }

    return points;
  };

  const addBolt = (x1: number, y1: number, x2: number, y2: number, size: "large" | "medium" | "small") => {
    let displace = 100;
    let width = 2;
    let color = "#e0f2fe"; // Default bright blue-white

    if (size === "large") {
      displace = 150;
      width = 2.5 + Math.random() * 2;
      color = Math.random() > 0.4 ? "#00f0ff" : "#ffffff";
    } else if (size === "medium") {
      displace = 60;
      width = 1.2 + Math.random() * 1.2;
      color = Math.random() > 0.5 ? "#00f0ff" : "#9d4edf";
    } else {
      displace = 25;
      width = 0.5 + Math.random() * 0.7;
      color = "#9d4edf";
    }

    const path = generateLightningPath(x1, y1, x2, y2, displace);
    activeBolts.current.push({
      points: path,
      opacity: 1.0,
      width,
      color,
    });
  };

  const initClouds = (width: number) => {
    const cloudList: StormCloud[] = [];
    const cloudCount = 6;
    for (let i = 0; i < cloudCount; i++) {
      const circles: CloudCircle[] = [];
      const circleCount = 5 + Math.floor(Math.random() * 4);
      for (let j = 0; j < circleCount; j++) {
        circles.push({
          x: (Math.random() - 0.5) * 160,
          y: (Math.random() - 0.5) * 45,
          r: 90 + Math.random() * 90
        });
      }
      cloudList.push({
        x: (i / cloudCount) * width + (Math.random() - 0.5) * 100,
        y: 15 + Math.random() * 35,
        speed: 0.08 + Math.random() * 0.12,
        circles
      });
    }
    clouds.current = cloudList;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initClouds(canvas.width);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Track mouse coordinates on window
    const handleMouseMove = (e: MouseEvent) => {
      lastMouseRef.current = { ...mouseRef.current };
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Micro sparks following mouse move
      if (Math.random() < 0.15) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 30 + Math.random() * 50;
        const sparkEndX = mouseRef.current.x + Math.cos(angle) * dist;
        const sparkEndY = mouseRef.current.y + Math.sin(angle) * dist;
        
        // Add a micro electric arc
        addBolt(mouseRef.current.x, mouseRef.current.y, sparkEndX, sparkEndY, "small");
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Create a major lightning strike from a cloud near the mouse's horizontal position
      const skyX = e.clientX + (Math.random() - 0.5) * 200;
      addBolt(skyX, 20, e.clientX, e.clientY, "large");
      
      // Flash screen
      flashAlpha.current = 0.25;
      
      // Forked lightning
      if (Math.random() > 0.3) {
        const forkX = e.clientX + (Math.random() - 0.5) * 200;
        const forkY = e.clientY + (Math.random() - 0.5) * 200;
        addBolt(e.clientX, e.clientY, forkX, forkY, "medium");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render storm background flash
      if (flashAlpha.current > 0.01) {
        ctx.fillStyle = `rgba(0, 240, 255, ${flashAlpha.current * 0.4})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        flashAlpha.current *= 0.88; // Fade out
      }

      // 1. Draw drifting dark storm clouds
      const currentClouds = clouds.current;
      currentClouds.forEach(cloud => {
        // Drifting motion
        cloud.x += cloud.speed;
        if (cloud.x - 250 > canvas.width) {
          cloud.x = -250;
        }

        cloud.circles.forEach(circle => {
          const cx = cloud.x + circle.x;
          const cy = cloud.y + circle.y;

          // Draw the soft radial cloud shape
          const grad = ctx.createRadialGradient(cx, cy, circle.r * 0.1, cx, cy, circle.r);
          grad.addColorStop(0, "rgba(8, 8, 18, 0.85)");
          grad.addColorStop(0.5, "rgba(5, 5, 12, 0.65)");
          grad.addColorStop(0.8, "rgba(2, 2, 6, 0.3)");
          grad.addColorStop(1, "rgba(2, 2, 6, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, circle.r, 0, Math.PI * 2);
          ctx.fill();

          // 2. Add backlighting on cloud edges when lightning flashes
          if (flashAlpha.current > 0.02) {
            ctx.beginPath();
            ctx.arc(cx, cy, circle.r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(0, 240, 255, ${flashAlpha.current * 0.5})`;
            ctx.lineWidth = 1.5;
            ctx.shadowColor = "#00f0ff";
            ctx.shadowBlur = 8;
            ctx.stroke();

            // Reset shadow
            ctx.shadowBlur = 0;
          }
        });
      });

      // Periodically trigger ambient background lightning
      if (Math.random() < 0.005) {
        // Strike from top (clouds area) to somewhere at bottom
        const startX = Math.random() * canvas.width;
        const endX = startX + (Math.random() - 0.5) * 400;
        const endY = canvas.height * (0.6 + Math.random() * 0.4);
        
        addBolt(startX, 30, endX, endY, "large");
        flashAlpha.current = 0.15 + Math.random() * 0.1;

        // branch
        if (Math.random() > 0.4) {
          const midIdx = Math.floor(activeBolts.current[activeBolts.current.length - 1].points.length / 2);
          const midPt = activeBolts.current[activeBolts.current.length - 1].points[midIdx];
          addBolt(midPt.x, midPt.y, midPt.x + (Math.random() - 0.5) * 200, midPt.y + 150, "medium");
        }
      }

      // Periodically spark nodes (e.g. connecting random points around mouse)
      if (Math.random() < 0.02) {
        const mouseX = mouseRef.current.x;
        const mouseY = mouseRef.current.y;
        
        // Only if mouse is inside viewport
        if (mouseX > 0 && mouseX < canvas.width && mouseY > 0 && mouseY < canvas.height) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 80 + Math.random() * 120;
          const x1 = mouseX + Math.cos(angle) * dist;
          const y1 = mouseY + Math.sin(angle) * dist;
          addBolt(x1, y1, mouseX, mouseY, "medium");
        }
      }

      // Draw all active bolts
      const bolts = activeBolts.current;
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        if (bolt.points.length < 2) {
          bolts.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.moveTo(bolt.points[0].x, bolt.points[0].y);
        for (let j = 1; j < bolt.points.length; j++) {
          ctx.lineTo(bolt.points[j].x, bolt.points[j].y);
        }

        ctx.strokeStyle = bolt.color;
        ctx.lineWidth = bolt.width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        
        // Add neon glow
        ctx.shadowBlur = bolt.width * 5;
        ctx.shadowColor = bolt.color;
        
        ctx.globalAlpha = bolt.opacity;
        ctx.stroke();

        // Reset shadow & alpha
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;

        // Fade and degrade bolt
        bolt.opacity -= 0.05 + Math.random() * 0.05;
        if (bolt.opacity <= 0) {
          bolts.splice(i, 1);
        }
      }

      frameId.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      cancelAnimationFrame(frameId.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
        background: "transparent",
      }}
    />
  );
}
