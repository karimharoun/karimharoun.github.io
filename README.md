# Karim Haroun

Site Jekyll pour GitHub Pages. Les pages conservent leurs URL en `.html`.
La branche de publication peut utiliser le moteur Jekyll de GitHub Pages sans plugin supplémentaire.

## Aperçu local

Avec Ruby et Bundler, depuis la racine du dépôt, exécuter

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Ouvrir [localhost:4000](http://localhost:4000/). La commande
`bundle exec jekyll build --safe` produit le site dans `_site/`.

## Modifier le contenu

- **About** — `index.html` contient le portrait, les liens, le sous-titre, l’annonce de la rubrique news et les paragraphes de présentation.
  Le champ `research_figure` indique le SVG affiché sous Research et `research_figure_pdf` le PDF qui s’ouvre au clic.
  Pour modifier le schéma, remplace le PDF et son export SVG dans `assets/files/`. Si tu les renommes, mets à jour les deux chemins dans `index.html`.
- **Research** — Les quatre billets et leur sommaire se trouvent dans `research.html`. Le schéma d’ouverture reprend celui de l’accueil.
  Dans chaque appel à `research-figure.html`, laisse `image=""` pour afficher le cadre ou indique un chemin comme `image="/assets/files/schema.svg"` et ajoute `alt="Description du schéma"`. Le champ `caption` contient la légende.
  Les textes Bio et Research de l’accueil restent dans `_includes/background.html` et `_includes/interests.html`.
- **Resume** — `_data/cv.yml` regroupe le CV.
- **Teaching** — `_data/courses.yml` définit les titres et l'ordre. Chaque cours possède un fichier dans `_includes/courses/` dont le nom correspond au champ `slug`.
- **Publications** — Dans `_data/publications.yml`, utiliser `selected: true` pour afficher une référence sur l'accueil. Les entrées sont regroupées par année dans l'ordre du fichier. Le champ `figure` accepte le chemin d’une illustration. Avec `figure: null` ou sans ce champ, un cadre avec une icône apparaît. Avec `figure: false` (sans guillemets), le cadre et l’icône disparaissent et le texte reste à la même place.
- **Contact** — L’adresse affichée sous la photo et sur la carte se trouve dans `_includes/office.html`. Les coordonnées du repère et le formulaire sont dans `contact.html`. La carte Leaflet et l'intégration EmailJS sont dans `assets/js/contact.js`. Elles nécessitent une connexion réseau.
  Le champ `recipient` de `contact.html` définit le lien direct et le paramètre `to_email`.
  Vérifier aussi le champ **To Email** du modèle EmailJS `template_mv43pa9` dans le tableau de bord.
  Pour limiter les envois à cette boîte, y saisir l’adresse fixe du destinataire.

## Figures des publications

Dans `_data/publications.yml`, indique le chemin local de la figure à partir de la racine du site, par exemple

```yaml
  figure: /assets/publication_figures/scm_figure.pdf
```

Le champ `pdf` reste réservé à l’article. Un PNG, JPG, WebP ou SVG s’affiche directement.
Pour les figures PDF, installe une fois le convertisseur avec Python 3 et une version récente de pip depuis la racine du dépôt.

```sh
python3 -m pip install --target vendor/pdf-tools PyMuPDF==1.26.5
```

Lance `bundle exec jekyll serve` ou `bundle exec jekyll build` sans `--safe`.
Jekyll génère un aperçu de la première page à côté du PDF et le régénère quand le PDF change.
Un clic sur l’aperçu ouvre le PDF original.

Ajoute les fichiers `*.pdf.svg` générés au même commit que les PDF et le YAML.
GitHub Pages et les builds locaux avec `--safe` utilisent ces aperçus sans lancer le convertisseur.
Si un aperçu manque, le site affiche un lien vers la figure.

## Crédits

Adaptation du thème [al-folio](https://github.com/alshedivat/al-folio) de Maruan Al-Shedivat
à partir de la [version de Vaisakh Shaj](https://github.com/vaisakh-shaj/vaisakh-shaj.github.io/tree/733dbd9b621a4faabc26e4f2c520635a8d968685).
La [licence MIT](LICENSE) du thème est conservée. Les gabarits et styles ont été adaptés pour les six pages.

La police Roboto est distribuée sous [licence OFL](assets/fonts/LICENSE.txt).
Les icônes SVG de [Font Awesome Free 6.4](https://fontawesome.com/) sont sous [licence CC BY 4.0](assets/fontawesome-license.txt).
Leur couleur utilise `currentColor` pour suivre le thème.
