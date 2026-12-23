import { Zap, Globe2, Rocket, ArrowUpRight } from "lucide-react";
const ideas = [
  ["How UPI works in seconds", "FinTech", 60, Zap],
  ["Why Bengaluru stays cool", "Geography", 60, Globe2],
  ["How ISRO launches satellites", "Space", 75, Rocket],
  ["What makes monsoons move?", "Geography", 75, Globe2],
  ["Where lightning comes from", "Science", 60, Zap],
  ["How a rocket returns to Earth", "Space", 90, Rocket],
] as const;
export function Ideas({
  pick,
  all = false,
}: {
  pick: (topic: string, seconds: number) => void;
  all?: boolean;
}) {
  return (
    <div className="tiles">
      {ideas.slice(0, all ? 6 : 3).map(([title, category, time, Icon]) => (
        <button
          type="button"
          key={title}
          className="idea"
          onClick={() => pick(title, time)}
        >
          <Icon className="shrink-0 text-primary" size={21} />
          <span className="flex-1">
            <strong className="text-sm">{title}</strong>
            <span className="meta block">
              {category} · {time} sec
            </span>
          </span>
          <ArrowUpRight size={16} className="text-muted-foreground shrink-0" />
        </button>
      ))}
    </div>
  );
}
