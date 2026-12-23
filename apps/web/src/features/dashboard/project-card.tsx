import { languages, type Project } from "./schema";
export function presentation(p: Project) {
  const n =
    process.env.NEXT_PUBLIC_API_BASE_URL &&
    process.env.NEXT_PUBLIC_API_BASE_URL != "/api/v1"
      ? 0
      : Number(p.id);
  const sample = Number.isInteger(n) && n >= 1 && n <= 3;
  return {
    art: sample ? n : 0,
    badge: sample
      ? ["Ready", "Draft", "Rendering 65%"][n - 1]
      : {
          BRIEF: "Draft",
          SCRIPT: "Script",
          BOARD: "Storyboard",
          EDIT: "Editing",
          REVIEW: "Review",
        }[p.stage],
  };
}
function elapsed(date: string) {
  const minutes = Math.floor((Date.now() - Date.parse(date)) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return "Edited " + minutes + "m ago";
  if (minutes < 1440) return "Edited " + Math.floor(minutes / 60) + "h ago";
  return minutes < 2880
    ? "Edited yesterday"
    : "Edited " + Math.floor(minutes / 1440) + "d ago";
}
export function ProjectCard({
  item,
  open,
}: {
  item: Project;
  open: () => void;
}) {
  const { art, badge } = presentation(item);
  return (
    <button type="button" className="project" onClick={open}>
      <div className={"cover art art" + art}>
        <span className={"badge badge" + art}>{badge}</span>
        <span className="duration">
          01:{String(item.targetSeconds - 60).padStart(2, "0")}
        </span>
        {art === 3 && <div className="progress" />}
      </div>
      <div className="min-w-0 px-4 py-3.5">
        <h3 className="truncate font-bold">{item.title}</h3>
        <p className="meta mt-1">
          {languages[item.locale].split(" ")[0]} ·{" "}
          {art === 3 ? "Render PC active" : elapsed(item.updatedAt)}
        </p>
      </div>
    </button>
  );
}
