"use client";
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function CompleteContent() {
  const params = useSearchParams();
  const dealerCount = params.get("dealers") || "0";

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <header style={{
        background: "linear-gradient(135deg, #1a5276 0%, #2e86c1 100%)",
        color: "#fff", padding: "30px 20px", textAlign: "center",
      }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>車買取一括査定</h1>
      </header>

      <div style={{
        maxWidth: "500px", margin: "40px auto", padding: "40px 24px",
        background: "#fff", borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.1)", textAlign: "center",
      }}>
        <div style={{
          width: "80px", height: "80px", borderRadius: "50%",
          background: "#27ae60", color: "#fff", display: "inline-flex",
          alignItems: "center", justifyContent: "center", fontSize: "2.5rem",
          marginBottom: "20px",
        }}>✓</div>
        <h2 style={{ marginBottom: "10px" }}>査定依頼が完了しました！</h2>
        <p style={{ color: "#555", fontSize: "1.1rem", lineHeight: 1.6 }}>
          <strong style={{ color: "#2e86c1", fontSize: "1.5rem" }}>{dealerCount}社</strong>
          の買取業者に査定依頼を送信しました。
        </p>
        <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "20px" }}>
          各業者から順次ご連絡いたします。<br />
          お電話またはメールにてご対応ください。
        </p>
        <a href="/" style={{
          display: "inline-block", marginTop: "30px", padding: "12px 30px",
          background: "#2e86c1", color: "#fff", textDecoration: "none",
          borderRadius: "6px", fontSize: "1rem",
        }}>トップに戻る</a>
      </div>
    </div>
  );
}

export default function CompletePage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "100px" }}>読み込み中...</div>}>
      <CompleteContent />
    </Suspense>
  );
}
