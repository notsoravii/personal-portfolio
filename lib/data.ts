import type { logos } from "./logos";

export const user = {
  name: "Ravi Prakash",
  github: "notsoravii",
  email: "raviprakash15022@gmail.com",
  tagline: "I build tools for AI coding agents.",
};

export const sections = [
  { id: "projects", label: "Projects" },
  { id: "open-source", label: "Open source" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "blog", label: "Blog" },
  { id: "recognition", label: "Recognition" },
  { id: "stack", label: "Stack" },
];

const gh = (repo: string) => `https://github.com/${user.github}/${repo}`;

export const featured = [
  {
    name: "SuperDock",
    text: "A small island on the Windows 11 desktop with 109 offline tools, from screenshots to PDFs. Written in Rust.",
    href: "https://superdock.nidonic.online/",
    image: "/work/superdock.webp",
  },
  {
    name: "MemStack",
    text: "One memory that all your AI agents share, and one search across docs, code and the web. Coming soon.",
    href: "https://memstack-coming-soon.vercel.app/",
    image: "/work/memstack.webp",
  },
  {
    name: "High School Science Simulations",
    text: "331 physics, chemistry and maths practicals in the browser. You read the instruments yourself.",
    href: "https://notsoravii.github.io/high-school-science-simulations/",
    image: "/work/labs.webp",
  },
  {
    name: "Student Research Alliance",
    text: "A student-led non-profit that connects students with mentors, collaborators and projects.",
    href: "https://www.studentresearchalliance.in/",
    image: "/work/sra.webp",
  },
];

export const more = [
  { name: "AgentDock", text: "See and change how your coding agents are set up, from one terminal.", href: gh("Agent-Dock") },
  { name: "rstack", text: "54 engineering skills for AI coding agents.", href: gh("rstack") },
  { name: "REA-Video", text: "A Claude Code skill that measures a video and writes the prompt to rebuild it.", href: gh("REA-Video") },
  { name: "Hiring With AI", text: "Companies that allow AI in interviews, each with a source and a date.", href: gh("hiring-with-ai") },
  { name: "Claude Code Best Skills", text: "195 skills, credited to their authors.", href: gh("claude-code-best-skills") },
  { name: "Best UI/UX Design", text: "686 projects for designing interfaces.", href: gh("best-ui-ux-design") },
];

export const upstream = [
  { name: "Hermes Agent", by: "Nous Research", repo: "NousResearch/hermes-agent", landed: 3 },
  { name: "gstack", by: "Garry Tan", repo: "garrytan/gstack", landed: 3 },
  { name: "Stanza", by: "Stanford NLP", repo: "stanfordnlp/stanza", landed: 1 },
];

export const contributing = [
  { login: "NousResearch", logo: "/nousresearch.png" },
  { login: "firecrawl", logo: "/firecrawl.png" },
];

// The ones with a link are word for word from GitHub. The rest are messages, tidied for grammar only.
export const quotes = [
  {
    text: "Found by @notsoravii in #5885 and reported in #3454; rebuilt here from the description.",
    name: "Garry Tan",
    role: "CEO of Y Combinator, crediting my fix in gstack #5906",
    href: "https://github.com/garrytan/gstack/pull/5906",
  },
  {
    text: "Great work on this fix: it’s a small, clean rule that solves the problem right where it happens.",
    name: "J. Tanner Porter",
    role: "Full stack engineer",
    href: "https://github.com/NousResearch/hermes-agent/pull/176663#issuecomment-8087595279",
  },
  {
    text: "Your fix is on main with #180029 (2547c2d6b5), with your authorship kept and credit in the PR.",
    name: "Teknium",
    role: "Hermes Agent",
    href: "https://github.com/NousResearch/hermes-agent/pull/176664#issuecomment-8242908217",
  },
  {
    text: "Your change is now on main as part of #178029 (merged as 6a52c0a7f4), with your commits and authorship kept: the HTML preview shows in windows and phones narrower than 1024px.",
    name: "Teknium",
    role: "Hermes Agent",
    href: "https://github.com/NousResearch/hermes-agent/pull/176663#issuecomment-8147819154",
  },
  {
    text: "Congratulations, really, on everything you’ve earned. You’re mind-blowing!",
    name: "Vedika",
    role: "Message on LinkedIn",
  },
  {
    text: "Wow, you must’ve been a pretty stacked dev. Do you have a blog, or somewhere I can read more about you?",
    name: "Kathryn",
    role: "Message on Instagram",
  },
  {
    text: "Keep cooking!",
    name: "Shobhit Agnihotri",
    role: "AI Engineer, on LinkedIn",
  },
];

