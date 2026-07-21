// Adapted for the portfolio: the original read JSON from disk with
// fs.readFileSync(process.cwd() + "/data/...") which only works server-side.
// This embedded copy runs the scoring engine in the browser, so the fixtures
// are imported statically instead. Behavior is identical — same JSON, same
// keys — and the three data modules that call loadFixture() are unchanged.
import benchmarks from "@/data/benchmarks.json";
import brandSignals from "@/data/brand-signals.json";
import scoringConfig from "@/data/scoring-config.json";

const FIXTURES: Record<string, unknown> = {
  "benchmarks.json": benchmarks,
  "brand-signals.json": brandSignals,
  "scoring-config.json": scoringConfig,
};

/** Return a pre-imported fixture by filename (matches the original API). */
export function loadFixture<T>(filename: string): T {
  const data = FIXTURES[filename];
  if (data === undefined) {
    throw new Error(`Unknown fixture: ${filename}`);
  }
  return data as T;
}
