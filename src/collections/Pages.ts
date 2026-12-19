import type { CollectionConfig } from "payload";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { useAsTitle: "title" },
  labels: { singular: "ページ", plural: "ページ" },
  fields: [
    { name: "title", type: "text", required: true, label: "タイトル" },
    { name: "slug", type: "text", required: true, unique: true, label: "スラッグ" },
    { name: "content", type: "richText", label: "本文" },
    { name: "metaDescription", type: "textarea", label: "メタディスクリプション" },
  ],
};
