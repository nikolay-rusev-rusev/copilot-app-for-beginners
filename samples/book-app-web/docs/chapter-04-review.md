# Chapter 4 review notes

## Skill rules applied

The `book-app-reviewer` skill is defined in `.github/skills/book-app-reviewer/SKILL.md`. The review used these rules from its Review focus list:

- Rule 1: The app still uses only Vite, React, TypeScript, and Vitest. No dependencies were added.
- Rule 2: Tests pass with `npm test -- --run`.
- Rule 3: The app builds with `npm run build`.
- Rule 4: The empty state is still useful. Its message did not change.
- Rule 5: Layout did not change at a narrow width.
- Rule 6: The change is small: two heading tags, CSS selector updates, and one test.
- Rule 7 (added in this chapter): Headings describe the page structure. Book titles sit below the results heading.
- Rule 8 (added in this chapter): Informative icons need text alternatives. The favorite star was reviewed but not changed. See Follow-ups.

## Custom agent

The `book-app-explainer` agent is defined in `.github/agents/book-app-explainer.agent.md`.

- **Role:** Explains code and tests in `samples/book-app-web` to a beginner. Each answer covers four parts: what the code does, how data moves, one example from the book data, and test coverage with one manual check.
- **Tool limits:** `tools: ["read", "search"]`. The agent can read and search files only. Its instructions say it must not edit files, run commands, or use external services. It must not claim that tests passed.
- **How it was used here:** The agent file was created in this chapter. The explanation of how `App.tsx` keeps stats in line with filtered books (Unread example) used its four-part format. That answer came from the main session, not from a separate run of the agent.

## Change made

**Problem:** Book titles and the "No matching books found" heading were `<h2>`. That is the same level as the "N books shown" results heading, so they did not sit below it.

| File | Change |
|---|---|
| `src/components/BookCard.tsx` | Book title `<h2>` becomes `<h3>`. |
| `src/App.tsx` | Empty-state heading `<h2>` becomes `<h3>`. |
| `src/styles/app.css` | `.book-card h2` becomes `.book-card h3`. `.empty-state h2` becomes `.empty-state h3`. Added `.empty-state h3 { font-size: 1.5em; }` so the heading keeps the size it had as an `h2`. |
| `src/tests/filtering.test.tsx` | New test renders `App` and checks: h1 "Book Collection", h2 "12 books shown", h3 "The Hobbit". After a search with no matches, it checks for h3 "No matching books found". |

Filtering, statistics, and copy did not change.

## Commands that ran

All commands ran from `samples/book-app-web` with Node `v24.18.0`.

- `npm test -- --run`: 2 test files and 5 tests passed.
- `npm run build`: `tsc --noEmit` and `vite build` passed.
- `npm run dev -- --host 127.0.0.1 --port 5173`: Started for the browser check. A request to `http://127.0.0.1:5173` returned `200`. The server was stopped after the checks.

`npm install` did not run because `node_modules` was already present.

## Browser checks that ran

These checks ran in the Copilot app browser panel at `http://127.0.0.1:5173`. The panel was 594px wide.

- **Heading order:** h1 "Book Collection", then h2 "12 books shown", then h3 book titles ("The Hobbit", "A Wizard of Earthsea", "Kindred", and so on).
- **Card title style:** 20.8px (1.3rem), bold, no margin. This matches the old `.book-card h2` rule.
- **Unread filter:** Total 5, Read 0, Unread 5, Favorites 2, Average rating 4.2. The heading read "5 books shown".
- **Empty state:** With Status set to Unread, typing "no such book" in Search showed:
  - "0 books shown" as the results heading.
  - An h3 "No matching books found" at 24px, bold.
  - The message "Try a different search term, genre, or reading status."
- **Visual check:** A screenshot of the results section showed the empty state laid out as before.
- **Narrow width:** The panel was 594px wide, which is below the 820px breakpoint. No wider desktop width was checked.

No checks were blocked. Gaps:

- No screen reader was used. Heading levels were checked in the DOM and in the test.
- No side-by-side "before" screenshot was taken. Style matching is based on computed sizes.

## Follow-ups (not changed)

- Rule 8: The favorite star is `<span aria-label="Favorite book">★</span>`. Screen readers may not announce `aria-label` on a plain `span`. Consider hiding the star with `aria-hidden` and adding visually hidden "Favorite" text.
- Rule 4: `aria-live="polite"` wraps the whole results section. Book cards may be read again after each filter change.
- No test renders `App`, selects Unread, and checks that the stats update.
