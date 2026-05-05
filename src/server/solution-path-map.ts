import { buildSolutionPathMap } from "./problems-api.ts";

let cached: Map<string, string> | null = null;

export async function getSolutionPathMap(): Promise<Map<string, string>> {
  if (!cached) {
    cached = await buildSolutionPathMap();
  }
  return cached;
}
