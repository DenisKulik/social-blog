import { existsSync } from "node:fs";
import { resolve } from "node:path";

export const DEFAULT_API_URL = "http://localhost:8000";

export function loadEnv(): void {
  const envPath = resolve(process.cwd(), ".env");

  if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
  }
}

export function getApiUrl(): string {
  return process.env.API_URL ?? DEFAULT_API_URL;
}
