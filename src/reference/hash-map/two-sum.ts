import type { SolutionVariant } from "../../types/problem.ts";

type Input = { nums: number[]; target: number };
type Output = number[];

const bruteForceSolution = (input: Input): Output => {
  const { nums, target } = input;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i]! + nums[j]! === target) return [i, j];
    }
  }
  return [];
};

const optimizedSolution = (input: Input): Output => {
  const { nums, target } = input;
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]!;
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(nums[i]!, i);
  }
  return [];
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "brute-force",
    title: "Brute Force",
    description: "Try every pair of indices.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)",
    implementation: bruteForceSolution,
  },
  {
    id: "optimized",
    title: "Hash Map (Single Pass)",
    description: "Walk once and remember each value's index. For nums[i], look up target - nums[i].",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    implementation: optimizedSolution,
  },
];
