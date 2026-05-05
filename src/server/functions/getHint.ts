import { createServerFn } from "@tanstack/react-start";
import { getHint as getHintImpl } from "../hint-handler.ts";
import type { HintRequest } from "../hint-handler.ts";

export const getHint = createServerFn({ method: "POST" })
  .inputValidator((input: unknown): HintRequest => input as HintRequest)
  .handler(({ data }) => getHintImpl(data));
