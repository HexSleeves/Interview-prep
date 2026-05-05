import { validParentheses, dailyTemperatures } from "../problems/stack/index.ts";
import { solution as validParenthesesSolution } from "../solutions/stack/valid-parentheses.ts";
import { referenceSolutions as validParenthesesReferences } from "../reference/stack/valid-parentheses.ts";
import { solution as dailyTemperaturesSolution } from "../solutions/stack/daily-temperatures.ts";
import { referenceSolutions as dailyTemperaturesReferences } from "../reference/stack/daily-temperatures.ts";
import { composeProblem } from "./compose.ts";

export const stackProblems = [
  composeProblem(validParentheses, validParenthesesSolution, validParenthesesReferences),
  composeProblem(dailyTemperatures, dailyTemperaturesSolution, dailyTemperaturesReferences),
];
