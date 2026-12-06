---
title: 'Eleventy Baseline'
slug: 'home'
description: 'Eleventy Baseline est un build framework pour Eleventy. Assets, balises head, sitemaps et données structurées, prêts dès le premier build.'
date: 2026-05-17
seo:
  title: 'Eleventy Baseline : un framework de build pour Eleventy'
permalink: '/fr/'
translationKey: homepage
layout: 'layouts/home.njk'
---

<section class="section hero" style="--i: 1;">

<div class="section-inner">

<div class="copy">

<p class="release-pill"><a href="/release-notes/">v{{ _baseline.version }} est sortie →</a></p>

# Le build framework pour les sites Eleventy.

<p class="lead">{{ settings.languages[lang].tagline }}</p>

Assets, images, balises head, données structurées, langues et sitemaps, décidés et assemblés. Un framework par ce qu'il décide, un plugin par sa façon de s'installer.

<div class="ctas">

[[quickstart | Commencer]] [[integrations | Ajouter à un site existant]]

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

<section class="section starter-vs-plugin" aria-labelledby="un-plugin-que-vous-ajoutez-pas-un-starter-que-vous-copiez" style="--i: 2;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">Pas un starter</p>

## Un plugin que vous ajoutez, pas un starter que vous copiez

<p class="lead">Baseline s'occupe de l'infrastructure. Concentrez-vous sur les templates, le CSS et les composants qui font de votre site le vôtre.</p>

</hgroup>

<div class="columns">

<article class="card">

### Un starter

- Vous le copiez une fois, au départ.
- Votre site s'en éloigne peu à peu.
- Ses correctifs ne vous parviennent jamais.
- Sa structure, c'est à vous de la maintenir.

</article>

<article class="card card--accent">

### Baseline

- Vous l'installez comme n'importe quel plugin Eleventy.
- Les améliorations arrivent avec `npm update`.
- Vos templates, votre CSS et vos composants restent les vôtres.
- Il fonctionne avec un site que vous avez déjà.

</article>

</div>

</div>

</section>

<section class="section what-you-get" aria-labelledby="ce-que-chaque-projet-eleventy-finit-par-construire" style="--i: 3;">

<div class="section-inner">

<hgroup class="intro">

<p class="label">Ce que vous obtenez</p>

## Ce que chaque projet Eleventy finit par construire

<p class="lead">Eleventy vous laisse ces décisions. Baseline les a prises.</p>

</hgroup>

<div class="grid">

<article class="card">

### SEO et données structurées

`<baseline-head>` écrit le lien canonique, Open Graph, les Twitter Cards et le JSON-LD à partir d'un seul fichier de réglages, avec des surcharges par page.

[[head | Lire la doc →]] {.link-line}

</article>

<article class="card">

### Pipeline d'assets

`index.css` via PostCSS, `index.js` via esbuild. Un point d'entrée par dossier.

[[assets | Lire la doc →]] {.link-line}

</article>

<article class="card">

### Images

Un shortcode d'image : une ligne devient un `<picture>` en AVIF, WebP et JPEG à cinq largeurs, en lazy-loading.

[[image-shortcode | Lire la doc →]] {.link-line}

</article>

<article class="card">

### Multilingue

Collections par langue, correspondance des traductions, hreflang et filtres i18n, par dossier.

[[multilang | Lire la doc →]] {.link-line}

</article>

<article class="card">

### Sitemaps

`/sitemap.xml` à partir de vos pages construites, une par langue en multilingue. Les pages noindex en restent exclues.

[[sitemap | Lire la doc →]] {.link-line}

</article>

<article class="card">

### Un seul graphe de contenu

Backlinks, fils d'Ariane et wikilinks qui survivent au déplacement d'un dossier, à partir d'un seul graphe construit après le rendu.

[[content-graph | Lire la doc →]] {.link-line}

</article>

</div>

</div>

</section>

<section class="section existing-site" aria-labelledby="ajoutez-baseline-au-site-eleventy-que-vous-avez-deja" style="--i: 4;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">Vous avez déjà un site ?</p>

## Ajoutez Baseline au site Eleventy que vous avez déjà

<p class="lead">Baseline s'intègre à n'importe quel site Eleventy, y compris celui que vous avez déjà. Installez le plugin et enregistrez-le dans votre configuration :</p>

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

Guide d'intégration pour le blog starter officiel.

</article>

<article class="card card--link">

### [[integrate-eleventy-excellent | Eleventy Excellent →]]

Guide d'intégration pour le starter de la communauté.

</article>

</div>

</div>

</section>

<section class="section built-in-the-open" aria-labelledby="le-site-que-vous-lisez-tourne-sur-baseline" style="--i: 5;">

<div class="section-inner">

<div class="intro">

<hgroup>

<p class="label">Construit au grand jour</p>

## Le site que vous lisez tourne sur Baseline

<p class="lead">Regardez le code source. Parcourez le dépôt. Lancez-le en local.</p>

</hgroup>

Les tables des matières sont construites à partir du HTML rendu. Les pieds de page "Linked from" et les données structurées dans le `head` viennent du graphe de contenu.

[Parcourir le dépôt sur GitHub →](https://github.com/apleasantview/eleventy-plugin-baseline) {.link-line}

</div>

<div class="columns">

<div class="column">

### Open source

Sous licence MIT et gratuit. Des questions sur Eleventy lui-même ? Rejoignez le [Discord d'Eleventy](https://www.11ty.dev/blog/discord/). Un bug ? Si la documentation et Baseline ne sont pas d'accord, c'est probablement la documentation qui a tort.

[Ouvrir une issue →](https://github.com/apleasantview/eleventy-plugin-baseline/issues) {.link-line}

</div>

<div class="column">

### Des versions en continu

Les versions sortent en continu, étiquetées `0.1.0-next.X`. Les changements cassants arrivent avec la ligne à modifier, dans les notes de version. Épinglez une version pour un travail sérieux.

[Notes de version →](/release-notes/) {.link-line}

</div>

<div class="column">

### Le studio derrière

Baseline est développé par [a pleasant view](https://www.apleasantview.com/), un petit studio web à Amsterdam. Les sites de ses clients et ses projets internes tournent dessus, alors il est corrigé dès qu'ils en ont besoin.

[[commercial-support:fr | Support commercial →]] {.link-line}

</div>

</div>

</div>

</section>
