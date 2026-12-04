---
title: 'Eleventy Baseline'
slug: 'home'
description: 'Eleventy Baseline is a build framework for Eleventy. Assets, head tags, sitemaps and structured data, ready on the first build.'
date: 2026-05-17
seo:
  title: 'Eleventy Baseline: a build framework for Eleventy'
permalink: '/'
translationKey: homepage
layout: 'layouts/home.njk'
---

<div class="reveal-stagger u-flow">

<div class="c-breadcrumbs" style="--i: 1;"><a href="/release-notes/">v{{ _baseline.version }} shipped</a></div>

<div class="u-flow" style="--i: 1;">

# The build framework for Eleventy sites.

{{ settings.languages[lang].tagline }} {style="--flow-space-heading:0.5em"}

Assets, images, head tags, structured data, languages and sitemaps, decided and wired together. A framework in what it decides, a plugin in how it installs.

New to Eleventy? Start with the [[introduction | introduction chapter]], or start a new site with one command:

```bash
npm create eleventy-baseline my-site
```

It creates the site the [[quickstart | quickstart]] walks through, so every file it makes is explained there.

Rather build than read? The [[tutorial | tutorial]] goes from an empty folder to a site in two languages. The `simple` and `multilingual` templates are where it ends.

Under the hood: [Eleventy](https://www.11ty.dev/) · [[image-shortcode | eleventy-img]] · [[content-helpers | Markdown]] · [[globals | Nunjucks]] · [[assets-pipeline | PostCSS]] · [[assets | esbuild]]

</div>

---

<div class="u-flow" style="--i: 2;">

## A plugin you add, not a starter you copy

Baseline is the infrastructure underneath your Eleventy site, not a starter on top of it. You write your own templates, CSS and components, instead of drifting away from a starter's.

Improvements arrive with `npm update`, instead of fixes that never reach you.

**With Baseline,**

- Install it like any Eleventy plugin.
- It works with sites you already have.

</div>

---

<div class="u-flow" style="--i: 3;">

## The parts every Eleventy project ends up building

Eleventy leaves these decisions to you. Baseline has made them.

- **SEO and structured data.** `<baseline-head>` writes the canonical link, Open Graph, Twitter Cards and JSON-LD from one settings file, with per-page overrides.
- **Images.** An `image` shortcode: one line becomes a `<picture>` in AVIF, WebP and JPEG at five widths, lazy-loaded.
- **Asset pipeline.** `index.css` through PostCSS, `index.js` through esbuild. One entry point per folder.
- **Multilingual.** Per-language collections, translation mapping, hreflang and i18n filters, by folder.
- **Sitemaps.** `/sitemap.xml` from your built pages, per language when multilingual. Noindex pages stay out.
- **One content graph.** Backlinks, breadcrumbs and wikilinks that survive a folder move, from one graph built after render.

</div>

---

<div class="u-flow" style="--i: 4;">

## Add Baseline to the Eleventy site you already have

Works with existing projects too. Install the plugin and register it in your config:

```bash
npm install @apleasantview/eleventy-plugin-baseline
```

The [[integrations | integration guides]] cover Eleventy Base Blog and Eleventy Excellent.

</div>

---

<div class="u-flow" style="--i: 5;">

## Built in the open

This site runs on Baseline. Tables of contents come from the rendered HTML. "Linked from" footers and the structured data in the head come from the content graph. View the source, browse the repo, run it locally. [[about | Read the longer story behind it]].

Baseline comes out of [a pleasant view](https://www.apleasantview.com), a small web studio in Amsterdam. Its client sites and internal projects run on it, so it gets fixed when they need it.

Releases are continuous, marked `0.1.0-next.X`. Breaking changes come with the line to change, in the [release notes](/release-notes/). Pin a version for serious work.

</div>

---

<div class="u-flow" style="--i: 6;">

## Open source

MIT-licensed, free, and maintained by [a pleasant view](https://www.apleasantview.com).

Questions about Eleventy itself? Join the [Eleventy Discord](https://www.11ty.dev/blog/discord/).

[[commercial-support | Commercial support]] comes straight from the maintainer.

Found a bug? [Open an issue](https://github.com/apleasantview/eleventy-plugin-baseline/issues). If the docs and Baseline disagree, the docs are probably wrong.

</div>

</div>
