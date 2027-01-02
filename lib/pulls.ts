import { landed, proposed } from "./data";
import { getPullState } from "./github";

export async function getPulls() {
  const states = await Promise.all(proposed.map((p) => getPullState(p.repo, p.number)));
  const pulls = proposed.map((p, i) => ({ ...p, state: states[i] }));
  return {
    merged: [...landed, ...pulls.filter((p) => p.state === "merged").map((p) => ({ ...p, credit: "author" }))],
    // No answer from GitHub means no claim about review.
    open: pulls
      .filter((p) => p.state === "open" || p.state === null)
      .map((p) => ({ ...p, tag: p.state ? "in review" : "proposed" })),
  };
}
