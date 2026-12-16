import { faker } from "@faker-js/faker";
import { createHash } from "../utils/utils.js";

faker.locale = "es_MX";

export const generateMockUsers = (quantity) => {
 const users = [];
 const hashedPassword = createHash("GP6G22S1KMKJXC4S");

 for (let i = 0; i < quantity; i++) {
  const first_name = faker.person.firstName();
  const last_name = faker.person.lastName();
  const safeFirst = String(first_name).toLowerCase().replace(/[^a-z0-9]/g, "");
  const safeLast = String(last_name).toLowerCase().replace(/[^a-z0-9]/g, "");
  const email = `${safeFirst}.${safeLast}.${Date.now()}.${i}@example.com`;

  users.push({
   first_name,
   last_name,
   email,
   password: hashedPassword,
   role: Math.random() < 0.5 ? "public" : "admin",
  });
 }

 return users;
};