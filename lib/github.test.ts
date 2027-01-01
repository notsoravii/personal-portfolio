import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCalendar } from "./github.ts";

const td = (date: string, level: number) =>
  `<td tabindex="0" data-ix="0" style="width: 10px" data-date="${date}" id="contribution-day-component-0-0" data-level="${level}" role="gridcell" class="ContributionCalendar-day"></td>`;

test("reads the total and puts GitHub's row-by-row days in date order", () => {
  const html = `<h2 class="f4">\n  3,158\n  contributions\n in the last year</h2>${td("2026-01-04", 0)}${td("2026-01-11", 4)}${td("2026-01-05", 2)}`;
  assert.deepEqual(parseCalendar(html), {
    total: "3,158",
    days: [
      { date: "2026-01-04", level: 0 },
      { date: "2026-01-05", level: 2 },
      { date: "2026-01-11", level: 4 },
    ],
  });
});

test("returns null when GitHub changes the page", () => {
  assert.equal(parseCalendar("<html>something else</html>"), null);
});
