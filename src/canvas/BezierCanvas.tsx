import { useRef, useEffect, useState } from "react";
import type { Point } from "../math/types";
import { deCasteljau } from "../math/deCasteljau";
import { derivativeControlPoints } from "../math/derivative";
import { polarPoint } from "../math/polar";

/* ================= TYPES ================= */

type HoverInfo =
  | { type: "point"; index: number }
  | { type: "bezier" }
  | { type: "polar" }
  | { type: "tangent" }
  | { type: "polygon" }
  | null;

type Props = {
  points: Point[];
  setPoints: (p: Point[]) => void;
  t: number;
  t1: number;
  showGrid: boolean;
  showPolygon: boolean;
  showTangent: boolean;
  showPolar: boolean;
};

/* ================= HELPERS ================= */

function distPointToSegment(
  px: number, py: number,
  x1: number, y1: number,
  x2: number, y2: number
) {
  const A = px - x1;
  const B = py - y1;
  const C = x2 - x1;
  const D = y2 - y1;

  const dot = A * C + B * D;
  const lenSq = C * C + D * D;
  let t = dot / lenSq;

  t = Math.max(0, Math.min(1, t));

  const x = x1 + t * C;
  const y = y1 + t * D;

  return Math.hypot(px - x, py - y);
}

/* ================= COMPONENT ================= */

