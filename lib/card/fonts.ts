import { readFileSync } from "node:fs";
import path from "node:path";

export type LoadedFont = {
  name: string;
  data: Buffer;
  weight: 400 | 500 | 600 | 700 | 800 | 900;
  style: "normal";
};

const WEIGHTS = [400, 500, 600, 700, 800, 900] as const;
let cached: LoadedFont[] | null = null;

/**
 * Inter is bundled in assets/fonts (SIL Open Font License). The card never
 * fetches a font at render time; a cold start reads six local files once.
 */
export function loadCardFonts(): LoadedFont[] {
  if (cached) return cached;

  cached = WEIGHTS.map((weight) => ({
    name: "Inter",
    data: readFileSync(path.join(process.cwd(), "assets", "fonts", `Inter-${weight}.ttf`)),
    weight,
    style: "normal" as const,
  }));

  return cached;
}
