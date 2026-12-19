import { buildConfig } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { ja } from "@payloadcms/translations/languages/ja";
import path from "path";
import { fileURLToPath } from "url";

import { CarMakers } from "./collections/CarMakers";
import { CarModels } from "./collections/CarModels";
import { Dealers } from "./collections/Dealers";
import { Leads } from "./collections/Leads";
import { Users } from "./collections/Users";
import { Pages } from "./collections/Pages";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    components: {
      beforeDashboard: ["@/components/GuideLink"],
      views: {
        guide: {
          Component: "@/components/GuideView",
          path: "/guide",
        },
      },
    },
  },
  i18n: {
    supportedLanguages: { ja },
    fallbackLanguage: "ja",
  },
  collections: [Users, CarMakers, CarModels, Dealers, Leads, Pages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "car-satei-secret-change-me-in-production",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: "file:./car-satei.db",
    },
    push: true,
  }),
});
