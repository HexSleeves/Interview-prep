import {
  validPalindrome,
  threeSum,
  containerWithMostWater,
} from "../problems/two-pointers/index.ts";
import { solution as validPalindromeSolution } from "../solutions/two-pointers/valid-palindrome.ts";
import { referenceSolutions as validPalindromeReferences } from "../reference/two-pointers/valid-palindrome.ts";
import { solution as threeSumSolution } from "../solutions/two-pointers/three-sum.ts";
import { referenceSolutions as threeSumReferences } from "../reference/two-pointers/three-sum.ts";
import { solution as containerSolution } from "../solutions/two-pointers/container-with-most-water.ts";
import { referenceSolutions as containerReferences } from "../reference/two-pointers/container-with-most-water.ts";
import { composeProblem } from "./compose.ts";

export const twoPointersProblems = [
  composeProblem(validPalindrome, validPalindromeSolution, validPalindromeReferences),
  composeProblem(threeSum, threeSumSolution, threeSumReferences),
  composeProblem(containerWithMostWater, containerSolution, containerReferences),
];
