import "server-only";
import path from "node:path";
import { stat } from "node:fs/promises";

export const ROM_PATH = path.join(process.cwd(), "private", "rom", "legacy.sfc");

export async function romSize(): Promise<number | null> {
  try {
    return (await stat(ROM_PATH)).size;
  } catch {
    return null;
  }
}
