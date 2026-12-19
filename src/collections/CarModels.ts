import type { CollectionConfig } from "payload";

export const CarModels: CollectionConfig = {
  slug: "car-models",
  admin: { useAsTitle: "name" },
  labels: { singular: "車種", plural: "車種" },
  access: {
    read: () => true,
  },
  fields: [
    { name: "name", type: "text", required: true, label: "車種名" },
    {
      name: "maker",
      type: "relationship",
      relationTo: "car-makers",
      required: true,
      label: "メーカー",
    },
    { name: "yearFrom", type: "number", label: "販売開始年" },
    { name: "yearTo", type: "number", label: "販売終了年" },
    { name: "bodyType", type: "select", label: "ボディタイプ", options: [
      { label: "セダン", value: "sedan" },
      { label: "SUV", value: "suv" },
      { label: "ミニバン", value: "minivan" },
      { label: "コンパクト", value: "compact" },
      { label: "軽自動車", value: "kei" },
      { label: "ワゴン", value: "wagon" },
      { label: "クーペ", value: "coupe" },
      { label: "トラック", value: "truck" },
      { label: "その他", value: "other" },
    ]},
  ],
};
