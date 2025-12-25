export default function Description() {
  return (
    <div style={{ marginBottom: 20 }}>
      {/* ================= THEORY ================= */}
      <details open>
        <summary style={summaryStyle}>
          Математическо описание на алгоритъма
        </summary>
        <div style={contentStyle}>
          <p>
            Кривата на Безиер се задава чрез контролни точки
            <b> b₀, b₁, …, bₙ </b> и се изчислява чрез алгоритъма на de Casteljau.
          </p>

          <p>
            За параметър <b>t ∈ [0,1]</b> алгоритъмът рекурсивно интерполира
            между контролните точки, като крайната точка дава точката
            <b> B(t)</b> от кривата.
          </p>

          <p>
            Производната на кривата е крива на Безиер от по-ниска степен и
            определя тангентата в точката <b>B(t)</b>.
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            P(t) = B(t) + (t₁ − t) / n · B′(t)
          </p>

          <p>
            Тази формула се използва за построяване на първата поляра на кривата.
          </p>
        </div>
      </details>

      {/* ================= USER GUIDE ================= */}
      <details>
        <summary style={summaryStyle}>
          User Guide (Ръководство за работа)
        </summary>
        <div style={contentStyle}>
          <ul>
            <li>
              <b>Контролни точки</b> – червените точки могат да се местят с мишката.
            </li>
            <li>
              <b>Параметър t</b> – определя точката върху кривата и тангентата.
            </li>
            <li>
              <b>Параметър t₁</b> – определя първата поляра.
            </li>
            <li>
              <b>Toggle-и</b> – включване и изключване на отделни елементи.
            </li>
            <li>
              <b>Export PNG</b> – запазва текущата визуализация.
            </li>
            <li>
              <b>Reset</b> – връща началното състояние.
            </li>
          </ul>

          {/* ================= DEMO ================= */}
          <div style={demoBox}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>
              Демонстрация
            </div>

            {/* ВАРИАНТ 1: GIF */}
            {/* сложи файл demo.gif в public/ */}
            <img
              src="/demo.gif"
              alt="Demo usage"
              style={demoImage}
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />

            {/* ВАРИАНТ 2: fallback текст */}
            <p style={{ fontSize: 13, color: "#555" }}>
              • Премести контролна точка с мишката  
              <br />
              • Промени параметрите t и t₁  
              <br />
              • Наблюдавай промяната на кривата и полярите в реално време
            </p>
          </div>
        </div>
      </details>
    </div>
  );
}

/* ================= STYLES ================= */

const summaryStyle: React.CSSProperties = {
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
  marginBottom: 6,
};

const contentStyle: React.CSSProperties = {
  padding: "8px 0 12px 12px",
  fontSize: 14,
  color: "#333",
};

const demoBox: React.CSSProperties = {
  marginTop: 12,
  padding: 10,
  background: "#f5f6fa",
  borderRadius: 6,
  border: "1px solid #ddd",
};

const demoImage: React.CSSProperties = {
  width: "100%",
  maxWidth: 400,
  borderRadius: 4,
  border: "1px solid #ccc",
  marginBottom: 8,
};
