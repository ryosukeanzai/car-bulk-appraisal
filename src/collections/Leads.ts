import type { CollectionConfig } from "payload";

export const Leads: CollectionConfig = {
  slug: "leads",
  admin: { useAsTitle: "customerName" },
  labels: { singular: "査定依頼", plural: "査定依頼" },
  fields: [
    { name: "customerName", type: "text", required: true, label: "お客様名" },
    { name: "email", type: "email", required: true, label: "メールアドレス" },
    { name: "phone", type: "text", required: true, label: "電話番号" },
    { name: "postalCode", type: "text", label: "郵便番号" },
    { name: "maker", type: "relationship", relationTo: "car-makers", label: "メーカー" },
    { name: "model", type: "relationship", relationTo: "car-models", label: "車種" },
    { name: "year", type: "number", label: "年式" },
    { name: "mileage", type: "number", label: "走行距離（km）" },
    { name: "condition", type: "select", label: "車の状態", options: [
      { label: "非常に良い", value: "excellent" },
      { label: "良い", value: "good" },
      { label: "普通", value: "fair" },
      { label: "修復歴あり", value: "repaired" },
      { label: "不動車", value: "not_running" },
    ]},
    { name: "comment", type: "textarea", label: "備考" },
    { name: "sentToDealers", type: "relationship", relationTo: "dealers", hasMany: true, label: "送信先業者" },
    { name: "status", type: "select", defaultValue: "new", label: "ステータス", options: [
      { label: "新規", value: "new" },
      { label: "送信済み", value: "sent" },
      { label: "対応中", value: "in_progress" },
      { label: "成約", value: "closed" },
      { label: "キャンセル", value: "cancelled" },
    ]},
  ],
};
