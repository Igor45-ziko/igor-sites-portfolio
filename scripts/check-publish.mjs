import { readFileSync } from "node:fs";
const config = JSON.parse(
  readFileSync(new URL("../site.config.json", import.meta.url), "utf8"),
);
const { telegram, email, phone, max, vk } = config.contacts;
if (!email)
  throw new Error(
    "Publication blocked: add the owner-approved email for mailto links in site.config.json. Never invent contact details.",
  );
if (telegram && !/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}$/.test(telegram))
  throw new Error("Invalid Telegram URL");
if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  throw new Error("Invalid email");
if (phone && !/^\+\d{10,15}$/.test(phone))
  throw new Error("Phone must use international format");
for (const [name, value] of Object.entries({ max, vk })) {
  if (value && (typeof value !== "string" || !/^https:\/\//.test(value)))
    throw new Error(`Invalid ${name} URL`);
}
for (const value of Object.values(config.prices))
  if (value !== null && (typeof value !== "string" || !value.trim()))
    throw new Error("Prices must be approved text or null");
for (const link of [config.kwork, config.slideUrl]) {
  const url = new URL(link);
  if (url.protocol !== "https:" || url.hostname !== "kwork.ru")
    throw new Error("Invalid Kwork link");
}
console.log("Publication configuration is complete.");
