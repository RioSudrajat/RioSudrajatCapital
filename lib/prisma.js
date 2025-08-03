import { PrismaClient } from "@/lib/generated/prisma";

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}

// globalThis.prisma: this global variable  ensures tht the PrismaClient instance is
//  reused across hot reeloads during development. without this, each time your applicaion reloads,
//  a new instance of the prisma client would be cerated. potentially leading to connection issues.
