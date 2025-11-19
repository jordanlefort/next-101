Exercices Products

- Afficher votre catalogue dans la page /catalogue (ajouter un index.ts dans votre dossier catalogue si pas présent);

- Utiliser getStaticProps pour passer la liste des produits;

- API_URL/products (get)

- Sur chaque card, ajouter un lien vers la page produit (/catalogue/[id]);

- Utiliser getStaticProps pour récupérer un seul produit: API_URL/products/id-du-produit (GET)

- Utiliser getStaticPath pour récupérer en amont la liste des produits et autoriser uniquement les routes avec produit existant avec getStaticPath et API_URL/products (GET)

- Transformer les pages catalogue en ISR avec un cache de 10 sec.
