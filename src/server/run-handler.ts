import { unlink, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import type { ProblemResult } from "../types/problem.ts";
import { buildHarness } from "./harness.ts";

const SERVER_ROOT = process.cwd();

export type RunResult = { ok: true; result: ProblemResult } | { ok: false; error: string };

interface SpawnResult {
  stdout: string;
  stderr: string;
}

function spawnBun(harnessPath: string): Promise<SpawnResult> {
  return new Promise((resolve, reject) => {
    const proc = spawn("bun", ["run", harnessPath], { stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    proc.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString();
    });
    proc.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString();
    });
    proc.on("error", reject);
    proc.on("close", () => resolve({ stdout, stderr }));
  });
}

export async function runUserCode(problemId: string, userCode: string): Promise<RunResult> {
  const ts = Date.now();
  const harnessPath = `/tmp/solution-${problemId}-${ts}.ts`;

  const harness = buildHarness({ serverRoot: SERVER_ROOT, problemId, userCode });
  await writeFile(harnessPath, harness);

  try {
    const { stdout, stderr } = await spawnBun(harnessPath);
    try {
      const result = JSON.parse(stdout) as ProblemResult;
      return { ok: true, result };
    } catch {
      return { ok: false, error: stderr || "Unknown error: empty stdout" };
    }
  } finally {
    try {
      await unlink(harnessPath);
    } catch {
      // ignore cleanup errors
    }
  }
}
