"use client";
import React, { useState, useEffect } from "react";

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "12px", border: "1px solid #ddd",
  borderRadius: "6px", fontSize: "1rem", boxSizing: "border-box",
};
const labelStyle: React.CSSProperties = {
  display: "block", marginBottom: "4px", fontWeight: "bold", fontSize: "0.9rem",
};
const fieldStyle: React.CSSProperties = { marginBottom: "16px" };

type Option = { id: string; name: string };

export function AssessmentForm() {
  const [makers, setMakers] = useState<Option[]>([]);
  const [models, setModels] = useState<Option[]>([]);
  const [form, setForm] = useState({
    maker: "", model: "", year: "", mileage: "",
    condition: "good", customerName: "", email: "", phone: "", postalCode: "", comment: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/car-makers?limit=100&sort=sortOrder")
      .then((r) => r.json())
      .then((d) => setMakers(d.docs?.map((m: any) => ({ id: m.id, name: m.name })) || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!form.maker) { setModels([]); return; }
    fetch(`/api/car-models?where[maker][equals]=${form.maker}&limit=200&sort=name`)
      .then((r) => r.json())
      .then((d) => setModels(d.docs?.map((m: any) => ({ id: m.id, name: m.name })) || []))
      .catch(() => {});
  }, [form.maker]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/submit-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("送信に失敗しました");
      const data = await res.json();
      window.location.href = `/complete?dealers=${data.dealerCount}`;
    } catch (err: any) {
      setError(err.message || "エラーが発生しました");
    } finally {
      setSubmitting(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <form onSubmit={submit} style={{ background: "#fff", padding: "24px", borderRadius: "8px", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <div style={fieldStyle}>
          <label style={labelStyle}>メーカー *</label>
          <select style={inputStyle} value={form.maker} onChange={set("maker")} required>
            <option value="">選択してください</option>
            {makers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>車種 *</label>
          <select style={inputStyle} value={form.model} onChange={set("model")} required disabled={!form.maker}>
            <option value="">選択してください</option>
            {models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>年式 *</label>
          <select style={inputStyle} value={form.year} onChange={set("year")} required>
            <option value="">選択してください</option>
            {years.map((y) => <option key={y} value={y}>{y}年</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>走行距離</label>
          <select style={inputStyle} value={form.mileage} onChange={set("mileage")}>
            <option value="">選択してください</option>
            <option value="10000">〜1万km</option>
            <option value="30000">1〜3万km</option>
            <option value="50000">3〜5万km</option>
            <option value="70000">5〜7万km</option>
            <option value="100000">7〜10万km</option>
            <option value="150000">10〜15万km</option>
            <option value="200000">15万km以上</option>
          </select>
        </div>
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>車の状態</label>
        <select style={inputStyle} value={form.condition} onChange={set("condition")}>
          <option value="excellent">非常に良い</option>
          <option value="good">良い</option>
          <option value="fair">普通</option>
          <option value="repaired">修復歴あり</option>
          <option value="not_running">不動車</option>
        </select>
      </div>

      <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "20px 0" }} />
      <h3 style={{ margin: "0 0 16px", fontSize: "1rem" }}>お客様情報</h3>

      <div style={fieldStyle}>
        <label style={labelStyle}>お名前 *</label>
        <input style={inputStyle} value={form.customerName} onChange={set("customerName")} required placeholder="山田 太郎" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
        <div style={fieldStyle}>
          <label style={labelStyle}>電話番号 *</label>
          <input style={inputStyle} type="tel" value={form.phone} onChange={set("phone")} required placeholder="090-1234-5678" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>郵便番号</label>
          <input style={inputStyle} value={form.postalCode} onChange={set("postalCode")} placeholder="123-4567" />
        </div>
      </div>
      <div style={fieldStyle}>
        <label style={labelStyle}>メールアドレス *</label>
        <input style={inputStyle} type="email" value={form.email} onChange={set("email")} required placeholder="example@email.com" />
      </div>
      <div style={fieldStyle}>
        <label style={labelStyle}>備考</label>
        <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={form.comment} onChange={set("comment")} placeholder="ご要望があればお書きください" />
      </div>

      {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}

      <button type="submit" disabled={submitting} style={{
        width: "100%", padding: "16px", fontSize: "1.2rem", fontWeight: "bold",
        background: submitting ? "#aaa" : "#e74c3c", color: "#fff", border: "none",
        borderRadius: "8px", cursor: submitting ? "default" : "pointer",
        transition: "background 0.2s",
      }}>
        {submitting ? "送信中..." : "無料で査定を依頼する"}
      </button>
      <p style={{ textAlign: "center", fontSize: "0.8rem", color: "#888", marginTop: "8px" }}>
        ※ 入力いただいた情報は提携買取業者に提供されます
      </p>
    </form>
  );
}
