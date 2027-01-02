import Image from "next/image";
import Link from "next/link";
import { Clock } from "../components/clock";
import { Header } from "../components/header";
import { Mark } from "../components/mark";
import { Item, List, Reveal } from "../components/motion";
import { Palette } from "../components/palette";
import { Pulls } from "../components/pulls";
import { Strips } from "../components/strip";
import { contributing, credits, experience, featured, landed, more, proposed, quotes, recognition, sections, stack, upstream, user } from "../lib/data";
import { logos } from "../lib/logos";
import { day, posts } from "../lib/posts";
import { getCalendar, getPullState, getStars, type Calendar } from "../lib/github";

// Next.js adds the base path to its own links, but not to image addresses.
const asset = (path: string) => (process.env.BASE_PATH ?? "") + path;
const handle = `@${user.github}`;
const profile = `https://github.com/${user.github}`;
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const PAPER = "https://figshare.com/articles/preprint/Understanding_Algorithmic_Bias_in_Artificial_Intelligence/31801546";

function Band({ id, title, count, children }: { id?: string; title?: string; count?: number; children: React.ReactNode }) {
  return (
    <>
      <div className="gap" aria-hidden="true"><div className="frame" /></div>
      <section id={id} className="band">
        {title && (
          <div className="line">
            <h2 className="frame">{title}{count && <sup>({count})</sup>}</h2>
          </div>
        )}
        <div className="frame">{children}</div>
      </section>
    </>
  );
}

function Graph({ calendar }: { calendar: Calendar }) {
  const { days, total } = calendar;
  const month = (date: string) => new Date(date).toLocaleString("en", { month: "short", timeZone: "UTC" });
  const weeks = days.filter((_, i) => i % 7 === 0);
  return (
    <div className="graph">
      <div className="graph-scroll" tabIndex={0} role="img" aria-label={`${total} GitHub contributions in the last year`}>
        <div className="months">
          {weeks.map((d, i) => (
            <span key={d.date}>{i > 0 && i < weeks.length - 2 && month(d.date) !== month(weeks[i - 1].date) && month(d.date)}</span>
          ))}
        </div>
        <div className="days">
          {days.map((d) => <i key={d.date} data-level={d.level} title={d.date} />)}
        </div>
      </div>
      <p>
        <span>{total} contributions in the last year on <a href={profile}>GitHub</a>.</span>
        <span className="legend" aria-hidden="true">
          Less {[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} />)} More
        </span>
      </p>
    </div>
  );
}

