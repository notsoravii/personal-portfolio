export type Day = { date: string; level: number };
export type Calendar = { total: string; days: Day[] };

const DAY = 86400;

// GitHub's own calendar fragment. The official API needs a token for the same numbers.
export function parseCalendar(html: string): Calendar | null {
  const days = [...html.matchAll(/<td[^>]*\sdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\sdata-level="([0-4])"/g)]
    .map(([, date, level]) => ({ date, level: Number(level) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/([\d,]+)\s+contributions?\s/)?.[1];
  return days.length && total ? { total, days } : null;
}

async function get(url: string) {
  // The workflow's own token, for GitHub's API only: shared runners often run out of anonymous requests.
  const token = url.startsWith("https://api.github.com/") && process.env.GITHUB_TOKEN;
  const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
  try {
    const res = await fetch(url, { headers, next: { revalidate: DAY }, signal: AbortSignal.timeout(8000) });
    return res.ok ? res : null;
  } catch {
    return null;
  }
}

export async function getCalendar(login: string) {
  const res = await get(`https://github.com/users/${login}/contributions`);
  return res && parseCalendar(await res.text());
}

export async function getStars(repo: string): Promise<number | null> {
  const res = await get(`https://api.github.com/repos/${repo}`);
  return res && (await res.json()).stargazers_count;
}

export type PullState = "open" | "merged" | "closed" | null;

export async function getPullState(repo: string, number: number): Promise<PullState> {
  const res = await get(`https://api.github.com/repos/${repo}/pulls/${number}`);
  if (!res) return null;
  const pull = await res.json();
  return pull.merged_at ? "merged" : pull.state;
}
