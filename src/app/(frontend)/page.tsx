import React from "react";
import { AssessmentForm } from "./AssessmentForm";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <header style={{
        background: "linear-gradient(135deg, #1a5276 0%, #2e86c1 100%)",
        color: "#fff",
        padding: "40px 20px",
        textAlign: "center",
      }}>
        <h1 style={{ fontSize: "2rem", margin: "0 0 10px" }}>
          愛車の最高額、<span style={{ color: "#f9e79f" }}>60秒</span>でわかる
        </h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.9, margin: 0 }}>
          最大10社の買取業者が無料で査定。入力はカンタン！
        </p>
      </header>

      {/* Steps */}
      <section style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        padding: "30px 20px",
        background: "#f8f9fa",
        flexWrap: "wrap",
      }}>
        {[
          { step: "1", title: "車の情報を入力", desc: "メーカー・車種・年式を選ぶだけ" },
          { step: "2", title: "複数社が査定", desc: "最大10社が買取価格を提示" },
          { step: "3", title: "最高額で売却", desc: "一番高い業者を選んで売却" },
        ].map((item) => (
          <div key={item.step} style={{ textAlign: "center", maxWidth: "200px" }}>
            <div style={{
              width: "50px", height: "50px", borderRadius: "50%",
              background: "#2e86c1", color: "#fff", display: "inline-flex",
              alignItems: "center", justifyContent: "center", fontSize: "1.5rem",
              fontWeight: "bold", marginBottom: "10px",
            }}>{item.step}</div>
            <h3 style={{ margin: "5px 0", fontSize: "1rem" }}>{item.title}</h3>
            <p style={{ margin: 0, color: "#666", fontSize: "0.9rem" }}>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Form */}
      <section style={{ maxWidth: "600px", margin: "0 auto", padding: "30px 20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>無料査定スタート</h2>
        <AssessmentForm />
      </section>

      {/* Trust */}
      <section style={{
        background: "#f8f9fa",
        padding: "40px 20px",
        textAlign: "center",
      }}>
        <h2 style={{ marginBottom: "20px" }}>選ばれる理由</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
          {[
            { title: "完全無料", desc: "査定も売却も手数料は一切かかりません" },
            { title: "最短60秒", desc: "かんたん入力ですぐに査定依頼" },
            { title: "最大10社比較", desc: "競争原理で最高額を引き出します" },
          ].map((item) => (
            <div key={item.title} style={{
              background: "#fff", padding: "20px", borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)", maxWidth: "250px",
            }}>
              <h3 style={{ color: "#2e86c1", margin: "0 0 8px" }}>{item.title}</h3>
              <p style={{ margin: 0, color: "#555", fontSize: "0.9rem" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: "#1a5276",
        color: "#aaa",
        textAlign: "center",
        padding: "20px",
        fontSize: "0.85rem",
      }}>
        <p>&copy; 2024 車買取一括査定 All rights reserved.</p>
      </footer>
    </div>
  );
}
