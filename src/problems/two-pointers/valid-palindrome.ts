import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { s: string };
type Output = boolean;

export const problem: ProblemDefinition<Input, Output> = {
  id: "tp-001",
  title: "Valid Palindrome",
  description: `A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string s, return true if it is a palindrome, or false otherwise.

Example 1:
  Input: s = "A man, a plan, a canal: Panama"
  Output: true
  Explanation: "amanaplanacanalpanama" is a palindrome.

Example 2:
  Input: s = "race a car"
  Output: false
  Explanation: "raceacar" is not a palindrome.

Example 3:
  Input: s = " "
  Output: true
  Explanation: After removing non-alphanumeric characters, s is the empty string "" which reads the same forward and backward.

Constraints:
- 1 <= s.length <= 2 * 10^5
- s consists only of printable ASCII characters.`,
  difficulty: "easy",
  tags: ["two-pointers", "string"],
  hints: [
    "You can build a filtered, lowercased copy and compare it to its reverse — but that's O(n) extra space.",
    "Two pointers from each end let you skip non-alphanumeric chars on the fly.",
    "Stop the moment a mismatch appears.",
  ],
  testCases: [
    {
      input: { s: "A man, a plan, a canal: Panama" },
      expected: true,
      description: "Classic palindrome with punctuation",
    },
    {
      input: { s: "race a car" },
      expected: false,
      description: "Not a palindrome",
    },
    {
      input: { s: " " },
      expected: true,
      description: "Whitespace-only collapses to empty",
    },
    {
      input: { s: "" },
      expected: true,
      description: "Empty string is a palindrome",
    },
    {
      input: { s: "0P" },
      expected: false,
      description: "Case-sensitivity check — '0' != 'p'",
    },
    {
      input: { s: "ab_a" },
      expected: true,
      description: "Underscore is non-alphanumeric and skipped",
    },
  ],
};
