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

<div class="reveal-stagger u-flow">

<div class="c-breadcrumbs" style="--i: 1;"><a href="/release-notes/">v{{ _baseline.version }} uitgebracht</a></div>

<div class="u-flow" style="--i: 1;">

# Het build framework voor Eleventy-sites.

{{ settings.languages[lang].tagline }} {style="--flow-space-heading:0.5em"}

Assets, afbeeldingen, head-tags, gestructureerde data, talen en sitemaps, beslist en op elkaar afgestemd. Een framework in wat het beslist, een plugin in hoe het installeert.

Nieuw met Eleventy? Begin met het [[introduction | introductiehoofdstuk]], of start een nieuwe site met één commando:

```bash
npm create eleventy-baseline my-site
```

Het maakt de site die de [[quickstart | quickstart]] doorloopt, dus elk bestand dat het aanmaakt wordt daar uitgelegd.

Liever bouwen dan lezen? De [[tutorial | tutorial]] gaat van een lege map naar een site in twee talen. Waar hij eindigt, dat zijn de templates `simple` en `multilingual`.

Onder de motorkap: [Eleventy](https://www.11ty.dev/) · [[image-shortcode | eleventy-img]] · [[content-helpers | Markdown]] · [[globals | Nunjucks]] · [[assets-pipeline | PostCSS]] · [[assets | esbuild]]

</div>

---

<div class="u-flow" style="--i: 2;">

## Een plugin die je toevoegt, geen starter die je kopieert

Baseline is de infrastructuur onder je Eleventy-site, geen starter erbovenop. Je schrijft je eigen templates, CSS en componenten, in plaats van weg te drijven van die van een starter.

Verbeteringen komen binnen met `npm update`, in plaats van fixes die je nooit bereiken.

**Met Baseline,**

- installeer je het zoals elke Eleventy-plugin.
- werkt het met sites die je al hebt.

</div>

---

<div class="u-flow" style="--i: 3;">

## De onderdelen die elk Eleventy-project uiteindelijk bouwt

Eleventy laat die beslissingen aan jou over. Baseline heeft ze genomen.

- **SEO en gestructureerde data.** `<baseline-head>` schrijft de canonical link, Open Graph, Twitter Cards en JSON-LD vanuit één instellingenbestand, met overrides per pagina.
- **Afbeeldingen.** Een `image`-shortcode: één regel wordt een `<picture>` in AVIF, WebP en JPEG op vijf breedtes, lazy-loaded.
- **Asset pipeline.** `index.css` via PostCSS, `index.js` via esbuild. Eén entry point per map.
- **Meertaligheid.** Collecties per taal, vertaalkoppelingen, hreflang en i18n-filters, per map.
- **Sitemaps.** `/sitemap.xml` uit je gebouwde pagina's, per taal als de site meertalig is. Noindex-pagina's blijven erbuiten.
- **Eén content graph.** Backlinks, breadcrumbs en wikilinks die het verplaatsen van een map overleven, uit één graph die na het renderen wordt gebouwd.

</div>

---

<div class="u-flow" style="--i: 4;">

## Voeg Baseline toe aan de Eleventy-site die je al hebt

Werkt ook met bestaande projecten. Installeer de plugin en registreer hem in je config:

```bash
npm install @apleasantview/eleventy-plugin-baseline
```

De [[integrations | integratiegidsen]] behandelen Eleventy Base Blog en Eleventy Excellent.

</div>

---

<div class="u-flow" style="--i: 5;">

## In het openbaar gebouwd

De site die je nu leest draait op Baseline. Inhoudsopgaven komen uit de gerenderde HTML. De "Linked from"-footers en de gestructureerde data in de head komen uit de content graph. Bekijk de broncode, blader door de repo, draai het lokaal. [[about:nl | Lees het langere verhaal erachter]].

Baseline komt uit [a pleasant view](https://www.apleasantview.com), een kleine webstudio in Amsterdam. De klantsites en eigen projecten van de studio draaien erop, dus het wordt gerepareerd zodra zij dat nodig hebben.

Releases verschijnen doorlopend, gemarkeerd als `0.1.0-next.X`. Breaking changes komen met de regel die je moet aanpassen, in de [release notes](/release-notes/). Pin een versie voor serieus werk.

</div>

---

<div class="u-flow" style="--i: 6;">

## Open source

MIT-gelicentieerd, gratis en onderhouden door [a pleasant view](https://www.apleasantview.com).

Vragen over Eleventy zelf? Kom naar de [Eleventy Discord](https://www.11ty.dev/blog/discord/).

[[commercial-support:nl | Commerciële ondersteuning]] krijg je rechtstreeks van de maintainer.

Een bug gevonden? [Open een issue](https://github.com/apleasantview/eleventy-plugin-baseline/issues). Als de docs en Baseline het oneens zijn, kloppen de docs waarschijnlijk niet.

</div>

</div>
