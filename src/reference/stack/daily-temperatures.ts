import type { SolutionVariant } from "../../types/problem.ts";

type Input = { temperatures: number[] };
type Output = number[];

const bruteForce = (input: Input): Output => {
  const t = input.temperatures;
  const result = new Array<number>(t.length).fill(0);
  for (let i = 0; i < t.length; i++) {
    for (let j = i + 1; j < t.length; j++) {
      if (t[j]! > t[i]!) {
        result[i] = j - i;
        break;
      }
    }
  }
  return result;
};

const monotonicStack = (input: Input): Output => {
  const t = input.temperatures;
  const result = new Array<number>(t.length).fill(0);
  const stack: number[] = []; // indices, in strictly decreasing temp order
  for (let i = 0; i < t.length; i++) {
    while (stack.length > 0 && t[i]! > t[stack[stack.length - 1]!]!) {
      const j = stack.pop()!;
      result[j] = i - j;
    }
    stack.push(i);
  }
  return result;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "brute-force",
    title: "Brute Force",
    description: "For each day, scan forward until a warmer day is found.",
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1) extra",
    implementation: bruteForce,
  },
  {
    id: "optimized",
    title: "Monotonic Stack",
    description:
      "Maintain a stack of indices with strictly decreasing temps. Each day pops everyone it surpasses.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    implementation: monotonicStack,
  },
];
