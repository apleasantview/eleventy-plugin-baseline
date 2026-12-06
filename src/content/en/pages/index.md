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

<section class="section hero" style="--i: 1;">

<div class="section-inner">

<div class="copy">

<p class="release-pill"><a href="/release-notes/">v{{ _baseline.version }} shipped →</a></p>

# The build framework for Eleventy sites.

<p class="lead">{{ settings.languages[lang].tagline }}</p>

Assets, images, head tags, structured data, languages and sitemaps, decided and wired together. A framework in what it decides, a plugin in how it installs.

<div class="ctas">

[[quickstart | Get started]] [[integrations | Add to an existing site]]

</div>

<div class="install">

```bash
npm create eleventy-baseline my-site
```

</div>

</div>

<div class="hero-illustration"><img src="/hero-illustration.png" alt="" width="660" height="370"></div>

</div>

</section>

<section class="section starter-vs-plugin" aria-labelledby="a-plugin-you-add-not-a-starter-you-copy" style="--i: 2;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">Not a starter</p>

## A plugin you add, not a starter you copy

<p class="lead">Baseline handles the infrastructure. Focus on the templates, CSS and components that make your site yours.</p>

</hgroup>

<div class="columns">

<article class="card">

### A starter

- You copy it once, at the start.
- Your site drifts away from it.
- Its fixes never reach you.
- Its structure becomes yours to maintain.

</article>

<article class="card card--accent">

### Baseline

- You install it like any Eleventy plugin.
- Improvements arrive with `npm update`.
- Your templates, CSS and components stay yours.
- It works with a site you already have.

</article>

</div>

</div>

</section>

<section class="section what-you-get" aria-labelledby="the-parts-every-eleventy-project-ends-up-building" style="--i: 3;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">What you get</p>

## The parts every Eleventy project ends up building

<p class="lead">Eleventy leaves these decisions to you. Baseline has made them.</p>

</hgroup>

<div class="grid">

<article class="card">

### SEO and structured data

`<baseline-head>` writes the canonical link, Open Graph, Twitter Cards and JSON-LD from one settings file, with per-page overrides.

[[head | Read the docs →]] {.link-line}

</article>

<article class="card">

### Asset pipeline

`index.css` through PostCSS, `index.js` through esbuild. One entry point per folder.

[[assets | Read the docs →]] {.link-line}

</article>

<article class="card">

### Images

An image shortcode: one line becomes a `<picture>` in AVIF, WebP and JPEG at five widths, lazy-loaded.

[[image-shortcode | Read the docs →]] {.link-line}

</article>

<article class="card">

### Multilingual

Per-language collections, translation mapping, hreflang and i18n filters, by folder.

[[multilang | Read the docs →]] {.link-line}

</article>

<article class="card">

### Sitemaps

`/sitemap.xml` from your built pages, per language when multilingual. Noindex pages stay out.

[[sitemap | Read the docs →]] {.link-line}

</article>

<article class="card">

### One content graph

Backlinks, breadcrumbs and wikilinks that survive a folder move, from one graph built after render.

[[content-graph | Read the docs →]] {.link-line}

</article>

</div>

</div>

</section>

<section class="section existing-site" aria-labelledby="add-baseline-to-the-eleventy-site-you-already-have" style="--i: 4;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">Already have a site?</p>

## Add Baseline to the Eleventy site you already have

<p class="lead">Baseline goes into any Eleventy site, including the one you already have. Install the plugin and register it in your config:</p>

</hgroup>

<div class="install">

```bash
npm install @apleasantview/eleventy-plugin-baseline
```

</div>

</div>

<div class="guides">

<article class="card card--link">

### [[integrate-eleventy-base-blog | Eleventy Base Blog →]]

Integration guide for the official starter blog.

</article>

<article class="card card--link">

### [[integrate-eleventy-excellent | Eleventy Excellent →]]

Integration guide for the community starter.

</article>

</div>

</div>

</section>

<section class="section built-in-the-open" aria-labelledby="the-site-youre-reading-runs-on-baseline" style="--i: 5;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">Built in the open</p>

## The site you're reading runs on Baseline

<p class="lead">View source. Browse the repo. Run it locally.</p>

</hgroup>

Tables of contents come from the rendered HTML. "Linked from" footers and structured data in the head come from the content graph.

[Browse the repo on GitHub →](https://github.com/apleasantview/eleventy-plugin-baseline) {.link-line}

</div>

<div class="columns">

<div class="column">

### Open source

MIT-licensed and free. Questions about Eleventy itself? Join the [Eleventy Discord](https://www.11ty.dev/blog/discord/). Found a bug? If the docs and Baseline disagree, the docs are probably wrong.

[Open an issue →](https://github.com/apleasantview/eleventy-plugin-baseline/issues) {.link-line}

</div>

<div class="column">

### Rolling releases

Releases are continuous, marked `0.1.0-next.X`. Breaking changes come with the line to change, in the release notes. Pin a version for serious work.

[Release notes →](/release-notes/) {.link-line}

</div>

<div class="column">

### The studio behind it

Baseline is developed by [a pleasant view](https://www.apleasantview.com/), a small web studio in Amsterdam. Its client sites and internal projects run on it, so it gets fixed when they need it.

[[commercial-support | Commercial support →]] {.link-line}

</div>

</div>

</div>

</section>
