import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@apprikart.com";
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) throw new Error("Set ADMIN_PASSWORD to a unique password of at least 12 characters before seeding.");
  await prisma.user.upsert({ where: { email }, update: {}, create: { name: "Apprikart Admin", email, passwordHash: await bcrypt.hash(password, 12), role: "SUPER_ADMIN" } });
  const rates = [
    { name: "WhatsApp Utility - default", category: "UTILITY" as const, costPerMessage: "0.12", sellingPricePerMessage: "0.15" },
    { name: "WhatsApp Marketing - default", category: "MARKETING" as const, costPerMessage: "0.87", sellingPricePerMessage: "0.90" },
    { name: "WhatsApp Authentication - default", category: "AUTHENTICATION" as const, costPerMessage: "0.12", sellingPricePerMessage: "0.15" },
    { name: "WhatsApp Service - default", category: "SERVICE" as const, costPerMessage: "0.00", sellingPricePerMessage: "0.00" }
  ];
  for (const rate of rates) await prisma.messageRate.upsert({ where: { id: `default-${rate.category.toLowerCase()}` }, update: {}, create: { id: `default-${rate.category.toLowerCase()}`, ...rate, provider: "CONFIGURE_WITH_ACTUAL_BSP_RATES" } });
  console.log(`Seeded admin ${email} and editable sample message rates.`);
}
main().finally(() => prisma.$disconnect());
