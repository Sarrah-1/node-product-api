import { productService } from '../services/product.service.js';

export const productController = {

  getAll: async (req, res, next) => {
    try {
      const products = await productService.getAllProducts();

      res.status(200).json({
        success: true,
        count: products.length,
        data: products
      });
    } catch (error) {
      next(error);
    }
  },

  // GET : Récupérer un produit par ID
  getById: async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const product = await productService.getProductById(id);

      res.status(200).json({
        success: true,
        data: product
      });
    } catch (error) {
      next(error);
    }
  },

  // POST : Créer un produit
  create: async (req, res, next) => {
    try {
      const { name, price, stock } = req.body;

      const newProduct = await productService.createProduct({
        name, price, stock
      });

      res.status(201).json({
        success: true,
        message: 'Produit créé avec succès',
        data: newProduct
      });
    } catch (error) {
      next(error);
    }
  },

  // PUT : Modifier entièrement un produit
  update: async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const { name, price, stock } = req.body;

      const updatedProduct = await productService.updateProduct(id, {
        name, price, stock
      });

      res.status(200).json({
        success: true,
        message: 'Produit mis à jour avec succès',
        data: updatedProduct
      });
    } catch (error) {
      next(error);
    }
  },

  // PATCH : Modifier partiellement un produit
  patch: async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const existing = await productService.getProductById(id);
      const updatedData = { ...existing };

      for (const field of ['name', 'price', 'stock']) {
        if (field in req.body) {
          updatedData[field] = req.body[field];
        }
      }

      const updatedProduct = await productService.updateProduct(id, updatedData);

      res.status(200).json({
        success: true,
        message: 'Produit modifié partiellement avec succès',
        data: updatedProduct
      });
    } catch (error) {
      next(error);
    }
  },

  // DELETE : Supprimer un produit
  remove: async (req, res, next) => {
    try {
      const id = Number(req.params.id);

      await productService.deleteProduct(id);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
};