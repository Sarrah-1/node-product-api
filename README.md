# LAB 5 — Product API REST CRUD

![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-API-000000?logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI%203.0-85EA2D?logo=swagger&logoColor=black)

## 1. Présentation du projet

Ce projet a été réalisé dans le cadre du LAB 5. Il consiste à développer une API REST permettant de gérer des produits avec Node.js et Express.js, en adoptant une architecture en couches.

L'API propose les opérations CRUD (Create, Read, Update, Delete), la validation des données, la gestion centralisée des erreurs et une documentation interactive Swagger/OpenAPI.

> Les produits sont stockés dans un tableau JavaScript en mémoire. Les modifications sont perdues au redémarrage du serveur.

## 3. Architecture du projet

```text
node-product-api/
├── src/
│   ├── controllers/
│   │   └── product.controller.js
│   ├── docs/
│   │   └── swagger-output.json
│   ├── middlewares/
│   │   ├── validator.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   └── product.model.js
│   ├── repositories/
│   │   └── product.repository.js
│   ├── routes/
│   │   └── product.routes.js
│   ├── services/
│   │   └── product.service.js
│   └── server.js
├── images/
├── .gitignore
├── package.json
├── package-lock.json
├── swagger.js
└── README.md
```

```mermaid
flowchart TD
    A[Client HTTP] --> B[Routes Express]
    B --> C[Middleware de validation]
    C --> D[Controller]
    D --> E[Service]
    E --> F[Model Product]
    E --> G[Repository]
    G --> H[(Tableau en mémoire)]
    D -. next error .-> I[Middleware de gestion des erreurs]
    I --> A
```

| Couche | Responsabilité |
|---|---|
| Model | Structure et validation des produits |
| Repository | Accès aux données et opérations CRUD |
| Service | Logique métier et vérification de l'existence des produits |
| Controller | Traitement des requêtes et réponses HTTP |
| Routes | Association des URLs aux méthodes du Controller |
| Middlewares | Validation des entrées et gestion des erreurs |

## 4. Installation et exécution

Prérequis : Node.js 18 ou supérieur selon le LAB (projet configuré avec Node.js 24), npm et un terminal.

Depuis le dossier du projet :

```bash
npm install
npm run swagger
npm run dev
```

Le dossier `src/docs/` doit exister pour accueillir le fichier de documentation généré. Le serveur est accessible sur le port 3000 par défaut.

| Adresse | Description |
|---|---|
| http://localhost:3000/ | Route de bienvenue |
| http://localhost:3000/api/products | Liste des produits |
| http://localhost:3000/api-docs | Interface Swagger UI |
| http://localhost:3000/api-docs.json | Documentation OpenAPI au format JSON |

Autres commandes : `npm start` pour démarrer normalement et `npm run swagger` pour régénérer la documentation.

## 5. Endpoints REST

| Méthode | Endpoint | Description | Succès attendu |
|---|---|---|---|
| GET | `/api/products` | Récupérer tous les produits | 200 |
| GET | `/api/products/:id` | Récupérer un produit | 200 |
| POST | `/api/products` | Créer un produit | 201 |
| PUT | `/api/products/:id` | Modifier entièrement un produit | 200 |
| PATCH | `/api/products/:id` | Modifier partiellement un produit | 200 |
| DELETE | `/api/products/:id` | Supprimer un produit | 204 |

Exemple de corps JSON pour POST :

```json
{
  "name": "Tapis",
  "price": 10,
  "stock": 5
}
```

Le nom doit être non vide, le prix positif ou nul et le stock un entier positif ou nul. L'identifiant est généré par le Repository.

## 6. Captures d'écran

### 6.1. Initialisation du projet

Configuration du fichier `package.json` avec les modules ES.


### 6.2. Création de l'architecture

Organisation initiale des dossiers et des scripts npm dans Visual Studio Code.
<img width="275" height="503" alt="image" src="https://github.com/user-attachments/assets/d8f7a0a7-57bc-4874-a301-f2418960dc92" />

### 6.3. Documentation Swagger UI

Interface permettant de visualiser et de tester les endpoints de l'API.

<img width="959" height="385" alt="Capture d&#39;écran 2026-12-02 102326" src="https://github.com/user-attachments/assets/a7d0c199-458c-4c6a-a665-38f11348b66e" />

### 6.4. GET — Liste des produits

Consultation de la liste des produits (200 OK).

<img width="563" height="432" alt="Capture d&#39;écran 2026-12-02 102457" src="https://github.com/user-attachments/assets/4c7766a8-3e52-4070-98e4-d0a8220d5800" />
<img width="736" height="457" alt="Capture d&#39;écran 2026-12-02 103404" src="https://github.com/user-attachments/assets/64807fd1-8583-44f4-bd7d-3f1dd99302ca" />

### 6.5. POST — Création d'un produit

Ajout d'un nouveau produit (201 Created).


### 6.6. PUT — Modification complète

Remplacement du nom, du prix et du stock (200 OK).

<img width="563" height="426" alt="image" src="https://github.com/user-attachments/assets/7eeb0dc9-d083-4d7f-9173-0cc4b4977491" />

### 6.7. PATCH — Modification partielle

Modification du stock uniquement (200 OK).

<img width="536" height="421" alt="image" src="https://github.com/user-attachments/assets/d3a9d93d-7d8d-4c05-a726-cebd56c088f3" />

### 6.8. DELETE — Suppression d'un produit

Suppression du produit sélectionné (204 No Content).

<img width="548" height="374" alt="image" src="https://github.com/user-attachments/assets/439a0e14-8f3f-46f2-b09c-5eeccaf979d3" />

### 6.9. Validation des données et gestion des erreurs

Exemple de requête avec des données invalides (400 Bad Request).


## 7. Scénarios de test

| Test | Résultat attendu |
|---|---|
| GET `/api/products` | 200 — Liste des produits |
| GET `/api/products/2` | 200 — Produit trouvé |
| POST avec des données valides | 201 — Produit créé |
| PUT avec tous les champs valides | 200 — Produit modifié |
| PATCH avec un stock valide | 200 — Produit modifié partiellement |
| DELETE d'un produit existant | 204 — Aucun contenu |
| GET `/api/products/1abc` | 400 — Identifiant invalide |
| POST avec un prix négatif | 400 — Données invalides |
| GET `/api/products/999` | 404 — Produit introuvable |
| GET `/api/unknown` | 404 — Route non trouvée |

## 8. Conclusion

Ce LAB permet de mettre en pratique le développement d'une API REST modulaire, les opérations CRUD, la validation des entrées et la gestion des erreurs. L'intégration de Swagger facilite la documentation et les tests des endpoints.

Les perspectives d'amélioration incluent l'intégration d'une base de données persistante, l'ajout de tests automatisés et l'authentification JWT.
