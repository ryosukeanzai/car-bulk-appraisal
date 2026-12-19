import React from "react";

const GuideLinkComponent: React.FC = () => {
  return (
    <div style={{
      padding: "20px",
      marginBottom: "20px",
      background: "linear-gradient(135deg, #1a5276 0%, #2e86c1 100%)",
      borderRadius: "8px",
      color: "#fff",
    }}>
      <h3 style={{ margin: "0 0 8px", fontSize: "1.1rem" }}>車買取一括査定サイト</h3>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <a
          href="/admin/guide"
          style={{
            display: "inline-block",
            padding: "8px 16px",
            background: "#fff",
            color: "#1a5276",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "0.9rem",
          }}
        >
          操作ガイド・仕様書
        </a>
        <a
          href="/"
          target="_blank"
          style={{
            display: "inline-block",
            padding: "8px 16px",
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "0.9rem",
          }}
        >
          公開サイトを見る →
        </a>
      </div>
    </div>
  );
};

export default GuideLinkComponent;
