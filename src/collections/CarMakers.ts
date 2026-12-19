import type { CollectionConfig } from "payload";

export const CarMakers: CollectionConfig = {
  slug: "car-makers",
  admin: { useAsTitle: "name" },
  labels: { singular: "メーカー", plural: "メーカー" },
  access: {
    read: () => true,
  },
  fields: [
    { name: "name", type: "text", required: true, label: "メーカー名" },
    { name: "nameEn", type: "text", label: "メーカー名（英語）" },
    { name: "sortOrder", type: "number", label: "表示順", defaultValue: 0 },
  ],
};
