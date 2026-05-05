import type { SolutionVariant } from "../../types/problem.ts";

type Input = { heights: number[] };
type Output = number;

const bruteForce = (input: Input): Output => {
  const h = input.heights;
  let best = 0;
  for (let i = 0; i < h.length; i++) {
    for (let j = i + 1; j < h.length; j++) {
      best = Math.max(best, Math.min(h[i]!, h[j]!) * (j - i));
    }
  }
  return best;
};

const twoPointers = (input: Input): Output => {
  const h = input.heights;
  let left = 0;
  let right = h.length - 1;
  let best = 0;
  while (left < right) {
    const area = Math.min(h[left]!, h[right]!) * (right - left);
    if (area > best) best = area;
    if (h[left]! < h[right]!) left++;
    else right--;
  }
  return best;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "brute-force",
    title: "All Pairs",
    description: "Try every pair of lines.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)",
    implementation: bruteForce,
  },
  {
    id: "optimized",
    title: "Two Pointers (Greedy)",
    description: "Start widest. Move the shorter side inward — only it can improve the bound.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    implementation: twoPointers,
  },
];
