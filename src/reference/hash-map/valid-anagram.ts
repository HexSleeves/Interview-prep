import type { SolutionVariant } from "../../types/problem.ts";

type Input = { s: string; t: string };
type Output = boolean;

const sortSolution = (input: Input): Output => {
  if (input.s.length !== input.t.length) return false;
  return [...input.s].sort().join("") === [...input.t].sort().join("");
};

const countSolution = (input: Input): Output => {
  if (input.s.length !== input.t.length) return false;
  const counts = new Map<string, number>();
  for (const ch of input.s) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of input.t) {
    const remaining = (counts.get(ch) ?? 0) - 1;
    if (remaining < 0) return false;
    counts.set(ch, remaining);
  }
  return true;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "sort",
    title: "Sort + Compare",
    description: "Sort both and compare.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    implementation: sortSolution,
  },
  {
    id: "optimized",
    title: "Frequency Map",
    description: "Increment for s, decrement for t. Bail if any count goes negative.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(k) where k is alphabet size",
    implementation: countSolution,
  },
];
