# Contributing

This site is only as strong as its credibility. Every rule below exists to protect that.

## Adding an event

Create one Markdown file in `src/content/events/`, named `YYYY-short-slug.md`
(e.g. `2012-coal-allocation.md`). The frontmatter schema is enforced at build time:

```yaml
---
title: 'Short, factual headline (max 120 chars)'
date: 2012-08-17                # ISO date used for timeline ordering
dateDisplay: 'August 2012'      # human-readable date or range
government: 'UPA-II — Manmohan Singh'   # government in power
category: corruption            # see list below
status: judicially-confirmed    # see list below — be honest
summary: >-
  One neutral paragraph (max 600 chars) shown on the timeline.
sources:                        # at least one; two or more preferred
  - title: 'Name of the report/judgment/article'
    url: 'https://…'
    publisher: 'CAG / Supreme Court / The Hindu / …'
tags: [coal, cag]
---

## What happened

## What the official record found

## Where it stands
```

**Categories:** `corruption` · `policy-failure` · `civil-liberties` · `electoral` ·
`institutional` · `negligence`

**Statuses** — choose the one the legal/historical record actually supports:

| Status | Meaning |
| --- | --- |
| `alleged` | Credibly reported, but no judicial or official finding yet |
| `under-investigation` | An official probe or trial is in progress |
| `acquitted` | A court acquitted the accused — the entry must say so plainly |
| `convicted` | A court convicted the accused |
| `judicially-confirmed` | A constitutional court confirmed the wrongdoing or illegality |
| `documented` | Established historical/policy record; not a criminal matter |

## Sourcing standards

- **Acceptable sources:** official reports (CAG, commissions of inquiry, RBI), court
  judgments (link Indian Kanoon or the court itself), and reporting from established
  news organisations. Wikipedia is acceptable as a *secondary* overview alongside at
  least one primary or news source.
- **Not acceptable:** social media posts, anonymous blogs, party publications, YouTube
  commentary, or sources that themselves cite no evidence.
- Numbers (losses, deaths, amounts) must match what the cited source says. If estimates
  vary, say so and attribute each figure.

## Neutrality rules

- Cover **all** governments. PRs that only ever target one party will be evaluated with
  extra scrutiny; the maintainers actively seek balance across eras.
- Write what happened, what official bodies found, and where the matter stands. No
  epithets, no sarcasm, no speculation about motives.
- If a matter ended in acquittal or was disproven, the entry must reflect that
  prominently — or be removed. An accurate record includes exonerations.
- Corrections are contributions. If an entry becomes outdated (a verdict lands, an
  appeal succeeds), update its `status` and "Where it stands" section.

## Other contributions

Design, accessibility, performance, and translation improvements are welcome. Keep the
site static, dependency-light, fast on low-end phones, and free of trackers.

## Process

1. Fork, branch, add or edit your entry.
2. `npm run build` must pass (schema violations fail the build).
3. Open a PR describing your sources. Maintainers may ask for additional sourcing
   before merging.
