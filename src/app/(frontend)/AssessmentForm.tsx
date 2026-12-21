"use client";
import React, { useState, useEffect } from "react";

type Option = { id: string; name: string };

const STEPS = ["メーカー", "車種", "年式", "走行距離", "状態", "お客様情報"];

const MILEAGE_OPTIONS = [
  { value: "5000", label: "〜5,000km" },
  { value: "10000", label: "〜10,000km" },
  { value: "20000", label: "〜20,000km" },
  { value: "30000", label: "〜30,000km" },
  { value: "50000", label: "〜50,000km" },
  { value: "70000", label: "〜70,000km" },
  { value: "100000", label: "〜100,000km" },
  { value: "150000", label: "〜150,000km" },
  { value: "200000", label: "150,000km以上" },
];

const REPAIR_OPTIONS = [
  { value: "none", label: "なし" },
  { value: "repaired", label: "修復済み" },
  { value: "not_repaired", label: "未修復" },
  { value: "not_running", label: "走行不可" },
];

const SELL_TIMING_OPTIONS = [
  { value: "1month", label: "1ヶ月以内" },
  { value: "3months", label: "3ヶ月以内" },
  { value: "undecided", label: "時期は未定" },
];

export function AssessmentForm() {
  const [step, setStep] = useState(0);
  const [makers, setMakers] = useState<Option[]>([]);
  const [models, setModels] = useState<Option[]>([]);
  const [form, setForm] = useState({
    maker: "", makerName: "",
    model: "", modelName: "",
    year: "",
    mileage: "",
    repairHistory: "none",
    sellTiming: "3months",
    condition: "good",
    customerName: "", email: "", phone: "", postalCode: "", comment: "",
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

  const set = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const selectMaker = (m: Option) => {
    set("maker", m.id);
    set("makerName", m.name);
    set("model", "");
    set("modelName", "");
    setStep(1);
  };

  const selectModel = (m: Option) => {
    set("model", m.id);
    set("modelName", m.name);
    setStep(2);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  const conditionMap: Record<string, string> = {
    none: "good",
    repaired: "repaired",
    not_repaired: "fair",
    not_running: "not_running",
  };

  const submit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/submit-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          condition: conditionMap[form.repairHistory] || "good",
        }),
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

  const progressBar = (
    <div style={{ marginBottom: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{
            fontSize: "0.7rem",
            color: i <= step ? "#d32f2f" : "#bbb",
            fontWeight: i === step ? "bold" : "normal",
            textAlign: "center",
            flex: 1,
          }}>{s}</div>
        ))}
      </div>
      <div style={{ background: "#eee", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
        <div style={{
          width: `${((step + 1) / STEPS.length) * 100}%`,
          height: "100%",
          background: "linear-gradient(90deg, #d32f2f, #f44336)",
          borderRadius: "4px",
          transition: "width 0.3s ease",
        }} />
      </div>
    </div>
  );

  const btnGrid: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "8px",
  };

  const choiceBtn = (selected: boolean): React.CSSProperties => ({
    padding: "14px 8px",
    border: selected ? "2px solid #d32f2f" : "1px solid #ddd",
    borderRadius: "8px",
    background: selected ? "#fef2f2" : "#fff",
    color: selected ? "#d32f2f" : "#333",
    cursor: "pointer",
    fontSize: "0.95rem",
    fontWeight: selected ? "bold" : "normal",
    textAlign: "center",
    transition: "all 0.15s ease",
  });

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "14px", border: "1px solid #ddd",
    borderRadius: "8px", fontSize: "1rem", boxSizing: "border-box",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block", marginBottom: "6px", fontWeight: "bold", fontSize: "0.9rem", color: "#333",
  };

  const backBtn = (
    <button
      type="button"
      onClick={() => setStep((s) => s - 1)}
      style={{
        background: "none", border: "none", color: "#888", cursor: "pointer",
        fontSize: "0.9rem", padding: "8px 0", marginBottom: "8px",
      }}
    >
      &#8592; 戻る
    </button>
  );

  const stepTitle = (text: string, sub?: string) => (
    <div style={{ marginBottom: "16px" }}>
      <h3 style={{ margin: "0 0 4px", fontSize: "1.1rem", color: "#222" }}>{text}</h3>
      {sub && <p style={{ margin: 0, fontSize: "0.8rem", color: "#888" }}>{sub}</p>}
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div>
            {stepTitle("メーカーを選択", "お車のメーカーをお選びください")}
            <div style={btnGrid}>
              {makers.map((m) => (
                <button key={m.id} type="button" style={choiceBtn(form.maker === m.id)} onClick={() => selectMaker(m)}>
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            {backBtn}
            {stepTitle("車種を選択", `${form.makerName}の車種をお選びください`)}
            <div style={btnGrid}>
              {models.map((m) => (
                <button key={m.id} type="button" style={choiceBtn(form.model === m.id)} onClick={() => selectModel(m)}>
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            {backBtn}
            {stepTitle("年式を選択", "初度登録年をお選びください")}
            <div style={{ ...btnGrid, gridTemplateColumns: "repeat(5, 1fr)" }}>
              {years.map((y) => (
                <button key={y} type="button" style={choiceBtn(form.year === String(y))} onClick={() => { set("year", String(y)); setStep(3); }}>
                  {y}年
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            {backBtn}
            {stepTitle("走行距離を選択", "だいたいの距離で構いません")}
            <div style={{ ...btnGrid, gridTemplateColumns: "repeat(3, 1fr)" }}>
              {MILEAGE_OPTIONS.map((o) => (
                <button key={o.value} type="button" style={choiceBtn(form.mileage === o.value)} onClick={() => { set("mileage", o.value); setStep(4); }}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            {backBtn}
            {stepTitle("修復歴", "フレーム部分の修復・交換が該当します（こすり傷は該当しません）")}
            <div style={{ ...btnGrid, gridTemplateColumns: "repeat(2, 1fr)", marginBottom: "24px" }}>
              {REPAIR_OPTIONS.map((o) => (
                <button key={o.value} type="button" style={choiceBtn(form.repairHistory === o.value)} onClick={() => set("repairHistory", o.value)}>
                  {o.label}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: "8px" }}>
              <h3 style={{ margin: "0 0 4px", fontSize: "1.1rem", color: "#222" }}>売却希望時期</h3>
              <p style={{ margin: "0 0 12px", fontSize: "0.8rem", color: "#888" }}>売却時期が早いほど高値がつきやすくなります</p>
            </div>
            <div style={{ ...btnGrid, gridTemplateColumns: "repeat(3, 1fr)" }}>
              {SELL_TIMING_OPTIONS.map((o) => (
                <button key={o.value} type="button" style={choiceBtn(form.sellTiming === o.value)} onClick={() => set("sellTiming", o.value)}>
                  {o.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep(5)}
              style={{
                width: "100%", padding: "16px", fontSize: "1.1rem", fontWeight: "bold",
                background: "linear-gradient(135deg, #d32f2f, #f44336)",
                color: "#fff", border: "none", borderRadius: "10px",
                cursor: "pointer", marginTop: "16px",
                boxShadow: "0 4px 12px rgba(211,47,47,0.3)",
              }}
            >
              次へ
            </button>
          </div>
        );

      case 5:
        return (
          <div>
            {backBtn}
            {stepTitle(`${form.makerName} ${form.modelName} の査定依頼`, "お客様情報を入力してください")}

            <div style={{ background: "#f8f9fa", borderRadius: "8px", padding: "12px 16px", marginBottom: "16px", fontSize: "0.85rem", color: "#555" }}>
              {form.makerName} {form.modelName} / {form.year}年式 / {MILEAGE_OPTIONS.find(o => o.value === form.mileage)?.label || ""} / 修復歴: {REPAIR_OPTIONS.find(o => o.value === form.repairHistory)?.label || ""}
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>お名前 <span style={{ color: "#d32f2f" }}>*</span></label>
              <input style={inputStyle} value={form.customerName} onChange={(e) => set("customerName", e.target.value)} required placeholder="山田 太郎" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>電話番号 <span style={{ color: "#d32f2f" }}>*</span></label>
                <input style={inputStyle} type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} required placeholder="090-1234-5678" />
              </div>
              <div style={{ marginBottom: "14px" }}>
                <label style={labelStyle}>郵便番号</label>
                <input style={inputStyle} value={form.postalCode} onChange={(e) => set("postalCode", e.target.value)} placeholder="123-4567" />
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>メールアドレス <span style={{ color: "#d32f2f" }}>*</span></label>
              <input style={inputStyle} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required placeholder="example@email.com" />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={labelStyle}>備考</label>
              <textarea
                style={{ ...inputStyle, height: "70px", resize: "vertical" }}
                value={form.comment}
                onChange={(e) => set("comment", e.target.value)}
                placeholder="ご要望があればお書きください"
              />
            </div>

            {error && <p style={{ color: "#d32f2f", fontSize: "0.9rem", margin: "0 0 8px" }}>{error}</p>}

            <button
              type="button"
              onClick={submit}
              disabled={submitting || !form.customerName || !form.phone || !form.email}
              style={{
                width: "100%", padding: "18px", fontSize: "1.2rem", fontWeight: "bold",
                background: (submitting || !form.customerName || !form.phone || !form.email)
                  ? "#ccc"
                  : "linear-gradient(135deg, #d32f2f, #f44336)",
                color: "#fff", border: "none", borderRadius: "10px",
                cursor: (submitting || !form.customerName || !form.phone || !form.email) ? "default" : "pointer",
                boxShadow: "0 4px 12px rgba(211,47,47,0.3)",
                transition: "all 0.2s",
              }}
            >
              {submitting ? "送信中..." : "無料で査定を依頼する"}
            </button>

            <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#999", marginTop: "10px", lineHeight: 1.5 }}>
              ※ 入力いただいた情報は提携買取業者に提供されます<br />
              ※ 査定は完全無料です。売却の義務はありません
            </p>
          </div>
        );
    }
  };

  return (
    <div style={{
      background: "#fff",
      padding: "24px",
      borderRadius: "12px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    }}>
      {progressBar}
      {renderStep()}
    </div>
  );
}
