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

<div class="reveal-stagger u-flow">

<div class="c-breadcrumbs" style="--i: 1;"><a href="/release-notes/">v{{ _baseline.version }} est sortie</a></div>

<div class="u-flow" style="--i: 1;">

# Le build framework pour les sites Eleventy.

{{ settings.languages[lang].tagline }} {style="--flow-space-heading:0.5em"}

Assets, images, balises head, données structurées, langues et sitemaps, décidés et assemblés. Un framework par ce qu'il décide, un plugin par sa façon de s'installer.

Vous débutez avec Eleventy ? Commencez par le [[introduction | chapitre d'introduction]], ou créez un nouveau site en une seule commande :

```bash
npm create eleventy-baseline my-site
```

Elle crée le site que le [[quickstart | guide de démarrage rapide]] parcourt pas à pas : chaque fichier qu'elle génère y est expliqué.

Plutôt construire que lire ? Le [[tutorial | tutoriel]] part d'un dossier vide et aboutit à un site en deux langues. Les templates `simple` et `multilingual` sont son point d'arrivée.

Sous le capot : [Eleventy](https://www.11ty.dev/) · [[image-shortcode | eleventy-img]] · [[content-helpers | Markdown]] · [[globals | Nunjucks]] · [[assets-pipeline | PostCSS]] · [[assets | esbuild]]

</div>

---

<div class="u-flow" style="--i: 2;">

## Un plugin que vous ajoutez, pas un starter que vous copiez

Baseline est l'infrastructure sous votre site Eleventy, pas un starter posé dessus. Vous écrivez vos propres templates, votre CSS et vos composants, au lieu de vous éloigner peu à peu de ceux d'un starter.

Les améliorations arrivent avec `npm update`, au lieu de correctifs qui ne vous parviennent jamais.

**Avec Baseline,**

- vous l'installez comme n'importe quel plugin Eleventy.
- il fonctionne avec les sites que vous avez déjà.

</div>

---

<div class="u-flow" style="--i: 3;">

## Ce que chaque projet Eleventy finit par construire

Eleventy vous laisse ces décisions. Baseline les a prises.

- **SEO et données structurées.** `<baseline-head>` écrit le lien canonique, Open Graph, les Twitter Cards et le JSON-LD à partir d'un seul fichier de réglages, avec des surcharges par page.
- **Images.** Un shortcode `image` : une ligne devient un `<picture>` en AVIF, WebP et JPEG à cinq largeurs, en lazy-loading.
- **Pipeline d'assets.** `index.css` via PostCSS, `index.js` via esbuild. Un point d'entrée par dossier.
- **Multilingue.** Collections par langue, correspondance des traductions, hreflang et filtres i18n, par dossier.
- **Sitemaps.** `/sitemap.xml` à partir de vos pages construites, une par langue en multilingue. Les pages noindex en restent exclues.
- **Un seul graphe de contenu.** Backlinks, fils d'Ariane et wikilinks qui survivent au déplacement d'un dossier, à partir d'un seul graphe construit après le rendu.

</div>

---

<div class="u-flow" style="--i: 4;">

## Ajoutez Baseline au site Eleventy que vous avez déjà

Fonctionne aussi avec les projets existants. Installez le plugin et enregistrez-le dans votre configuration :

```bash
npm install @apleasantview/eleventy-plugin-baseline
```

Les [[integrations | guides d'intégration]] couvrent Eleventy Base Blog et Eleventy Excellent.

</div>

---

<div class="u-flow" style="--i: 5;">

## Construit au grand jour

Le site que vous lisez tourne sur Baseline. Les tables des matières sont construites à partir du HTML rendu. Les pieds de page "Linked from" et les données structurées dans le `head` viennent du graphe de contenu. Regardez le code source, parcourez le dépôt, lancez-le en local. [[about:fr | Lisez l'histoire qui va avec]].

Baseline est né chez [a pleasant view](https://www.apleasantview.com), un petit studio web à Amsterdam. Les sites de ses clients et ses projets internes tournent dessus, alors il est corrigé dès qu'ils en ont besoin.

Les versions sortent en continu, étiquetées `0.1.0-next.X`. Les changements cassants arrivent avec la ligne à modifier, dans les [notes de version](/release-notes/). Épinglez une version pour un travail sérieux.

</div>

---

<div class="u-flow" style="--i: 6;">

## Open source

Sous licence MIT, gratuit et maintenu par [a pleasant view](https://www.apleasantview.com).

Des questions sur Eleventy lui-même ? Rejoignez le [Discord d'Eleventy](https://www.11ty.dev/blog/discord/).

Le [[commercial-support:fr | support commercial]] vient directement du mainteneur.

Un bug ? [Ouvrez une issue](https://github.com/apleasantview/eleventy-plugin-baseline/issues). Si la documentation et Baseline ne sont pas d'accord, c'est probablement la documentation qui a tort.

</div>

</div>
