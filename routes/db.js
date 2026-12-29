import "dotenv/config";

import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const contractJson = require("../prisma/schema.json");

export const contract = contractFromJson(contractJson);

const db = postgres({
  contract,
  url: process.env.DATABASE_URL,
});

export default db;
