# MiniBlog Explorer

Application React pour parcourir des articles de blog, lire leurs commentaires,
consulter les profils des auteurs, gérer des favoris et publier un article.
Les données viennent de l'API JSONPlaceholder.

## Technologies
- React (Vite), React Router
- Hooks : useState, useEffect, useContext, hook personnalisé useFetch
- API : https://jsonplaceholder.typicode.com

## Installation
```bash
npm install
npm run dev
```

## Routes
| Route | Page |
|---|---|
| / | Accueil |
| /articles | Liste des articles + recherche |
| /articles/:id | Détail d'un article |
| /auteurs | Liste des auteurs |
| /auteurs/:id | Profil d'un auteur |
| /nouveau | Création d'un article |
| /favoris | Articles favoris |
| * | Page 404 |

## Captures d'écran
![Accueil](docs/accueil.png)
![Articles](docs/articles.png)
![Détail](docs/detail.png)
![Favoris](docs/favoris.png)

## Auteur
Youness