import type { Project } from "../features/dashboard/schema";
export const summary = {
  activeProjects: 3,
  exports: 1,
  queuedJobs: 0,
  workerOnline: true,
};
export function samples(now = Date.now()): Project[] {
  return [
    "Why do steel ships float?",
    "How do planes fly?",
    "Inside a black hole",
  ].map((title, i) => ({
    title,
    topic: title,
    id: String(i + 1).padStart(24, "0"),
    locale: (["en-IN", "hi-IN", "te-IN"] as const)[i],
    targetSeconds: 60 + 15 * i,
    mode: "GUIDED",
    state: "ACTIVE",
    stage: i === 1 ? "BRIEF" : "REVIEW",
    draftSeq: 1,
    headVersion: 1,
    sceneCount: i === 1 ? 0 : 6,
    templateId: "000000000000000000000004",
    platforms: ["REELS", "SHORTS"],
    updatedAt: new Date(now - [2, 24, 48][i] * 3600000).toISOString(),
  }));
}
export function mockResponse(data: unknown) {
  return Response.json(
    {
      success: true,
      message: "Success",
      data,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: "req_" + crypto.randomUUID(),
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
