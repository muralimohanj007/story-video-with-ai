import { z } from "zod";
import { dashboard, projects, envelope } from "@/features/dashboard/schema";
const base = (process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1").replace(
  /\/$/,
  "",
);
async function read<T extends z.ZodType>(
  path: string,
  schema: T,
  signal: AbortSignal,
) {
  const response = await fetch(base + path, {
    credentials: "include",
    signal,
    cache: "no-store",
  });
  if (!response.ok)
    throw new Error("Studio request failed: " + response.status);
  return schema.parse(await response.json());
}
export async function getStudio({ signal }: { signal: AbortSignal }) {
  const [status, list] = await Promise.all([
    read("/dashboard", envelope(dashboard), signal),
    read("/projects", envelope(projects), signal),
  ]);
  return { status: status.data, items: list.data.items };
}
