import type { SolutionVariant } from "../../types/problem.ts";

type Input = { strs: string[] };
type Output = string[][];

const sortKey = (input: Input): Output => {
  const groups = new Map<string, string[]>();
  for (const s of input.strs) {
    const key = [...s].sort().join("");
    const list = groups.get(key) ?? [];
    list.push(s);
    groups.set(key, list);
  }
  return [...groups.values()];
};

const countKey = (input: Input): Output => {
  const groups = new Map<string, string[]>();
  for (const s of input.strs) {
    const counts = new Array<number>(26).fill(0);
    for (const ch of s) counts[ch.charCodeAt(0) - 97]++;
    const key = counts.join(",");
    const list = groups.get(key) ?? [];
    list.push(s);
    groups.set(key, list);
  }
  return [...groups.values()];
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "sort-key",
    title: "Sorted-String Key",
    description: "Use the sorted letters of each word as the group key.",
    timeComplexity: "O(n * k log k)",
    spaceComplexity: "O(n * k)",
    implementation: sortKey,
  },
  {
    id: "optimized",
    title: "Letter-Count Key",
    description: "Use a 26-slot count tuple as the key — avoids per-word sorting.",
    timeComplexity: "O(n * k)",
    spaceComplexity: "O(n * k)",
    implementation: countKey,
  },
];
