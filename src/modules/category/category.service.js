import { ResData } from "../../lib/resData.js";
import { validator } from "../../lib/validator.js";
import { createCategoryDto } from "./dto/create-category.dto.js";
import { updateCategoryDto } from "./dto/update-category.dto.js";
import { CustomError } from "../../lib/customError.js";
import { CategoryModel } from "./category.entity.js";
import { ProductModel } from "../product/product.entity.js";

class CategoryService {
  #repository;
  constructor(repository) {
    this.#repository = repository;
  }
  async create(data) {
    const value = validator(createCategoryDto, data);
    const newCategory = await this.#repository.create({
      name: value.name,
      description: value.description,
    });
    const response = new ResData(
      201,
      "Category created successfully",
      newCategory
    );
    return response;
  }
  async getAll() {
    const categories = await this.#repository.find();
    const response = new ResData(
      200,
      "Categories retrieved successfully",
      categories
    );
    return response;
  }
  async getById(id) {
    const category = await this.#repository.findById(id);
    if (!category) {
      throw new CustomError(404, "Category not found");
    }
    const response = new ResData(
      200,
      "Category retrieved successfully",
      category
    );
    return response;
  }
  async update(id, data) {
    const value = validator(updateCategoryDto, data);
    const updatedCategory = await this.#repository.findByIdAndUpdate(
      id,
      {
        name: value.name,
        description: value.description,
      },
      { new: true }
    );
    if (!updatedCategory) {
      throw new CustomError(404, "Category not found");
    }
    const response = new ResData(
      200,
      "Category updated successfully",
      updatedCategory
    );
    return response;
  }
  async delete(id) {
    const deletedCategory = await this.#repository.findByIdAndDelete(id);
    if (!deletedCategory) {
      throw new CustomError(404, "Category not found");
    }
    if (!deletedCategory) {
      throw new CustomError(404, "Category not found");
    }
    const response = new ResData(
      200,
      "Category deleted successfully",
      deletedCategory
    );
    return response;
  }
  async getCategoryProducts(categoryId) {
    const category = await this.#repository.findById(categoryId);
    if (!category) {
      throw new CustomError(404, "Category not found");
    }
    const products = await ProductModel.find({ category_id: categoryId });
    const response = new ResData(
      200,
      "Category products retrieved successfully",
      products
    );
    return response;
  }
  async getCategoryStats(categoryId) {
    const category = await this.#repository.findById(categoryId);
    if (!category) {
      throw new CustomError(404, "Category not found");
    }
    const productCount = await ProductModel.countDocuments({
      category_id: categoryId,
    });
    const response = new ResData(200, "Category stats retrieved successfully", {
      productCount,
    });
    return response;
  }
  async getAllStats() {
    const totalCategories = await this.#repository.countDocuments();
    const response = new ResData(
      200,
      "All category stats retrieved successfully",
      {
        totalCategories,
      }
    );
    return response;
  }
}

const categoryService = new CategoryService(CategoryModel);
export { categoryService };
