import { mergeIntervals } from "../problems/intervals/index.ts";
import { solution as mergeIntervalsSolution } from "../solutions/intervals/merge-intervals.ts";
import { referenceSolutions as mergeIntervalsReferences } from "../reference/intervals/merge-intervals.ts";
import { composeProblem } from "./compose.ts";

export const intervalsProblems = [
  composeProblem(mergeIntervals, mergeIntervalsSolution, mergeIntervalsReferences),
];
