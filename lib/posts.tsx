import { user } from "./data";

// Newest first. Each post gets its own page at /blog/<slug>.
export const posts = [
  {
    slug: "what-i-am-building",
    title: "Hello, and what I’m building",
    date: "2027-01-01",
    text: "Who I am, the projects I’m working on, and where my open source fixes have landed.",
    body: (
      <>
        <p>I’m Ravi, a high school student in Delhi. I build desktop apps and tools for AI coding agents, and this blog is where I’ll write about them.</p>
        <h2>MemStack</h2>
        <p>
          <a href="https://memstack-coming-soon.vercel.app/">MemStack</a> is what I’m working on right now. It is one memory that all
          your AI agents share, and one search across docs, code and the web. It is coming soon.
        </p>
        <h2>SuperDock</h2>
        <p>
          <a href="https://superdock.nidonic.online/">SuperDock</a> is a small island on the Windows 11 desktop, written in Rust. It holds
          109 tools that work offline, from screenshots to PDFs.
        </p>
        <h2>Science in the browser</h2>
        <p>
          <a href="https://notsoravii.github.io/high-school-science-simulations/">High School Science Simulations</a> has 331 physics,
          chemistry and maths practicals. You read the instruments yourself, as you would in a lab.
        </p>
        <h2>Open source</h2>
        <p>
          My fixes have landed in Hermes Agent, gstack and Stanza. They are small ones: a preview that went blank on narrow windows,
          a notice that did not show when you were offline, a crash when loading a language model.
        </p>
        <h2>Student Research Alliance</h2>
        <p>
          I also run <a href="https://www.studentresearchalliance.in/">SRA</a>, a student-led non-profit that connects students with
          mentors, collaborators and projects.
        </p>
        <p>If you want to build something together, <a href={`mailto:${user.email}`}>email me</a>.</p>
      </>
    ),
  },
];

export const day = (date: string) =>
  new Date(date).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
