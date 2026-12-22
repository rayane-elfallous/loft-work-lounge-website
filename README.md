# Loft Work Lounge

Site vitrine d'un espace de coworking à Fès, en **français, anglais et arabe**.

**Voir le site :** https://loft-work-lounge.loftweb.workers.dev/

## Fonctionnalités

- **Trois langues** : 8 pages par langue (accueil, à propos, tarifs, menu, services, réservation, FAQ, contact)
- **Arabe de droite à gauche** (RTL), avec des styles adaptés
- **Responsive** : mobile, tablette et ordinateur
- **Formulaire de contact** : prépare un e-mail déjà rempli, sans serveur
- **Statut « ouvert / fermé »** calculé selon l'heure
- **Animations au défilement** avec `IntersectionObserver`

La réservation en ligne n'est pas encore disponible : la page l'annonce comme à venir.

## Technologies

- HTML, CSS et JavaScript, sans framework
- Google Fonts et Font Awesome
- Hébergement : Cloudflare Workers

## Structure

```text
├── *.html        pages en français
├── en/           pages en anglais
├── ar/           pages en arabe
├── css/          styles et ajustements responsive
├── js/main.js    menu, formulaires, statut et animations
├── images/       logo
├── img-loft/     photos
└── videos/       vidéo de présentation
```

## Lancer le site en local

Aucune installation : ouvrir `index.html` dans un navigateur, ou utiliser l'extension Live Server de VS Code.

## Auteur

[arrayaneelfallous](https://github.com/arrayaneelfallous), étudiant en ingénierie informatique
