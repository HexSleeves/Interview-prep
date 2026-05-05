import type { ProblemDefinition } from "../../types/problem.ts";

type Input = { s: string; t: string };
type Output = boolean;

export const problem: ProblemDefinition<Input, Output> = {
  id: "hash-003",
  title: "Valid Anagram",
  description: `Given two strings s and t, return true if t is an anagram of s, and false otherwise.

An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

Example 1:
  Input: s = "anagram", t = "nagaram"
  Output: true

Example 2:
  Input: s = "rat", t = "car"
  Output: false

Constraints:
- 1 <= s.length, t.length <= 5 * 10^4
- s and t consist of lowercase English letters.

Follow-up: What if the inputs contain Unicode characters? How would you adapt your solution?`,
  difficulty: "easy",
  tags: ["hash-map", "string", "sorting"],
  hints: [
    "If lengths differ, they can't be anagrams.",
    "Two strings are anagrams iff their character frequencies match.",
    "A 26-slot array works for lowercase English; a Map works for any alphabet.",
  ],
  testCases: [
    {
      input: { s: "anagram", t: "nagaram" },
      expected: true,
      description: "Classic anagram",
    },
    {
      input: { s: "rat", t: "car" },
      expected: false,
      description: "Different letters",
    },
    {
      input: { s: "a", t: "ab" },
      expected: false,
      description: "Different lengths",
    },
    {
      input: { s: "", t: "" },
      expected: true,
      description: "Both empty",
    },
    {
      input: { s: "aacc", t: "ccac" },
      expected: false,
      description: "Same chars, different counts",
    },
    {
      input: { s: "listen", t: "silent" },
      expected: true,
      description: "Real-word anagram",
    },
  ],
};
