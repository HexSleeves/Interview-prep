import type { SolutionVariant } from "../../types/problem.ts";

type Input = { s: string };
type Output = boolean;

const stackSolution = (input: Input): Output => {
  const close: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  for (const ch of input.s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      if (stack.pop() !== close[ch]) return false;
    }
  }
  return stack.length === 0;
};

export const referenceSolutions: SolutionVariant<Input, Output>[] = [
  {
    id: "optimized",
    title: "Stack",
    description:
      "Push every opener; on a closer, pop and verify the types match. Stack must end empty.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    implementation: stackSolution,
  },
];
