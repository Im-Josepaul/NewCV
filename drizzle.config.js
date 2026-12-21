import "dotenv/config";

/** @type {import('drizzle-kit').Config} */
export default {
  schema: "./database/db/schema.js",
  out: "./database/drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
};
