# FraisMaison - Version Statique

Ce projet a été transformé en site statique. Vous pouvez maintenant ouvrir `index.html` directement dans votre navigateur sans avoir besoin d'un serveur de développement.

## Utilisation

1. Ouvrez simplement le fichier `index.html` dans votre navigateur
2. Toutes les fonctionnalités de base sont disponibles :
   - Navigation entre les sections
   - Menu mobile responsive
   - Compteur de panier (utilise localStorage)
   - Scroll fluide vers les sections

## Structure des fichiers

- `index.html` - Page d'accueil principale
- `css/style.css` - Styles du site
- `js/main.js` - JavaScript pour les interactions
- `assets/` - Images principales (hero, produits, à propos)
- `public/images/` - Images des produits individuels

## Notes

- Les fonctionnalités dynamiques (connexion, inscription, API) ont été retirées pour rendre le site entièrement statique
- Le panier utilise localStorage pour stocker les articles localement
- Tous les liens vers des pages qui n'existent pas encore (comme `panier.html`, `connexion.html`) peuvent être créés ultérieurement si nécessaire

