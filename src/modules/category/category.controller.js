import { categoryService } from "./category.service.js";
import { validMongoID } from "../../lib/validMongoID.js";

class CategoryController {
  #categoryService;

  constructor() {
    this.#categoryService = categoryService;
  }
  async create(req, res, next) {
    try {
      const categoryData = req.body;
      const newCategory = await this.#categoryService.create(categoryData);
      res.status(201).json(newCategory);
    } catch (error) {
      next(error);
    }
  }
  async findAll(req, res, next) {
    try {
      const categories = await this.#categoryService.getAll();
      res.status(200).json(categories);
    } catch (error) {
      next(error);
    }
  }
  async findOne(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const category = await this.#categoryService.getById(id);
      res.status(200).json(category);
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const categoryData = req.body;
      const updatedCategory = await this.#categoryService.update(
        id,
        categoryData
      );
      res.status(200).json(updatedCategory);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const result = await this.#categoryService.delete(id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getCategoryProducts(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const products = await this.#categoryService.getCategoryProducts(id);
      res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }
  async getCategoryStats(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const stats = await this.#categoryService.getCategoryStats(id);
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async getAllStats(req, res, next) {
    try {
      const stats = await this.#categoryService.getAllStats();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
}

const categoryController = new CategoryController();

export { categoryController };
