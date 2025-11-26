import { ProductModel } from "./product.entity.js";
import { updateProductDto } from "./dto/update-product.dto.js";
import { validator } from "../../lib/validator.js";
import { createProductDto } from "./dto/create-product.dto.js";
import { usersService } from "../users/users.service.js";
import { categoryService } from "../category/category.service.js";
import { ResData } from "../../lib/resData.js";
import { CustomError } from "../../lib/customError.js";

class ProductService {
  #repository;
  #userService;
  #categoryService;
  constructor(repository) {
    this.#repository = repository;
    this.#userService = usersService;
    this.#categoryService = categoryService;
  }
  async create(data) {
    const value = validator(createProductDto, data);

    const categories = await this.#categoryService.getAll();
    const salesmen = await this.#userService.getUserSalesman();
    if (
      !categories.data.find((cat) => cat._id.toString() === value.category_id)
    ) {
      throw new CustomError(
        400,
        "Invalid category_id: Category does not exist"
      );
    }
    if (
      !salesmen.data.find((sale) => sale._id.toString() === value.salesman_id)
    ) {
      throw new CustomError(
        400,
        "Invalid salesman_id: Salesman does not exist"
      );
    }

    const newProduct = await this.#repository.create({
      name: value.name,
      description: value.description,
      price: value.price,
      quantity: value.quantity,
      color: value.color,
      category_id: value.category_id,
      salesman_id: value.salesman_id,
    });
    const response = new ResData(
      201,
      "Product created successfully",
      newProduct
    );
    return response;
  }
  async getAll() {
    const products = await this.#repository.find();
    const response = new ResData(
      200,
      "Products retrieved successfully",
      products
    );
    return response;
  }
  async getById(id) {
    const product = await this.#repository.findById(id);
    if (!product) {
      throw new CustomError(404, "Product not found");
    }
    const response = new ResData(
      200,
      "Product retrieved successfully",
      product
    );
    return response;
  }
  async update(id, data) {
    const value = validator(updateProductDto, data);
    const updatedProduct = await this.#repository.findByIdAndUpdate(
      id,
      {
        name: value.name,
        description: value.description,
        price: value.price,
        category_id: value.category_id,
        salesman_id: value.salesman_id,
      },
      { new: true }
    );
    if (!updatedProduct) {
      throw new CustomError(404, "Product not found");
    }
    const response = new ResData(
      200,
      "Product updated successfully",
      updatedProduct
    );
    return response;
  }
  async delete(id) {
    const deletedProduct = await this.#repository.findByIdAndDelete(id);
    if (!deletedProduct) {
      throw new CustomError(404, "Product not found");
    }
    const response = new ResData(
      200,
      "Product deleted successfully",
      deletedProduct
    );
    return response;
  }
  async getProductCategory(categoryId) {
    await this.#categoryService.getById(categoryId);
    const products = await this.#repository.find({ category_id: categoryId });
    const response = new ResData(
      200,
      "Products by category retrieved successfully",
      products
    );
    return response;
  }
  async getProductSalesman(salesmanId) {
    await this.#userService.getById(salesmanId);
    const products = await this.#repository.find({ salesman_id: salesmanId });
    const response = new ResData(
      200,
      "Products by salesman retrieved successfully",
      products
    );
    return response;
  }
  async getProductLowStock(threshold = 10) {
    const products = await this.#repository.find({
      quantity: { $lt: Number(threshold) },
    });

    const response = new ResData(
      200,
      "Low stock products retrieved successfully",
      products
    );
    return response;
  }
  async searchProducts(keyword) {
    const regex = new RegExp(keyword, "i");
    const products = await this.#repository.find({
      $or: [{ name: regex }, { description: regex }],
    });
    if (products.length === 0) {
      throw new CustomError(404, "No products found matching the keyword");
    }
    const response = new ResData(
      200,
      "Products retrieved successfully",
      products
    );
    return response;
  }
  async getStats() {
    const totalProducts = await this.#repository.countDocuments();
    const totalStock = await this.#repository.aggregate([
      { $group: { _id: null, totalQuantity: { $sum: "$quantity" } } },
    ]);
    const response = new ResData(
      200,
      "Product statistics retrieved successfully",
      {
        totalProducts,
        totalStock: totalStock[0] ? totalStock[0].totalQuantity : 0,
      }
    );
    return response;
  }
}

const productService = new ProductService(ProductModel);
export { productService };