export const credits = [
  { text: "Rebuilt from #5884 by @notsoravii, with @Barack-zero-to-one; reported in #3456.", name: "Garry Tan", role: "gstack #5967", href: "https://github.com/garrytan/gstack/pull/5967" },
  { text: "The search row builds on #176661 by @notsoravii (co-author).", name: "Teknium", role: "Hermes Agent #180818", href: "https://github.com/NousResearch/hermes-agent/pull/180818" },
  { text: "Rebuilt from #5904 by @ferqis, with @notsoravii and @Barack-zero-to-one", name: "Garry Tan", role: "gstack #5965", href: "https://github.com/garrytan/gstack/pull/5965" },
  { text: "Salvage of #176664 by @notsoravii.", name: "Teknium", role: "Hermes Agent #180029", href: "https://github.com/NousResearch/hermes-agent/pull/180029" },
];

// `number` is the pull request that reached main. Where a maintainer rebuilt my
// pull request inside their own, that is theirs, with me credited.
export const landed = [
  { repo: "NousResearch/hermes-agent", number: 180818, text: "Finished past-chat searches show the right title and icon", credit: "co-author" },
  { repo: "NousResearch/hermes-agent", number: 180029, text: "The “Waiting for network” notice shows when you are offline", credit: "credited" },
  { repo: "NousResearch/hermes-agent", number: 178029, text: "Previews are no longer blank below 1024px", credit: "credited" },
  { repo: "garrytan/gstack", number: 5983, text: "Proxy advice names every variable to unset", credit: "co-author" },
  { repo: "garrytan/gstack", number: 5965, text: "Warns about a test dependency that can never select a test", credit: "co-author" },
  { repo: "garrytan/gstack", number: 5906, text: "Says when the system proxy still applies", credit: "co-author" },
  { repo: "stanfordnlp/stanza", number: 1668, text: "Fixed a crash loading the English MIMIC lemma model", credit: "author" },
];

// Their state is read from GitHub, so a closed one drops off by itself.
export const proposed = [
  { repo: "NousResearch/hermes-agent", number: 181520, text: "Attach shell scripts, LaTeX and CSV files as text" },
  { repo: "firecrawl/firecrawl-mcp-server", number: 926, text: "Tools work when the API address is set but blank" },
  { repo: "garrytan/gstack", number: 6053, text: "Ask before a Docker command that deletes saved data" },
  { repo: "nextjs/adapter-vercel", number: 213, text: "Keep the anchor and skip external rewrites" },
  { repo: "nextjs/adapter-vercel", number: 211, text: "Leave out the images config when it is not used" },
  { repo: "OpenHands/OpenHands", number: 21058, text: "Keep the agent and model picker on screen on a phone" },
  { repo: "OpenHands/OpenHands", number: 21056, text: "Set a Table card’s row count on the page" },
];

export const experience = [
  { role: "Technical Developer", company: "MemStack", type: "Full-time", dates: "Aug 2026 to now", logo: "/memstack.svg" },
  { role: "Graphic Designer", company: "Fiverr", type: "Freelance", dates: "Jan 2022 to Dec 2022", logo: "/fiverr.svg" },
];

export const recognition = [
  { name: "Northwestern Pre-College Online Program", logo: "/northwestern.svg", result: "Admitted (did not attend)" },
  { name: "Dartmouth Precollege Online Program", logo: "/dartmouth.svg", result: "Admitted (did not attend)" },
];

export const stack: { label: string; items: (keyof typeof logos)[] }[] = [
  { label: "Languages", items: ["Rust", "TypeScript", "JavaScript", "Python"] },
  { label: "Web", items: ["Next.js", "React", "Node.js"] },
  { label: "Data", items: ["PostgreSQL", "Supabase", "SQLite"] },
  { label: "AI", items: ["Claude Code", "Codex", "Cursor", "Antigravity", "OpenCode", "MCP", "Embeddings", "RAG"] },
  { label: "Design", items: ["Photoshop", "After Effects"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "Linux"] },
];
