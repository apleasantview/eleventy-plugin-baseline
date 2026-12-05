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

<div class="reveal-stagger flow">

<section class="c-hero" style="--i: 1;">

<div class="c-hero__copy flow">

<div class="c-breadcrumbs"><a href="/release-notes/">v{{ _baseline.version }} shipped →</a></div>

# The build framework for Eleventy sites.

<p class="c-hero__lead">{{ settings.languages[lang].tagline }}</p>

Assets, images, head tags, structured data, languages and sitemaps, decided and wired together. A framework in what it decides, a plugin in how it installs.

<div class="c-hero__actions">

[[quickstart | Get started]] [[integrations | Add to an existing site]]

</div>

```bash
npm create eleventy-baseline my-site
```

</div>

<div class="c-hero__media"></div>

</section>

<section class="c-home-section" style="--i: 2;">

<header class="c-home-section__intro flow">

<p class="label">Not a starter</p>

## A plugin you add, not a starter you copy

<p class="c-home-section__lead">Baseline handles the infrastructure. Focus on the templates, CSS and components that make your site yours.</p>

</header>

<div class="fluid-grid">

<article class="c-card flow">

### A starter

- You copy it once, at the start.
- Your site drifts away from it.
- Its fixes never reach you.
- Its structure becomes yours to maintain.

</article>

<article class="c-card c-card--accent flow">

### Baseline

- You install it like any Eleventy plugin.
- Improvements arrive with `npm update`.
- Your templates, CSS and components stay yours.
- It works with a site you already have.

</article>

</div>

</section>

<section class="c-home-section" style="--i: 3;">

<header class="c-home-section__intro flow">

<p class="label">What you get</p>

## The parts every Eleventy project ends up building

<p class="c-home-section__lead">Eleventy leaves these decisions to you. Baseline has made them.</p>

</header>

<div class="fluid-grid">

<article class="c-card flow">

### SEO and structured data

`<baseline-head>` writes the canonical link, Open Graph, Twitter Cards and JSON-LD from one settings file, with per-page overrides.

[[head | Read the docs →]]

</article>

<article class="c-card flow">

### Asset pipeline

`index.css` through PostCSS, `index.js` through esbuild. One entry point per folder.

[[assets | Read the docs →]]

</article>

<article class="c-card flow">

### Images

An image shortcode: one line becomes a `<picture>` in AVIF, WebP and JPEG at five widths, lazy-loaded.

[[image-shortcode | Read the docs →]]

</article>

<article class="c-card flow">

### Multilingual

Per-language collections, translation mapping, hreflang and i18n filters, by folder.

[[multilang | Read the docs →]]

</article>

<article class="c-card flow">

### Sitemaps

`/sitemap.xml` from your built pages, per language when multilingual. Noindex pages stay out.

[[sitemap | Read the docs →]]

</article>

<article class="c-card flow">

### One content graph

Backlinks, breadcrumbs and wikilinks that survive a folder move, from one graph built after render.

[[content-graph | Read the docs →]]

</article>

</div>

</section>

<section class="c-home-section" style="--i: 4;">

<header class="c-home-section__intro flow">

<p class="label">Already have a site?</p>

## Add Baseline to the Eleventy site you already have

<p class="c-home-section__lead">Baseline goes into any Eleventy site, including the one you already have. Install the plugin and register it in your config:</p>

```bash
npm install @apleasantview/eleventy-plugin-baseline
```

</header>

<div class="fluid-grid">

<article class="c-card c-card--link flow">

### [[integrate-eleventy-base-blog | Eleventy Base Blog →]]

Integration guide for the official starter blog.

</article>

<article class="c-card c-card--link flow">

### [[integrate-eleventy-excellent | Eleventy Excellent →]]

Integration guide for the community starter.

</article>

</div>

</section>

<section class="c-home-section" style="--i: 5;">

<header class="c-home-section__intro flow">

<p class="label">Built in the open</p>

## The site you're reading runs on Baseline

<p class="c-home-section__lead">View source. Browse the repo. Run it locally.</p>

Tables of contents come from the rendered HTML. "Linked from" footers and structured data in the head come from the content graph.

[Browse the repo on GitHub →](https://github.com/apleasantview/eleventy-plugin-baseline)

</header>

<div class="fluid-grid">

<div class="flow">

### Open source

MIT-licensed and free. Questions about Eleventy itself? Join the [Eleventy Discord](https://www.11ty.dev/blog/discord/). Found a bug? If the docs and Baseline disagree, the docs are probably wrong.

[Open an issue →](https://github.com/apleasantview/eleventy-plugin-baseline/issues)

</div>

<div class="flow">

### Rolling releases

Releases are continuous, marked `0.1.0-next.X`. Breaking changes come with the line to change, in the release notes. Pin a version for serious work.

[Release notes →](/release-notes/)

</div>

<div class="flow">

### The studio behind it

Baseline is developed by [a pleasant view](https://www.apleasantview.com/), a small web studio in Amsterdam. Its client sites and internal projects run on it, so it gets fixed when they need it.

[[commercial-support | Commercial support →]]

</div>

</div>

</section>

</div>