export default function BezierCanvas({
  points,
  setPoints,
  t,
  t1,
  showGrid,
  showPolygon,
  showTangent,
  showPolar,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingIndex = useRef<number | null>(null);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /* ========== GRID ========== */
    if (showGrid) {
      ctx.strokeStyle = "#eee";
      ctx.lineWidth = 1;
      for (let x = 0; x <= canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    }

    ctx.lineWidth = 2;

    /* ========== CONTROL POLYGON ========== */
    if (showPolygon) {
      ctx.strokeStyle = "#999";
      ctx.beginPath();
      points.forEach((p, i) =>
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
      );
      ctx.stroke();
    }

    /* ========== CONTROL POINTS ========== */
    points.forEach((p, i) => {
      ctx.fillStyle = "red";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#000";
      ctx.font = "12px Arial";
      ctx.fillText(`b${i}`, p.x + 8, p.y - 8);
    });

    /* ========== BEZIER CURVE ========== */
    ctx.strokeStyle = "blue";
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const p = deCasteljau(points, u);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    /* ========== POINT b(t) ========== */
    const b = deCasteljau(points, t);
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
    ctx.fill();

    const dPoints = derivativeControlPoints(points);
    const db = deCasteljau(dPoints, t);

    /* ========== TANGENT ========== */
    if (showTangent) {
      ctx.strokeStyle = "green";
      ctx.beginPath();
      ctx.moveTo(b.x - db.x * 0.2, b.y - db.y * 0.2);
      ctx.lineTo(b.x + db.x * 0.2, b.y + db.y * 0.2);
      ctx.stroke();
    }

    /* ========== POLAR ========== */
    if (showPolar) {
      const degree = points.length - 1;
      ctx.strokeStyle = "purple";
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const bu = deCasteljau(points, u);
        const dbu = deCasteljau(dPoints, u);
        const pu = polarPoint(bu, dbu, u, t1, degree);
        i === 0 ? ctx.moveTo(pu.x, pu.y) : ctx.lineTo(pu.x, pu.y);
      }
      ctx.stroke();
    }

    /* ========== LEGEND INSIDE CANVAS ========== */
    const lx = 10;
    const ly = 12;
    const lh = 16;

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(lx - 6, ly - 6, 190, 110);

    ctx.font = "12px Arial";
    const legend = [
      { color: "red", text: "Контролни точки bᵢ" },
      { color: "#999", text: "Контролен полигон" },
      { color: "blue", text: "Крива на Безиер" },
      { color: "green", text: "Тангента" },
      { color: "purple", text: "Първа поляра" },
    ];

    legend.forEach((l, i) => {
      ctx.fillStyle = l.color;
      ctx.fillRect(lx, ly + i * lh - 8, 10, 3);
      ctx.fillStyle = "#000";
      ctx.fillText(l.text, lx + 16, ly + i * lh);
    });

    /* ========== TOOLTIP ========== */
    if (hoverInfo) {
      let text = "";
      if (hoverInfo.type === "point") text = `Контролна точка b${hoverInfo.index}`;
      if (hoverInfo.type === "bezier") text = "Крива на Безиер";
      if (hoverInfo.type === "polygon") text = "Контролен полигон";
      if (hoverInfo.type === "tangent") text = "Тангента";
      if (hoverInfo.type === "polar") text = "Първа поляра";

      ctx.font = "12px Arial";
      const w = ctx.measureText(text).width + 10;

      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(12, canvas.height - 28, w, 18);

      ctx.fillStyle = "#fff";
      ctx.fillText(text, 17, canvas.height - 15);
    }
  }, [
    points,
    t,
    t1,
    showGrid,
    showPolygon,
    showTangent,
    showPolar,
    hoverInfo,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={860}
      height={480}
      style={{ cursor: "pointer" }}
      onMouseDown={(e) => {
        const rect = canvasRef.current!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        points.forEach((p, i) => {
          if (Math.hypot(p.x - x, p.y - y) < 8) {
            draggingIndex.current = i;
            setHoverInfo({ type: "point", index: i });
          }
        });
      }}
      onMouseMove={(e) => {
        const rect = canvasRef.current!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // точки
        for (let i = 0; i < points.length; i++) {
          if (Math.hypot(points[i].x - x, points[i].y - y) < 8) {
            setHoverInfo({ type: "point", index: i });
            return;
          }
        }

        // контролен полигон
        if (showPolygon) {
          for (let i = 0; i < points.length - 1; i++) {
            if (
              distPointToSegment(
                x, y,
                points[i].x, points[i].y,
                points[i + 1].x, points[i + 1].y
              ) < 6
            ) {
              setHoverInfo({ type: "polygon" });
              return;
            }
          }
        }

        // крива на Безиер
        for (let i = 0; i < 100; i++) {
          const p1 = deCasteljau(points, i / 100);
          const p2 = deCasteljau(points, (i + 1) / 100);
          if (distPointToSegment(x, y, p1.x, p1.y, p2.x, p2.y) < 6) {
            setHoverInfo({ type: "bezier" });
            return;
          }
        }

        // тангента
        if (showTangent) {
          const b = deCasteljau(points, t);
          const dPoints = derivativeControlPoints(points);
          const db = deCasteljau(dPoints, t);

          if (
            distPointToSegment(
              x, y,
              b.x - db.x * 0.2, b.y - db.y * 0.2,
              b.x + db.x * 0.2, b.y + db.y * 0.2
            ) < 6
          ) {
            setHoverInfo({ type: "tangent" });
            return;
          }
        }

        // поляра
        if (showPolar) {
          const dPoints = derivativeControlPoints(points);
          for (let i = 0; i < 100; i++) {
            const u1 = i / 100;
            const u2 = (i + 1) / 100;

            const p1 = polarPoint(
              deCasteljau(points, u1),
              deCasteljau(dPoints, u1),
              u1, t1, points.length - 1
            );
            const p2 = polarPoint(
              deCasteljau(points, u2),
              deCasteljau(dPoints, u2),
              u2, t1, points.length - 1
            );

            if (distPointToSegment(x, y, p1.x, p1.y, p2.x, p2.y) < 6) {
              setHoverInfo({ type: "polar" });
              return;
            }
          }
        }

        setHoverInfo(null);

        // drag
        if (draggingIndex.current !== null) {
          const newPoints = [...points];
          newPoints[draggingIndex.current] = { x, y };
          setPoints(newPoints);
        }
      }}
      onMouseUp={() => (draggingIndex.current = null)}
      onMouseLeave={() => setHoverInfo(null)}
    />
  );
}
