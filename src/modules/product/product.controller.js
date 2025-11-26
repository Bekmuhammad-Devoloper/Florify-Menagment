import { productService } from "./product.service.js";
import { validMongoID } from "../../lib/validMongoID.js";

class ProductController {
  #productService;
  constructor() {
    this.#productService = productService;
  }
  async create(req, res, next) {
    try {
      const productData = req.body;
      const newProduct = await this.#productService.create(productData);
      res.status(201).json(newProduct);
    } catch (error) {
      next(error);
    }
  }
  async findAll(req, res, next) {
    try {
      const products = await this.#productService.getAll();
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }
  async findOne(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const product = await this.#productService.getById(id);
      res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const productData = req.body;
      const updatedProduct = await this.#productService.update(id, productData);
      res.status(200).json(updatedProduct);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const deletedProduct = await this.#productService.delete(id);
      res.status(200).json(deletedProduct);
    } catch (error) {
      next(error);
    }
  }
  async findByCategory(req, res, next) {
    try {
      const { categoryId } = req.params;
      validMongoID(categoryId);
      const products = await this.#productService.getProductCategory(
        categoryId
      );
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }
  async getProductLowStock(req, res, next) {
    try {
      const threshold = req.query.threshold || 10; // Default threshold is 10
      const products = await this.#productService.getProductLowStock(threshold);
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }
  async getProductSearch(req, res, next) {
    try {
      const { query } = req.query;
      const products = await this.#productService.searchProducts(query);
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }
  async getProductStats(req, res, next) {
    try {
      const stats = await this.#productService.getStats();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async getProductSalesman(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const salesman = await this.#productService.getProductSalesman(id);
      res.status(200).json(salesman);
    } catch (error) {
      next(error);
    }
  }
}

const productController = new ProductController();

export { productController };
