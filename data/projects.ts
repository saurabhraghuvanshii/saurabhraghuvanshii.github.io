export type Project = {
  name: string;
  github: string;
  website?: string;
  summary: string;
  detail: string;
  tags: string[];
  // `still` replaces an animated `src` for visitors who prefer reduced motion.
  preview?: { src: string; still?: string; alt: string; width: number; height: number };
  // Spans the full grid row, with the preview beside the text.
  wide?: boolean;
};

export const featured: Project & { badge: string; website: string; preview: NonNullable<Project["preview"]> } = {
  badge: "New",
  preview: {
    src: "/relayx-preview.webp",
    alt: "The relayx website: Pass the task, not the whole repo",
    width: 1200,
    height: 900,
  },
  name: "relayx",
  github: "https://github.com/saurabhraghuvanshii/relayx",
  website: "https://saurabhraghuvanshii.github.io/relayx/",
  summary:
    "Passes a coding task from one AI agent to the next when the first runs out of quota, without the next one reading your project again.",
  detail:
    "One Go binary supervises Claude Code, Codex, Gemini CLI and Cursor. Agents record plans, decisions and checkpoints through MCP tools, so the next one starts from a short brief. Runs locally on your own subscriptions.",
  tags: ["Go", "MCP", "CLI", "AI agents"],
};

export const projects: Project[] = [
  {
    name: "LogEvals",
    github: "https://github.com/saurabhraghuvanshii/logevals",
    preview: {
      src: "/logevals-preview.webp",
      alt: "LogEvals savings report with cost, quality and a recommended model for each task",
      width: 1200,
      height: 971,
    },
    summary:
      "Turns production LLM logs into evals, then shows which tasks can move to a cheaper model and how much that saves.",
    detail:
      "Groups requests by task with local embeddings and k-means, replays sampled cases on candidate models, and scores them with hard checks and a judge model. A model is recommended only when it clears the quality bar.",
    tags: ["Next.js", "TypeScript", "SQLite", "Drizzle", "LLM evals"],
  },
  {
    name: "QueryBridge",
    github: "https://github.com/saurabhraghuvanshii/querybridge",
    preview: {
      src: "/querybridge-demo.webp",
      still: "/querybridge-still.webp",
      alt: "QueryBridge playground turning a question into an editable plan and a compiled query",
      width: 960,
      height: 540,
    },
    summary:
      "Lets an app answer plain-language questions about its own data without letting a language model write the query.",
    detail:
      "The model fills in a small typed plan. Ordinary code checks it against the schema and the user's access policies, then compiles it to a parameterized query for PostgreSQL or a MongoDB subset. Pre-release, with an HTTP API, TypeScript SDK and MCP server.",
    tags: ["Go", "TypeScript", "PostgreSQL", "MongoDB", "MCP"],
  },
  {
    name: "Drip",
    github: "https://github.com/saurabhraghuvanshii/drip",
    wide: true,
    preview: {
      src: "/drip-demo.webp",
      still: "/drip-still.webp",
      alt: "Drip restyling Wikipedia with a dark theme, new colours and a sticker",
      width: 705,
      height: 508,
    },
    summary:
      "A Chrome extension that restyles any website. Describe a change to an AI, use the visual designer, or write your own CSS.",
    detail:
      "Changes preview live and come back on every visit once you keep them. It works with any OpenAI-compatible API, has no server of its own, and checks all CSS before it touches a page.",
    tags: ["TypeScript", "React", "WXT", "Chrome extension"],
  },
  {
    name: "DBShift",
    github: "https://github.com/saurabhraghuvanshii/dbshift",
    summary:
      "A self-hosted database migration, gateway and reliability lab, starting with PostgreSQL.",
    detail:
      "In progress, at the design stage. The goal is to move a live database without losing acknowledged writes, with measured interruption and evidence for every step.",
    tags: ["In progress", "Go", "Next.js", "PostgreSQL"],
  },
  {
    name: "Carrel",
    github: "https://github.com/saurabhraghuvanshii/carrel",
    website: "https://saurabhraghuvanshii.github.io/carrel/",
    summary:
      "Practice data structures and algorithms in your browser, on your own computer. One small program, no account, nothing uploaded. It runs your Java or C++ with the compilers you already have and keeps your solutions as plain files.",
    detail:
      "183 problems in two sheets. Every submit runs your code against the examples, fixed edge cases and 50 fresh random cases. Ships in Paper and Ink themes, with optional AI hints that explain without writing the answer.",
    tags: ["Go", "Java", "C++", "Local server"],
  },
  {
    name: "PDF Talks",
    github: "https://github.com/saurabhraghuvanshii/pdf-talks",
    summary:
      "Upload a PDF and ask questions in plain language. Answers are grounded in the document and carry inline source citations.",
    detail:
      "A RAG pipeline with chunking, embeddings and pgvector similarity search handles documents over 100 pages. Google OAuth 2.0 and NextAuth.js keep each user's documents private.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Supabase"],
  },
  {
    name: "DrawNew",
    github: "https://github.com/saurabhraghuvanshii/DrawNew",
    summary:
      "A real-time collaborative whiteboard with freehand drawing, shapes, text, zoom, pan and multi-object transforms.",
    detail:
      "Rooms sync over WebSockets by broadcasting incremental state diffs instead of full canvas snapshots. The Express server handles reconnects so late joiners get the current state. Both services run in Docker.",
    tags: ["React", "Express", "WebSockets", "Docker"],
  },
];

export const earlier = [
  { label: "PDF-To-Anything", href: "https://github.com/saurabhraghuvanshii/Pdf-TO-Anything" },
  { label: "Galaxie, a 3D galaxy in Three.js", href: "https://github.com/saurabhraghuvanshii/Galaxie" },
];
