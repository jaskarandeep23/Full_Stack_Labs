import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing");
}

console.log("Database hostname:", new URL(connectionString).hostname);

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });