"use client";
import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from "next-themes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Sun,
  Moon,
  Search,
  ArrowRight,
  ChevronDown,
  Lightbulb,
  Menu,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import {
  Brand,
  Navigation,
  links,
  type Section,
} from "@/components/layout/navigation";
import { getStudio } from "@/services/studio";
import { makeDraft, useDrafts } from "@/stores/drafts";
import { brief, languages, type Brief, type Project } from "./schema";
import { ProjectCard, presentation } from "./project-card";
import { Ideas } from "./ideas";

const defaults: Brief = {
  topic: "",
  locale: "en-IN",
  targetSeconds: 60,
  mode: "GUIDED",
};
const notes: Partial<Record<Section, string>> = {
  "Media library":
    "Uploaded clips, graphics and voice recordings will appear here when storage is connected.",
  Templates:
    "Documentary and Illustrated Explainer templates are planned for the project editor.",
  Exports:
    "Your finished videos and downloads will appear here when the render worker is connected.",
};
type Panel =
  | Section
  | "Menu"
  | "Search projects"
  | "Project"
  | "Draft saved"
  | "Confirm removal";
export default function Home() {
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["studio"],
    queryFn: getStudio,
  });
  const { drafts, save, remove } = useDrafts();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selected, select] = useState<Project>();
  const [filter, setFilter] = useState("");
  const [editing, edit] = useState<string>();
  const [storageError, setStorageError] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const search = useRef<HTMLInputElement>(null);
  const {
    register,
    reset,
    setValue,
    setFocus,
    handleSubmit,
    formState: { errors },
  } = useForm<Brief>({ resolver: zodResolver(brief), defaultValues: defaults });
  useEffect(() => {
    void useDrafts.persist?.rehydrate();
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (search.current?.offsetWidth) search.current.focus();
        else setPanel("Search projects");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const query = filter.trim().toLowerCase();
  const projects = [...drafts, ...(data?.items ?? [])].filter((p) =>
    (p.title + " " + p.topic + " " + languages[p.locale])
      .toLowerCase()
      .includes(query),
  );
  const local = selected && drafts.some((d) => d.id === selected.id);
  function open(section: Section) {
    setFilter("");
    setPanel(section === "Home" ? null : section);
    if (section === "Home") window.scrollTo(0, 0);
  }
  function focusComposer() {
    setFilter("");
    setPanel(null);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      setFocus("topic");
    });
  }
  function pick(topic: string, time: number) {
    edit(undefined);
    setValue("topic", topic, { shouldValidate: true });
    setValue("targetSeconds", time);
    focusComposer();
  }
  function submit(value: Brief) {
    const item = makeDraft(
      value,
      editing ?? crypto.randomUUID().replaceAll("-", "").slice(0, 24),
    );
    try {
      save(item);
      setStorageError(!useDrafts.persist);
    } catch {
      setStorageError(true);
    }
    select(item);
    setPanel("Draft saved");
    reset(defaults);
    edit(undefined);
    setFilter("");
  }
  function resume(item: Project) {
    reset({
      topic: item.topic,
      locale: item.locale,
      mode: item.mode,
      targetSeconds: item.targetSeconds,
    });
    edit(local ? item.id : undefined);
    focusComposer();
  }
  const toggle = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
  const searchProps = {
    value: filter,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setFilter(e.target.value),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Escape") setFilter("");
    },
    placeholder: "Search projects…",
    "aria-label": "Search projects",
  };
  return (
    <>
      <Navigation
        active={
          panel === "Discover ideas" || panel === "Projects" ? panel : "Home"
        }
        open={open}
        online={data?.status.workerOnline}
      />
      <div className="workspace">
        <header>
          <div className="desktop-title">Studio home</div>
          <div className="mobile-brand">
            <Brand />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="search">
              <Search size={16} />
              <input type="search" ref={search} {...searchProps} />
            </label>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-search"
              aria-label="Search projects"
              onClick={() => setPanel("Search projects")}
            >
              <Search size={19} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              aria-label="Toggle theme"
              onClick={toggle}
            >
              <Sun className="hidden dark:block" size={18} />
              <Moon className="dark:hidden" size={18} />
            </Button>
            <button
              className="avatar"
              aria-label="Profile and settings"
              onClick={() => open("Settings")}
            >
              M
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label="Menu"
              onClick={() => setPanel("Menu")}
            >
              <Menu size={20} />
            </Button>
          </div>
        </header>
        <main>
          {!query && (
            <section className="hero">
              <div className="art art0 skyline" />
              <div className="hero-content">
                <h1>
                  {editing ? "Edit your draft" : "What will you teach today?"}
                </h1>
                <form onSubmit={handleSubmit(submit)}>
                  <textarea
                    aria-label="Video idea or script"
                    placeholder="Describe your video idea or paste a script…"
                    maxLength={2000}
                    {...register("topic")}
                    aria-invalid={!!errors.topic}
                  />
                  {errors.topic && (
                    <p role="alert" className="px-2 pb-2 text-sm text-red-500">
                      {errors.topic.message}
                    </p>
                  )}
                  <div className="toolbar">
                    <label>
                      <select
                        aria-label="Duration"
                        {...register("targetSeconds", { valueAsNumber: true })}
                      >
                        {[60, 75, 90].map((t) => (
                          <option key={t} value={t}>
                            {t} sec
                          </option>
                        ))}
                      </select>
                      <ChevronDown />
                    </label>
                    <label>
                      <select aria-label="Language" {...register("locale")}>
                        {Object.entries(languages).map(([key, name]) => (
                          <option value={key} key={key}>
                            {name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown />
                    </label>
                    <label>
                      <select aria-label="Creation mode" {...register("mode")}>
                        <option value="GUIDED">Guided</option>
                        <option value="AUTOMATIC">Automatic</option>
                      </select>
                      <ChevronDown />
                    </label>
                    <Button type="submit">
                      {editing ? "Save draft" : "Create video"}
                      <ArrowRight size={16} />
                    </Button>
                  </div>
                </form>
                {editing ? (
                  <button
                    className="discover"
                    onClick={() => {
                      edit(undefined);
                      reset(defaults);
                    }}
                  >
                    <X size={15} />
                    Cancel editing
                  </button>
                ) : (
                  <button
                    className="discover"
                    onClick={() => open("Discover ideas")}
                  >
                    <Lightbulb size={16} />
                    Discover ideas
                  </button>
                )}
              </div>
            </section>
          )}
          <section>
            <div className="heading">
              <h2>{query ? "Search results" : "Recent projects"}</h2>
              <button
                onClick={() => (query ? setFilter("") : open("Projects"))}
              >
                {query ? "Clear search" : "View all"}
                <ArrowRight size={15} />
              </button>
            </div>
            {isError && (
              <p role="alert">
                Couldn’t load studio data.{" "}
                <Button variant="secondary" onClick={() => refetch()}>
                  Retry
                </Button>
              </p>
            )}
            <div className="tiles">
              {projects.slice(0, query ? undefined : 3).map((item) => (
                <ProjectCard
                  key={item.id}
                  item={item}
                  open={() => {
                    select(item);
                    setPanel("Project");
                  }}
                />
              ))}
              {isLoading &&
                [0, 1, 2].map((k) => (
                  <div
                    key={k}
                    className="aspect-video rounded-xl bg-muted animate-pulse"
                    aria-label="Loading project"
                  />
                ))}
            </div>
            {!isError && !isLoading && !projects.length && (
              <p className="meta">
                {query
                  ? "No projects match this search."
                  : "Your saved drafts will appear here."}
              </p>
            )}
          </section>
          {!query && (
            <section>
              <div className="heading">
                <h2>Ideas for your next reel</h2>
              </div>
              <Ideas pick={pick} />
            </section>
          )}
        </main>
      </div>
      {panel && (
        <Modal
          title={panel === "Project" ? (selected?.title ?? panel) : panel}
          close={() => {
            if (panel === "Projects" || panel === "Search projects") setFilter("");
            setPanel(null);
          }}
        >
          {panel === "Menu" &&
            links.map(([name, Icon]) => (
              <Button
                key={name}
                className="w-full justify-start"
                variant="ghost"
                onClick={() => open(name)}
              >
                <Icon size={18} />
                {name}
              </Button>
            ))}
          {panel === "Settings" && (
            <>
              <p className="mb-4 text-sm">Personal workspace · Demo data</p>
              <Button variant="secondary" onClick={toggle}>
                Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
              </Button>
            </>
          )}
          {(panel === "Projects" || panel === "Search projects") && (
            <>
              <input
                className="rounded-lg p-3 border w-full mb-3"
                type="search"
                {...searchProps}
              />
              {projects.map((p) => (
                <button
                  key={p.id}
                  className="block w-full p-3 text-left hover:bg-muted rounded-lg"
                  onClick={() => {
                    select(p);
                    setPanel("Project");
                  }}
                >
                  <span className="block truncate font-bold">{p.title}</span>
                  <span className="meta">
                    {languages[p.locale]} · {p.targetSeconds} sec ·{" "}
                    {presentation(p).badge}
                  </span>
                </button>
              ))}
              {!projects.length && <p>No matching projects</p>}
            </>
          )}
          {panel === "Discover ideas" && <Ideas pick={pick} all />}
          {notes[panel as Section] && <p>{notes[panel as Section]}</p>}
          {(panel === "Draft saved" || panel === "Project") && selected && (
            <div className="grid gap-4">
              {panel === "Draft saved" ? (
                <p className="flex gap-2 items-center text-sm">
                  <Check className="shrink-0 text-primary" />
                  {storageError
                    ? "Kept in memory only. Browser storage is unavailable."
                    : "Saved in this browser. AI generation is not connected yet."}
                </p>
              ) : (
                <div
                  className={
                    "art art" +
                    presentation(selected).art +
                    " aspect-video rounded-xl"
                  }
                />
              )}
              <p className="max-h-40 overflow-auto break-words whitespace-pre-line">
                {selected.topic}
              </p>
              <p className="meta">
                {languages[selected.locale]} · {selected.targetSeconds} sec ·{" "}
                {selected.mode === "GUIDED" ? "Guided" : "Automatic"}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => resume(selected)}>
                  {local ? "Edit draft" : "Use as starting point"}
                </Button>
                {local && (
                  <Button
                    variant="ghost"
                    onClick={() => setPanel("Confirm removal")}
                  >
                    Remove draft
                  </Button>
                )}
              </div>
            </div>
          )}
          {panel === "Confirm removal" && selected && (
            <>
              <p className="mb-5 break-words">
                Remove “{selected.title}” from this browser?
              </p>
              <Button variant="secondary" onClick={() => setPanel("Project")}>
                Cancel
              </Button>{" "}
              <Button
                onClick={() => {
                  if (editing === selected.id) {
                    edit(undefined);
                    reset(defaults);
                  }
                  remove(selected.id);
                  setPanel(null);
                }}
              >
                Remove
              </Button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
