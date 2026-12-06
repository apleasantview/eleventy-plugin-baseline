---
title: 'Eleventy Baseline'
slug: 'home'
description: 'Eleventy Baseline is een build framework voor Eleventy. Assets, head-tags, sitemaps en gestructureerde data, klaar bij de eerste build.'
date: 2026-05-17
seo:
  title: 'Eleventy Baseline: een build framework voor Eleventy'
permalink: '/nl/'
translationKey: homepage
layout: 'layouts/home.njk'
---

<section class="section hero" style="--i: 1;">

<div class="section-inner">

<div class="copy">

<p class="release-pill"><a href="/release-notes/">v{{ _baseline.version }} uitgebracht →</a></p>

# Het build framework voor Eleventy-sites.

<p class="lead">{{ settings.languages[lang].tagline }}</p>

Assets, afbeeldingen, head-tags, gestructureerde data, talen en sitemaps, beslist en op elkaar afgestemd. Een framework in wat het beslist, een plugin in hoe het installeert.

<div class="ctas">

[[quickstart | Aan de slag]] [[integrations | Toevoegen aan een bestaande site]]

</div>

<div class="install">

```bash
npm create eleventy-baseline my-site
```

</div>

</div>

<div class="hero-illustration">{% include "illustrations/hero.svg" %}</div>

</div>

</section>

<section class="section starter-vs-plugin" aria-labelledby="een-plugin-die-je-toevoegt-geen-starter-die-je-kopieert" style="--i: 2;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">Geen starter</p>

## Een plugin die je toevoegt, geen starter die je kopieert

<p class="lead">Baseline regelt de infrastructuur. Jij richt je op de templates, CSS en componenten die je site van jou maken.</p>

</hgroup>

<div class="columns">

<article class="card">

### Een starter

- Je kopieert hem één keer, aan het begin.
- Je site drijft er steeds verder van af.
- Zijn fixes bereiken je nooit.
- Zijn structuur moet je zelf onderhouden.

</article>

<article class="card card--accent">

### Baseline

- Je installeert het zoals elke Eleventy-plugin.
- Verbeteringen komen binnen met `npm update`.
- Je templates, CSS en componenten blijven van jou.
- Het werkt met een site die je al hebt.

</article>

</div>

</div>

</section>

<section class="section what-you-get" aria-labelledby="de-onderdelen-die-elk-eleventy-project-uiteindelijk-bouwt" style="--i: 3;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">Wat je krijgt</p>

## De onderdelen die elk Eleventy-project uiteindelijk bouwt

<p class="lead">Eleventy laat die beslissingen aan jou over. Baseline heeft ze genomen.</p>

</hgroup>

<div class="grid">

<article class="card">

### SEO en gestructureerde data

`<baseline-head>` schrijft de canonical link, Open Graph, Twitter Cards en JSON-LD vanuit één instellingenbestand, met overrides per pagina.

[[head | Lees de docs →]] {.link-line}

</article>

<article class="card">

### Asset pipeline

`index.css` via PostCSS, `index.js` via esbuild. Eén entry point per map.

[[assets | Lees de docs →]] {.link-line}

</article>

<article class="card">

### Afbeeldingen

Een image-shortcode: één regel wordt een `<picture>` in AVIF, WebP en JPEG op vijf breedtes, lazy-loaded.

[[image-shortcode | Lees de docs →]] {.link-line}

</article>

<article class="card">

### Meertaligheid

Collecties per taal, vertaalkoppelingen, hreflang en i18n-filters, per map.

[[multilang | Lees de docs →]] {.link-line}

</article>

<article class="card">

### Sitemaps

`/sitemap.xml` uit je gebouwde pagina's, per taal als de site meertalig is. Noindex-pagina's blijven erbuiten.

[[sitemap | Lees de docs →]] {.link-line}

</article>

<article class="card">

### Eén content graph

Backlinks, breadcrumbs en wikilinks die het verplaatsen van een map overleven, uit één graph die na het renderen wordt gebouwd.

[[content-graph | Lees de docs →]] {.link-line}

</article>

</div>

</div>

</section>

<section class="section existing-site" aria-labelledby="voeg-baseline-toe-aan-de-eleventy-site-die-je-al-hebt" style="--i: 4;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">Heb je al een site?</p>

## Voeg Baseline toe aan de Eleventy-site die je al hebt

<p class="lead">Baseline past in elke Eleventy-site, ook in de site die je al hebt. Installeer de plugin en registreer hem in je config:</p>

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

Integratiegids voor de officiële starter-blog.

</article>

<article class="card card--link">

### [[integrate-eleventy-excellent | Eleventy Excellent →]]

Integratiegids voor de community-starter.

</article>

</div>

</div>

</section>

<section class="section built-in-the-open" aria-labelledby="de-site-die-je-nu-leest-draait-op-baseline" style="--i: 5;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">In het openbaar gebouwd</p>

## De site die je nu leest draait op Baseline

<p class="lead">Bekijk de broncode. Blader door de repo. Draai het lokaal.</p>

</hgroup>

Inhoudsopgaven komen uit de gerenderde HTML. De "Linked from"-footers en de gestructureerde data in de head komen uit de content graph.

[Bekijk de repo op GitHub →](https://github.com/apleasantview/eleventy-plugin-baseline) {.link-line}

</div>

<div class="columns">

<div class="column">

### Open source

MIT-gelicentieerd en gratis. Vragen over Eleventy zelf? Kom naar de [Eleventy Discord](https://www.11ty.dev/blog/discord/). Een bug gevonden? Als de docs en Baseline het oneens zijn, kloppen de docs waarschijnlijk niet.

[Open een issue →](https://github.com/apleasantview/eleventy-plugin-baseline/issues) {.link-line}

</div>

<div class="column">

### Doorlopende releases

Releases verschijnen doorlopend, gemarkeerd als `0.1.0-next.X`. Breaking changes komen met de regel die je moet aanpassen, in de release notes. Pin een versie voor serieus werk.

[Release notes →](/release-notes/) {.link-line}

</div>

<div class="column">

### De studio erachter

Baseline wordt ontwikkeld door [a pleasant view](https://www.apleasantview.com/), een kleine webstudio in Amsterdam. De klantsites en eigen projecten van de studio draaien erop, dus het wordt gerepareerd zodra zij dat nodig hebben.

[[commercial-support:nl | Commerciële ondersteuning →]] {.link-line}

</div>

</div>

</div>

</section>
