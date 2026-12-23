# StoryReel AI · Phase 1

Run from the repository root with Node 24 and pnpm 11.25.0. On this Windows laptop, double-click `Start-Studio.cmd` to select the available Node 24 runtime for this process. The system default Node 14 stays unchanged.

```sh
pnpm --filter @storyreel/web install --frozen-lockfile
pnpm dev
```

Open [Studio home](http://localhost:3000) or [/home](http://localhost:3000/home). Stop the server with Ctrl+C.

## Try the homepage

- Pick an idea or enter your own question. Choose 60, 75 or 90 seconds, a language and Guided or Automatic mode. Create video saves the brief locally.
- Open a saved draft to edit or remove it. Selecting a demo project lets you start a new draft from its topic.
- Search by title, topic or language with Ctrl+K. Use the sun or moon to change themes.
- Drafts and theme preferences live in browser storage for the current origin. Use the same hostname each time. Avoid sensitive scripts on a shared computer.

## Boundaries

`src/app` owns routing and GET handlers. `features/dashboard` owns the studio view and validation. `components/ui` holds local shadcn-style primitives with Radix and Tailwind. `stores` manages drafts with Zustand. The Query provider caches server state separately.

`/api/v1/dashboard` and `/api/v1/projects` return sample data shaped from [OpenAPI](../../specifications/openapi.yaml). These read-only fixtures are public and do not need authentication. The worker indicator, artwork, progress, relative dates and statuses are examples. Copy .env.example to .env.local to configure a trusted API base URL when the backend and authentication are ready. Never put secrets in NEXT_PUBLIC variables.

The media library, templates and exports show explanatory panels. Authentication, generation, the editor, real uploads and posting are future phases. The existing root video generator still uses its original scripts. Use the filtered installation above to avoid changing its npm dependency tree. The workspace reserves apps/* and packages/* for later services and shared code.

## Verify

```sh
pnpm --filter @storyreel/web typecheck
pnpm --filter @storyreel/web lint
pnpm --filter @storyreel/web test
pnpm --filter @storyreel/web e2e
pnpm build
```

End-to-end tests use installed Chrome with isolated desktop and mobile contexts. They start a temporary server if necessary. Stop the development server before running a production build. The generated illustration sheet in public/images is local to this project.
