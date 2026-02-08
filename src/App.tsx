import { useState } from "react";
import BezierCanvas from "./canvas/BezierCanvas";
import Description from "./components/Description";
import type { Point } from "./math/types";

/* ================= INITIAL STATE ================= */

const INITIAL_POINTS: Point[] = [
  { x: 120, y: 420 },
  { x: 260, y: 120 },
  { x: 540, y: 120 },
  { x: 680, y: 420 },
];

const INITIAL_T = 0.35;
const INITIAL_T1 = 1.0;

export default function App() {
  const [points, setPoints] = useState<Point[]>([...INITIAL_POINTS]);

  const [t, setT] = useState(INITIAL_T);
  const [t1, setT1] = useState(INITIAL_T1);

  // toggle-и
  const [showGrid, setShowGrid] = useState(true);
  const [showPolygon, setShowPolygon] = useState(true);
  const [showTangent, setShowTangent] = useState(true);
  const [showPolar, setShowPolar] = useState(true);

  /* ================= RESET ================= */

  const resetAll = () => {
    setPoints([...INITIAL_POINTS]);
    setT(INITIAL_T);
    setT1(INITIAL_T1);

    setShowGrid(true);
    setShowPolygon(true);
    setShowTangent(true);
    setShowPolar(true);
  };

  /* ================= EXPORT ================= */

  const exportImage = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "hodograph.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div
      style={{
        background: "#ffffff",
        padding: 20,
        borderRadius: 6,
        width: 920,
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
      }}
    >
      {/* ================= OFFICIAL HEADER ================= */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <h1 style={{ marginBottom: 8 }}>Поляра на крива на Bezier</h1>

        <div style={{ fontSize: 15, marginBottom: 10 }}>
          Курсова работа на <b>Владимир Бойчев</b>
        </div>

        <div style={{ fontSize: 14, lineHeight: 1.6 }}>
          <div>Специалност: Софтуерно инженерство</div>
          <div>Курс: II</div>
          <div>Факултетен номер: 5MI0600447</div>
        </div>
      </div>

      {/* ================= DESCRIPTION ================= */}
      <Description />

      {/* ================= VISUALIZATION ================= */}
      <BezierCanvas
        points={points}
        setPoints={setPoints}
        t={t}
        t1={t1}
        showGrid={showGrid}
        showPolygon={showPolygon}
        showTangent={showTangent}
        showPolar={showPolar}
      />

      {/* ================= CONTROLS ================= */}
      <div className="controls">
        <div className="control">
          <label>Параметър t: {t.toFixed(2)}</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={t}
            onChange={(e) => setT(+e.target.value)}
          />
        </div>

        <div className="control">
          <label>Параметър t₁: {t1.toFixed(2)}</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={t1}
            onChange={(e) => setT1(+e.target.value)}
          />
        </div>
      </div>

      {/* ================= TOGGLES ================= */}
      <div className="controls">
        <label>
          <input
            type="checkbox"
            checked={showGrid}
            onChange={() => setShowGrid(!showGrid)}
          />{" "}
          Координатна система
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={showPolygon}
            onChange={() => setShowPolygon(!showPolygon)}
          />{" "}
          Контролен полигон
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={showTangent}
            onChange={() => setShowTangent(!showTangent)}
          />{" "}
          Тангента
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            checked={showPolar}
            onChange={() => setShowPolar(!showPolar)}
          />{" "}
          Първа поляра
        </label>
      </div>

      {/* ================= BUTTONS ================= */}
      <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
        <button onClick={exportImage}>Export PNG</button>
        <button
          onClick={resetAll}
          style={{
            background: "linear-gradient(135deg, #999, #777)",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
