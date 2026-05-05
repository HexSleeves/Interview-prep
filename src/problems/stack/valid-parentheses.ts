import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { s: string };
type Output = boolean;

export const problem: ProblemDefinition<Input, Output> = {
  id: "stack-001",
  title: "Valid Parentheses",
  description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

Example 1:
  Input: s = "()"
  Output: true

Example 2:
  Input: s = "()[]{}"
  Output: true

Example 3:
  Input: s = "(]"
  Output: false

Example 4:
  Input: s = "([])"
  Output: true

Constraints:
- 1 <= s.length <= 10^4
- s consists of parentheses only '()[]{}'.`,
  difficulty: "easy",
  tags: ["stack", "string"],
  hints: [
    "What's the most recent unmatched open bracket? You always close THAT one first.",
    "A stack tracks the chronologically-most-recent open bracket.",
    "On a closer, peek the stack and verify the types match.",
    "At the end, the stack must be empty for the string to be valid.",
  ],
  testCases: [
    {
      input: { s: "()" },
      expected: true,
      description: "Simple pair",
    },
    {
      input: { s: "()[]{}" },
      expected: true,
      description: "Sequential pairs",
    },
    {
      input: { s: "(]" },
      expected: false,
      description: "Mismatched types",
    },
    {
      input: { s: "([])" },
      expected: true,
      description: "Nested",
    },
    {
      input: { s: "((" },
      expected: false,
      description: "Unclosed opens",
    },
    {
      input: { s: "]" },
      expected: false,
      description: "Closer with no opener",
    },
    {
      input: { s: "" },
      expected: true,
      description: "Empty string is trivially valid",
    },
    {
      input: { s: "([)]" },
      expected: false,
      description: "Interleaved (not nested)",
    },
  ],
};
