# Article Exercice

Créer une page Article :

   - Doit afficher toutes la liste des articles;

API (**GET**) vers **`${process.env.NEXT_PUBLIC_API_URL}/articles`

```
{
    "articles": [
        {
            "id": "ab511cdc-5382-495a-b70c-2021b95f494b",
            "description": "Beautiful",
            "authors": "Jordan",
            "createdAt": "2025-11-12T10:17:00.850Z",
            "updatedAt": "2025-11-12T10:17:00.850Z"
        }
    ],
    "count": 1
}
```

-   invalidation toutes les 10 minutes  (ISR)

Créer une page Add Article:

- Un form (input : author / description )

- une action dans un dossier / fichier séparé

- récupérer les informations du form dans l'action

- envoyé à l'api API (**POST**) vers **`${process.env.NEXT_PUBLIC_API_URL}/articles`

- redirect to /articles page
