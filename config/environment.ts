import path from "path";
import dotenv from "dotenv";
import type { EnvConfig } from "../types/environment.types";
import { ConfigurationException } from "../exceptions/customExceptions";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

function requireEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new ConfigurationException(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env: Readonly<EnvConfig> = Object.freeze({
  frontendBaseUrl: requireEnv("FRONTEND_BASE_URL", "http://localhost:5173"),
  usersApiBaseUrl: requireEnv("USERS_API_BASE_URL", "http://localhost:4000/api"),
  productsApiBaseUrl: requireEnv("PRODUCTS_API_BASE_URL", "http://localhost:4001/api"),
  adminEmail: requireEnv("ADMIN_EMAIL", "admin@acme.test"),
  adminPassword: requireEnv("ADMIN_PASSWORD", "admin123"),
  headless: process.env.HEADLESS !== "false",
  slowMo: Number(process.env.SLOW_MO || 0),
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT || 15000),
  apiTimeout: Number(process.env.API_TIMEOUT || 30000)
});
