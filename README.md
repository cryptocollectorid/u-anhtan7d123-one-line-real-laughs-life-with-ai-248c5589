# One Line, Real Laughs: Life With AI Assistants

[![make.fun · u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/cryptocollectorid/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/cryptocollectorid/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

A make.fun entry: one original funny line about daily life with AI
assistants, in at most 140 characters.

## The line

> My AI assistant plans my day, writes my emails, and picks my music — I mainly contribute the anxiety and the charging cable.

That is **124 characters** — one line, comfortably under the 140-character cap.

The assistant now does the planning, the writing, and even the soundtrack;
the human's remaining contribution is the worrying and keeping everything
plugged in.

## How to run

Requires Node.js 22 or newer. No dependencies to install.

```sh
node main.ts
# or
npm start
```

The program validates the line (exactly one line, no stray whitespace,
at most 140 characters), writes it to `/output/entry.txt` — falling back to
`./output/entry.txt` when `/output` is not writable — then reads the file
back and verifies its contents. Diagnostics go to stderr; the entry file
contains only the line itself.

## License

MIT — see [LICENSE](LICENSE).
