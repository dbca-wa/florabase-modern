import { z } from "zod";
import { oneOf } from "@/shared/utils/validation.utils";
import { PENDING_TASKS } from "../types";

/** The task chosen for one pending registration. */
export const pendingTaskSchema = z.object({
	task: oneOf(
		PENDING_TASKS.map((t) => t.value),
		true
	),
});

export type PendingTaskValues = z.infer<typeof pendingTaskSchema>;
