# We Will Always Remember

**[wewillalwaysremember.in](https://wewillalwaysremember.in)** — a permanent, sourced, public
record of scams, policy failures, and abuses of power by governments of India. Every
government, every party, since the Republic began.

Governments count on public memory fading by the next election. This record does not fade.

## Principles

1. **Every government, since the beginning.** The record starts with the Republic, not with
   any one party. No government is exempt; none is singled out.
2. **Every entry cites sources.** Official reports, court judgments, credible journalism.
   The build fails if an entry has no sources.
3. **Allegation is not conviction.** Every entry carries an honest status label — `alleged`,
   `under-investigation`, `acquitted`, `convicted`, `judicially-confirmed`, or `documented`.
   When a court acquits, the record says so plainly.
4. **Neutral language.** What happened, what official bodies found, where it stands. No
   abuse, no speculation.

## Tech

A fully static [Astro](https://astro.build) site. Each event is one Markdown file in
`src/content/events/` validated against a strict schema (`src/content.config.ts`).
Mobile-first, no trackers, no analytics, no external requests.

```sh
npm install
npm run dev      # local dev server at localhost:4321
npm run build    # static output in dist/
```

Deploys anywhere that serves static files (GitHub Pages, Cloudflare Pages, Netlify, …).

## Contributing

Add an entry, fix an error, improve the site — all as pull requests. Read
[CONTRIBUTING.md](CONTRIBUTING.md) first: it defines the entry format and the sourcing
standards every entry must meet. Corrections are part of the record too: if you believe an
entry is wrong or unfair, open an issue with sources.

## License

- Code: [MIT](LICENSE)
- Content (`src/content/`): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
