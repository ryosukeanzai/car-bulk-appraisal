import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  labels: { singular: "管理ユーザー", plural: "管理ユーザー" },
  fields: [],
};
