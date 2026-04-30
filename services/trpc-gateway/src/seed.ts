import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env") });
import { prisma } from "@print-farm/db";
import { auth } from "./auth.js";

async function seed() {
  const email = "admin@test.com";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Admin already exists, skipping seed.");
    await prisma.$disconnect();
    return;
  }

  await auth.api.signUpEmail({
    body: {
      email,
      password: "testtest",
      name: "Admin",
    },
  });

  await prisma.user.update({
    where: { email },
    data: { role: "admin", emailVerified: true },
  });

  console.log(`Admin seeded: ${email}`);
  await prisma.$disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
