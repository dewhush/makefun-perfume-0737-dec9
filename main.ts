import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Madam Moiselle DIY (inspired),10ml 80%EtOH. Top:4d orange,3d mandarin,3d bergamot,2d orange blossom. Heart:4d Turkish rose,3d jasmine,2d ylang ylang,2d mimosa. Base:3d patchouli,3d white musk,2d vanilla,2d vetiver,2d tonka,2d opoponax. Shake;age 4-6wk dark. Patch-test;avoid eyes.";

export function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry text must be 1-280 characters, got ${text.length}`);
  }
}

export function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY);
}

if (import.meta.main) main();
