import express from 'express';
import dotenv from 'dotenv';
import fs from 'node:fs';
import swaggerUi from 'swagger-ui-express';

import { errorHandler } from './middlewares/error.middleware.js';
import productRoutes from './routes/product.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Génération de la documentation Swagger
const swaggerFile = new URL(
  './docs/swagger-output.json',
  import.meta.url
);

await import('../swagger.js');

// Chargement de la documentation JSON
const swaggerDocument = JSON.parse(
  fs.readFileSync(swaggerFile, 'utf8')
);

// Middleware JSON
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: "Bienvenue sur l'API REST Product - LAB 5"
  });
});

// Routes des produits
app.use('/api/products', productRoutes);

// Documentation OpenAPI au format JSON
app.get('/api-docs.json', (req, res) => {
  res.json(swaggerDocument);
});

// Interface Swagger UI
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

// Gestion des routes inconnues
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route non trouvée'
    }
  });
});

// Gestion des erreurs
app.use(errorHandler);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});