import type { CollectionConfig } from "payload";

export const Dealers: CollectionConfig = {
  slug: "dealers",
  admin: { useAsTitle: "companyName" },
  labels: { singular: "買取業者", plural: "買取業者" },
  fields: [
    { name: "companyName", type: "text", required: true, label: "会社名" },
    { name: "contactName", type: "text", label: "担当者名" },
    { name: "email", type: "email", required: true, label: "メールアドレス" },
    { name: "phone", type: "text", label: "電話番号" },
    { name: "areas", type: "select", hasMany: true, label: "対応エリア", options: [
      { label: "北海道", value: "hokkaido" },
      { label: "東北", value: "tohoku" },
      { label: "関東", value: "kanto" },
      { label: "中部", value: "chubu" },
      { label: "近畿", value: "kinki" },
      { label: "中国", value: "chugoku" },
      { label: "四国", value: "shikoku" },
      { label: "九州・沖縄", value: "kyushu" },
    ]},
    { name: "active", type: "checkbox", defaultValue: true, label: "有効" },
    { name: "maxLeadsPerDay", type: "number", label: "1日の最大リード数", defaultValue: 10 },
  ],
};
