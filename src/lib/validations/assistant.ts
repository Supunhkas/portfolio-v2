import { z } from "zod";

export const assistantMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(2000),
});

export const assistantRequestSchema = z.object({
  messages: z.array(assistantMessageSchema).min(1).max(20),
});

export type AssistantMessage = z.infer<typeof assistantMessageSchema>;
