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
            <b> b₀, b₁, …, bₙ </b> и представлява параметрична крива
            <b> B(t)</b>, където <b>t ∈ [0,1]</b>.
          </p>

          <p>
            В настоящата курсова работа кривата се построява изцяло чрез
            <b> алгоритъма на de Casteljau</b>, който има геометрична интерпретация
            и не използва аналитичната форма на полиномите на Бернщайн.
          </p>

          <p>
            Алгоритъмът на de Casteljau се основава на последователна линейна
            интерполация между съседни контролни точки. Нека:
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            bᵢ⁽⁰⁾ = bᵢ
          </p>

          <p>
            За <b>k = 1, …, n</b> се дефинират междинните точки:
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            bᵢ⁽ᵏ⁾(t) = (1 − t) · bᵢ⁽ᵏ⁻¹⁾ + t · bᵢ₊₁⁽ᵏ⁻¹⁾
          </p>

          <p>
            След <b>n</b> стъпки се получава точката:
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            B(t) = b₀⁽ⁿ⁾(t)
          </p>

          <p>
            Алгоритъмът е числено стабилен и позволява лесна интерактивна
            визуализация, което го прави особено подходящ за геометрично
            моделиране.
          </p>

          <p>
            Производната на крива на Безиер от степен <b>n</b> е крива на Безиер
            от степен <b>n − 1</b>, дефинирана чрез разликите на контролните точки.
            Тя определя направлението на тангентата в точката <b>B(t)</b>.
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            B′(t) = n · Σ (bᵢ₊₁ − bᵢ) · Bᵢ⁽ⁿ⁻¹⁾(t)
          </p>

          <p>
            На базата на производната се построява първата поляра на кривата.
            За даден параметър <b>t₁</b> тя се дефинира чрез формулата:
          </p>

          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            P(t) = B(t) + (t₁ − t) / n · B′(t)
          </p>

          <p>
            Полярната крива дава допълнителна геометрична информация за
            поведението на кривата и нейната диференциална структура.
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

            <img
              src="/demo.gif"
              alt="Demo usage"
              style={demoImage}
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />

            <p style={{ fontSize: 13, color: "#555" }}>
              • Преместете контролна точка с мишката  
              <br />
              • Променете параметрите t и t₁  
              <br />
              • Наблюдавайте промяната на кривата и полярите в реално време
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
