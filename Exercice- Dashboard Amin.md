# Exercice: Dashboard Amin

## TODO: - Dashboard / index (SSR + CSR)

- Récupérer les différents produits dans la fonction GetServerSideProps grace à un call API (**GET**) vers **`${process.env.NEXT_PUBLIC_API_URL}/products`**

```json
// example response (GET) /product:
{
    "products": [
        {
            "id": "ab511cdc-5382-495a-b70c-2021b95f494b",
            "name": "Bag",
            "description": "Beautiful",
            "price": "12",
             "category": "sneakers",
            "image_url": "https://plus.unsplash.com/premium_photo-1680392544041-d89413b561ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmFnfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            "createdAt": "2025-11-12T10:17:00.850Z",
            "updatedAt": "2025-11-12T10:17:00.850Z"
        }
    ],
    "count": 1
}
```

- **Si il n'y a aucun produit** :
  
  - Un lien rédirige vers le formulaire de création du produit avec pour url **localhost:300/admin/add**

- **Si il y'a des produits** :
  
  - Afficher les différents produits dans un tableau:
    
    - Afficher l'image, le prix, l'identifiant, la description, la date de création, la date d'édition
    
    - Il doit contenir pour chaque produit, un lien d'édition qui redirige vers un formulaire d'édition du produit avec pour url **localhost:3000/admin/edit/4aa2bb89-3fda-4532-9220-9c01cd5c6b06**
    
    - Dans le table footer afficher un lien vers le formulaire de création du produit avec pour url **localhost:3000/admin/add**
    
    - Il doit contenir pour chaque produit, un button delete :
      
      - Au clique supprimer le produit avec un call API (**DELETE**) **`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`** 
      
      - Met à jour les données du tableau en supprimant l'élément (sans refraiche necessaire) grace à une mise à jour côté client (**CSR**)

## TODO: - Dashboard / add (CSR)

URL: **localhost:3000/admin/add**

- Formulaire envoyé au onSubmit event.

- Contient les champs suivant:
  
  - name: STRING
  
  - description: STRING,
  
  - category: STRING,
  
  - price: STRING,
  
  - image_url: STRING,

- Au click sur le button type submit, envoyer les données du formulaire via un call API (**POST**)**`${process.env.NEXT_PUBLIC_API_URL}/products`**

- Une fois le call éffectué rediriger automatiquement l'utilisateur vers la page **localhost:3000/admin**

## TODO: - Dashboard / edit (SSR)

URL: **localhost:3000/admin/edit/${productId}**

- Récupérer le produit dans la fonction GetServerSideProps grace à un call API (GET) vers **`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`**

```json
// example response (GET) /product/${productId}:
{
  "id": "ab511cdc-5382-495a-b70c-2021b95f494b",
  "name": "Bag",
  "description": "Beautiful",
  "price": "12",
  "category": "sneakers",
  "image_url": "https://plus.unsplash.com/premium_photo-1680392544041-d89413b561ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmFnfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
  "createdAt": "2025-11-12T10:17:00.850Z",
  "updatedAt": "2025-11-12T10:17:00.850Z"
}
```

- Formulaire pré-remplie (defaultValue) avec les données du produit.

- Formulaire envoyé au onSubmit event.

- Contient les champs suivant:
  
  - name: STRING
  
  - category: STRING
  
  - description: STRING
  
  - price: STRING,
  
  - image_url: STRING,

- Au click sur le button type submit, envoyer les données du formulaire via un call API (**PUT**) **`${process.env.NEXT_PUBLIC_API_URL}/products`**

- Une fois le call éffectué rediriger automatiquement l'utilisateur vers la page **localhost:3000/admin**

    
