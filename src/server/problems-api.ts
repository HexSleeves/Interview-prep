import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { allProblems } from "../registry/index.ts";
import { TreeNode, bstToArray } from "../types/tree.ts";
import { extractStarterCode } from "./harness.ts";

export type ProblemResponse = {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  visibleTestCases: Array<{ input: unknown; expected: unknown }>;
  starterCode: string;
};

// TanStack Start uses seroval for RPC payloads — it can't serialize class instances
// it doesn't recognize. Walk the value and convert any TreeNode (used by BST problems)
// to its array form so the client receives plain JSON.
function serializeForWire(value: unknown): unknown {
  if (value instanceof TreeNode) return bstToArray(value);
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map(serializeForWire);
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = serializeForWire(v);
    }
    return out;
  }
  return value;
}

async function* walkTsFiles(dir: string): AsyncGenerator<string> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walkTsFiles(full);
    } else if (entry.name.endsWith(".ts")) {
      yield full;
    }
  }
}

export async function buildSolutionPathMap(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  for await (const file of walkTsFiles("src/problems")) {
    if (file.includes("index") || file.includes("_template")) continue;
    // Vite's dynamic-import-vars limits each ${var} to one path segment.
    // Split into ${domain}/${name} so each variable is a single segment.
    const rel = file.replace(/^src\/problems\//, "").replace(/\.ts$/, "");
    const slashIdx = rel.indexOf("/");
    if (slashIdx < 0) continue;
    const domain = rel.slice(0, slashIdx);
    const name = rel.slice(slashIdx + 1);
    try {
      const mod = await import(`../problems/${domain}/${name}.ts`);
      if (mod.problem?.id) {
        map.set(mod.problem.id, file.replace("src/problems", "src/solutions"));
      }
    } catch {
      // skip unimportable files
    }
  }
  return map;
}

export async function getProblemResponse(
  id: string,
  solutionPathMap: Map<string, string>,
): Promise<ProblemResponse | null> {
  const problem = allProblems.find((p) => p.id === id);
  if (!problem) return null;

  const solutionPath = solutionPathMap.get(id);
  let starterCode = "";
  if (solutionPath) {
    const fileContent = await readFile(solutionPath, "utf8");
    const isBst = solutionPath.includes("binary-search-tree");
    starterCode = extractStarterCode(fileContent, isBst);
  }

  return {
    id: problem.id,
    title: problem.title,
    description: problem.description,
    difficulty: problem.difficulty,
    tags: problem.tags,
    visibleTestCases: problem.testCases.slice(0, 2).map((tc) => ({
      input: serializeForWire(tc.input),
      expected: serializeForWire(tc.expected),
    })),
    starterCode,
  };
}
