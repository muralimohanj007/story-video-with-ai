import { it, expect } from "vitest";
import {
  brief,
  projects,
  dashboard,
  envelope,
} from "../../src/features/dashboard/schema";
import { samples, summary, mockResponse } from "../../src/mocks/studio";
it("matches the dashboard and project response envelopes", async () => {
  for (const [schema, value] of [
    [dashboard, summary],
    [projects, { items: samples(), hasMore: false }],
  ] as const) {
    const payload = await mockResponse(value).json();
    expect(envelope(schema).parse(payload).data).toEqual(value);
  }
});
it("requires meaningful text and supported duration, locale and mode", () => {
  const valid = samples()[0];
  for (const invalid of [
    { topic: "   " },
    { topic: "x".repeat(2001) },
    { targetSeconds: 59 },
    { targetSeconds: 91 },
    { mode: "PAID" },
    { locale: "fr" },
  ]) {
    expect(brief.safeParse({ ...valid, ...invalid }).success).toBe(false);
  }
  expect(brief.parse({ ...valid, topic: "  Physics " }).topic).toBe("Physics");
});
it("rejects error responses and incomplete items", () => {
  expect(envelope(dashboard).safeParse({ success: false }).success).toBe(false);
  expect(
    projects.safeParse({ items: [{ title: "test" }], hasMore: false }).success,
  ).toBe(false);
});
