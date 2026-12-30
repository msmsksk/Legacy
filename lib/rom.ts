import "server-only";
import path from "node:path";
import { readdirSync } from "node:fs";
import { stat } from "node:fs/promises";

const dir = path.join(process.cwd(), "private", "rom");
const file = readdirSync(dir).find((f) => /\.(sfc|smc)$/i.test(f));

export const ROM_PATH = path.join(dir, file ?? "legacy.sfc");

export async function romSize(): Promise<number | null> {
  try {
    return (await stat(ROM_PATH)).size;
  } catch {
    return null;
  }
}
