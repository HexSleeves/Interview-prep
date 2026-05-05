import { createServerFn } from "@tanstack/react-start";
import { runUserCode } from "../run-handler.ts";

interface RunInput {
  problemId: string;
  userCode: string;
}

export const runCode = createServerFn({ method: "POST" })
  .inputValidator((input: unknown): RunInput => {
    const obj = input as Partial<RunInput>;
    if (typeof obj?.problemId !== "string" || typeof obj?.userCode !== "string") {
      throw new Error("runCode requires { problemId: string, userCode: string }");
    }
    return { problemId: obj.problemId, userCode: obj.userCode };
  })
  .handler(({ data }) => runUserCode(data.problemId, data.userCode));
