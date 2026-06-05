# Books API

## Installation

```bash
npm install
npm run dev
```

## Endpoints

| Méthode | URL | Description |
|----------|------|-------------|
| GET | /api/books | Liste des livres |
| GET | /api/books/stats | Statistiques |
| GET | /api/books/:id | Un livre |
| POST | /api/books | Ajouter un livre |
| PUT | /api/books/:id | Modifier un livre |
| DELETE | /api/books/:id | Supprimer un livre |

## Query Params

| Paramètre | Description |
|------------|-------------|
| genre | Filtrer par genre |
| search | Recherche titre/auteur |
| minPrice | Prix minimum |
| maxPrice | Prix maximum |
| sort | price_asc, price_desc, title |
| inStock | true |

## Swagger

http://localhost:3000/api-docs