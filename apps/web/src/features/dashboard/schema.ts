import { z } from "zod";
export const languages = {
  "en-IN": "English (India)",
  "hi-IN": "Hindi",
  "te-IN": "Telugu",
};
export const brief = z.object({
  topic: z
    .string()
    .trim()
    .min(1, "Enter an idea or choose a suggestion.")
    .max(2000),
  locale: z.enum(["en-IN", "hi-IN", "te-IN"]),
  mode: z.enum(["GUIDED", "AUTOMATIC"]),
  targetSeconds: z.number().int().min(60).max(90),
});
export type Brief = z.infer<typeof brief>;
export const project = brief.extend({
  id: z.string().regex(/^[a-f0-9]{24}$/),
  title: z.string().min(1).max(180),
  updatedAt: z.iso.datetime(),
  stage: z.enum(["BRIEF", "SCRIPT", "BOARD", "EDIT", "REVIEW"]),
  state: z.literal("ACTIVE"),
  draftSeq: z.number(),
  headVersion: z.number(),
  sceneCount: z.number(),
  templateId: z.string(),
  platforms: z.array(z.enum(["REELS", "SHORTS"])),
});
export type Project = z.infer<typeof project>;
export const dashboard = z.object({
  activeProjects: z.number(),
  exports: z.number(),
  queuedJobs: z.number(),
  workerOnline: z.boolean(),
});
export const projects = z.object({
  items: z.array(project),
  hasMore: z.boolean(),
});
export function envelope<T extends z.ZodType>(data: T) {
  return z.object({
    success: z.literal(true),
    message: z.string(),
    data,
    meta: z.object({ timestamp: z.iso.datetime(), requestId: z.string() }),
  });
}
