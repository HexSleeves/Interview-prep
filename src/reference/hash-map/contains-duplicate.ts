import type { SolutionVariant } from "../../types/problem.ts";

type Input = { nums: number[] };
type Output = boolean;

const sortSolution = (input: Input): Output => {
  const sorted = [...input.nums].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true;
  }
  return false;
};

const setSolution = (input: Input): Output => {
  const seen = new Set<number>();
  for (const n of input.nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "sort",
    title: "Sort + Scan",
    description: "Sort and check adjacent pairs.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1) extra (in-place sort)",
    implementation: sortSolution,
  },
  {
    id: "optimized",
    title: "Hash Set",
    description: "Add to a set; if it's already there you're done.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    implementation: setSolution,
  },
];