export default async function Page() {
  const [calendar, stars, states] = await Promise.all([
    getCalendar(user.github),
    Promise.all(upstream.map((u) => getStars(u.repo))),
    Promise.all(proposed.map((p) => getPullState(p.repo, p.number))),
  ]);
  const pulls = proposed.map((p, i) => ({ ...p, state: states[i] }));
  const merged = [...landed, ...pulls.filter((p) => p.state === "merged").map((p) => ({ ...p, credit: "author" }))];
  // No answer from GitHub means no claim about review.
  const open = pulls
    .filter((p) => p.state === "open" || p.state === null)
    .map((p) => ({ ...p, tag: p.state ? "in review" : "proposed" }));

  const commands = [
    ...sections.map((s) => ({ label: s.label, group: "Section", href: `#${s.id}` })),
    ...[...featured, ...more].map((p) => ({ label: p.name, group: "Project", href: p.href })),
    ...posts.map((p) => ({ label: p.title, group: "Blog", href: asset(`/blog/${p.slug}`) })),
    { label: "Read the paper on AI bias", group: "Research", href: PAPER },
    { label: "GitHub", group: "Contact", href: profile },
    { label: "Email", group: "Contact", href: `mailto:${user.email}` },
  ];

  return (
    <>
      <Header href="#main" label="back to top">
        <nav aria-label="Sections">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </nav>
        <Palette items={commands} />
      </Header>

      <main id="main">
        <div className="line hero">
          <div className="frame">
            <div className="ruler" aria-hidden="true"><span>768</span></div>
            <Mark />
            <p className="note note-right" aria-hidden="true">
              <svg viewBox="0 0 30 30" width="30" height="30"><path d="M26 27C26 14 18 7 4 7m6-5L4 7l6 6" /></svg>
              press a block,<br />it plays a note
            </p>
            <div className="who">
              <Image src={asset("/avatar.webp")} alt="" width={160} height={160} priority />
              <div>
                <h1>{user.name}</h1>
                <p>{user.tagline}</p>
              </div>
            </div>
          </div>
        </div>

        <Band>
          <Reveal><dl className="facts">
            <div><dt>Building</dt><dd><a href="https://memstack-coming-soon.vercel.app/">MemStack</a></dd></div>
            <div><dt>Founder</dt><dd><a href="https://www.studentresearchalliance.in/">Student Research Alliance</a></dd></div>
            <div><dt>Based in</dt><dd>Delhi, India</dd></div>
            <div><dt>Local time</dt><dd><Clock /></dd></div>
            <div><dt>GitHub</dt><dd><a href={profile}>@{user.github}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd></div>
          </dl></Reveal>
          {calendar && <Reveal><Graph calendar={calendar} /></Reveal>}
        </Band>

        <Band title="Hello">
          <Reveal><div className="prose">
            <p>I’m a high school student who builds desktop apps and tools for AI coding agents.</p>
            <p>
              Right now that is <a href="https://memstack-coming-soon.vercel.app/">MemStack</a>, one memory that all your agents share.
              I also run <a href="https://www.studentresearchalliance.in/">SRA</a>, a research community led by students.
            </p>
            <p>Outside of that I explore Linux and NLP, and I’m learning cybersecurity as a hobby.</p>
          </div></Reveal>
        </Band>

        <Band>
          <h2 className="small">My fixes are in</h2>
          <List className="grid three">
            {upstream.map((u, i) => (
              <Item key={u.repo}>
                <a href={`https://github.com/${u.repo}`}>
                  <strong>{u.name}</strong>
                  <span>{u.by}</span>
                  <span>{stars[i] !== null && `${compact.format(stars[i])} stars, `}{u.landed} {u.landed === 1 ? "fix" : "fixes"} landed</span>
                </a>
              </Item>
            ))}
          </List>
        </Band>

        <Band title="What people say">
          <Strips said={quotes} credits={credits} mark={handle} />
        </Band>

        <Band id="projects" title="Projects" count={featured.length + more.length}>
          <List className="grid two cards">
            {featured.map((p) => (
              <Item key={p.name}>
                <a href={p.href}>
                  <Image src={asset(p.image)} alt="" width={1280} height={800} sizes="(max-width: 640px) 100vw, 368px" />
                  <strong>{p.name}</strong>
                  <span>{p.text}</span>
                </a>
              </Item>
            ))}
          </List>
          <List className="grid three">
            {more.map((p) => (
              <Item key={p.name}><a href={p.href}><strong>{p.name}</strong><span>{p.text}</span></a></Item>
            ))}
          </List>
        </Band>

        <Band id="open-source" title="Open source" count={merged.length + open.length}>
          <div className="orgs">
            <h3>Contributing to</h3>
            <ul>
              {contributing.map((o) => (
                <li key={o.login}><a href={`https://github.com/${o.login}`}><img src={asset(o.logo)} alt="" width={24} height={24} />@{o.login}</a></li>
              ))}
            </ul>
          </div>
          <Pulls merged={merged} open={open} />
          <p className="more"><a className="button" href={`${profile}/open-source-contributions`}>Every pull request <span aria-hidden="true">→</span></a></p>
        </Band>

        <Band id="experience" title="Experience">
          <List className="entries">
            {experience.map((e) => (
              <Item key={e.company}>
                <div className="award">
                  <img src={asset(e.logo)} alt="" width={32} height={40} />
                  <div>
                    <h3>{e.role}</h3>
                    <p className="meta">{e.company}, {e.type.toLowerCase()}</p>
                    <p className="meta">{e.dates}</p>
                  </div>
                </div>
              </Item>
            ))}
          </List>
        </Band>

        <Band id="research" title="Research">
          <List className="entries">
            <Item>
              <h3><a href="https://www.studentresearchalliance.in/">Student Research Alliance</a></h3>
              <p className="meta">Founder, launching in 2027</p>
              <p>A student-led non-profit. It helps students find mentors, collaborators and projects, and share what they find.</p>
            </Item>
            <Item>
              <h3><a href={PAPER}>Understanding Algorithmic Bias in Artificial Intelligence</a></h3>
              <p className="meta">Review paper, 2026, preprint on Figshare</p>
              <p>Where bias in AI comes from, how it affects people, and what reduces it, with cases such as hiring tools.</p>
            </Item>
          </List>
        </Band>

        <Band id="blog" title="Blog">
          <List className="grid">
            {posts.map((p) => (
              <Item key={p.slug}>
                <Link href={`/blog/${p.slug}`}><strong>{p.title}</strong><span>{day(p.date)}</span><span>{p.text}</span></Link>
              </Item>
            ))}
          </List>
        </Band>

        <Band id="recognition" title="Recognition">
          <List className="entries">
            {recognition.map((r) => (
              <Item key={r.name}>
                <div className="award">
                  <img src={asset(r.logo)} alt="" width={32} height={40} />
                  <div>
                    <h3>{r.name}</h3>
                    <p className="meta">{r.result}</p>
                  </div>
                </div>
              </Item>
            ))}
          </List>
        </Band>

        <Band id="stack" title="Stack">
          <Reveal><dl className="stack">
            {stack.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.items.map((i) => (
                <span key={i}><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d={logos[i]} /></svg>{i}</span>
              ))}</dd></div>
            ))}
          </dl></Reveal>
        </Band>
      </main>

      <div className="gap" aria-hidden="true"><div className="frame" /></div>
      <footer className="band">
        <div className="frame">
          <p>Want to build something together? <a href={`mailto:${user.email}`}>Email me</a>.</p>
          <p className="dim">Layout inspired by <a href="https://chanhdai.com/">chanhdai.com</a>.</p>
        </div>
      </footer>
    </>
  );
}
