import {
  House,
  Compass,
  FolderClosed,
  Images,
  LayoutTemplate,
  Download,
  Settings,
  Video,
} from "lucide-react";
export const links = [
  ["Home", House],
  ["Discover ideas", Compass],
  ["Projects", FolderClosed],
  ["Media library", Images],
  ["Templates", LayoutTemplate],
  ["Exports", Download],
  ["Settings", Settings],
] as const;
export type Section = (typeof links)[number][0];
export function Brand() {
  return (
    <div className="flex items-center gap-2.5 font-extrabold tracking-tight text-lg">
      <Video className="text-primary" size={26} aria-hidden />
      StoryReel AI
    </div>
  );
}
export function Navigation({
  active,
  open,
  online,
}: {
  active: Section;
  open: (name: Section) => void;
  online?: boolean;
}) {
  return (
    <aside className="rail">
      <div className="rail-brand">
        <Brand />
      </div>
      <nav aria-label="Studio">
        {links.map(([name, Icon]) => (
          <button
            type="button"
            key={name}
            onClick={() => open(name)}
            aria-current={active === name ? "page" : undefined}
          >
            <Icon size={18} />
            <span>{name}</span>
          </button>
        ))}
      </nav>
      <div className="pc">
        <span className={online ? "online" : ""} />
        {online === undefined
          ? "Checking render PC"
          : online
            ? "Render PC online"
            : "Render PC offline"}
      </div>
    </aside>
  );
}
