"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { project, type Project, type Brief } from "@/features/dashboard/schema";
export function makeDraft(input: Brief, id: string): Project {
  return {
    ...input,
    id,
    title: input.topic.slice(0, 180),
    updatedAt: new Date().toISOString(),
    stage: "BRIEF",
    state: "ACTIVE",
    sceneCount: 0,
    headVersion: 0,
    draftSeq: 1,
    templateId: "000000000000000000000004",
    platforms: ["REELS", "SHORTS"],
  };
}
type State = {
  drafts: Project[];
  save: (item: Project) => void;
  remove: (id: string) => void;
};
export const useDrafts = create<State>()(
  persist(
    (set) => ({
      drafts: [],
      save: (item) =>
        set((state) => ({
          drafts: [item, ...state.drafts.filter((d) => d.id !== item.id)],
        })),
      remove: (id) =>
        set((state) => ({ drafts: state.drafts.filter((d) => d.id !== id) })),
    }),
    {
      name: "storyreel-drafts-v1",
      skipHydration: true,
      merge: (saved, state) => {
        const parsed = project
          .array()
          .safeParse((saved as Partial<State>)?.drafts);
        return { ...state, drafts: parsed.success ? parsed.data : [] };
      },
    },
  ),
);
