Exercices Auth

AUTH

URL: **localhost:3000/admin/add**

- Formulaire envoyé au onSubmit event.

- Contient les champs suivant:
  
  - email: STRING
  
  - password: STRING,

- Au click sur le button type submit, envoyer les données du formulaire via un call API (**POST**)**`/api/auth/login`**

- Une fois le call éffectué rediriger automatiquement l'utilisateur vers la page **localhost:3000/admin**
