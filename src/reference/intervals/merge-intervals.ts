import type { SolutionVariant } from "../../types/problem.ts";

type Input = { intervals: number[][] };
type Output = number[][];

const sortAndMerge = (input: Input): Output => {
  if (input.intervals.length === 0) return [];
  const sorted = [...input.intervals].sort((a, b) => a[0]! - b[0]!);
  const result: number[][] = [sorted[0]!.slice()];
  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i]!;
    const last = result[result.length - 1]!;
    if (current[0]! <= last[1]!) {
      last[1] = Math.max(last[1]!, current[1]!);
    } else {
      result.push(current.slice());
    }
  }
  return result;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "optimized",
    title: "Sort + Sweep",
    description:
      "Sort by start. Walk in order; merge into the last accumulated interval whenever they overlap.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n) (for the output)",
    implementation: sortAndMerge,
  },
];
