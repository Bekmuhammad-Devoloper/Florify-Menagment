import { productService } from "../product/product.service.js";
import { usersService } from "../users/users.service.js";
import { SoldProductModel } from "./sold-product.entity.js";
import { validator } from "../../lib/validator.js";
import { createSoldProductDto } from "./dto/create-sold-product.dto.js";
import { ResData } from "../../lib/resData.js";
import { CustomError } from "../../lib/customError.js";
import { validMongoID } from "../../lib/validMongoID.js";
import { updateSoldProductDto } from "./dto/update-sold-product.dto.js";

class SoldProductService {
  #repository;
  #productService;
  #userService;
  constructor(repository) {
    this.#repository = repository;
    this.#productService = productService;
    this.#userService = usersService;
  }
  async create(data) {
    const value = validator(createSoldProductDto, data);

    let productRes;
    try {
      productRes = await this.#productService.getById(value.product_id);
    } catch (error) {
      throw new CustomError(400, "Invalid product_id: Product does not exist");
    }

    let userRes;
    try {
      userRes = await this.#userService.getById(value.client_id);
    } catch (error) {
      throw new CustomError(400, "Invalid client_id: User does not exist");
    }

    const totalPrice = productRes.data.price * value.quantity;
    if (totalPrice !== value.total_price) {
      throw new CustomError(
        400,
        "Total price mismatch: Calculated total price does not match provided total price"
      );
    }

    const newSoldProduct = await this.#repository.create({
      product_id: value.product_id,
      client_id: value.client_id,
      quantity: value.quantity,
      total_price: value.total_price,
    });

    const response = new ResData(
      201,
      "Sold product recorded successfully",
      newSoldProduct
    );
    return response;
  }
  async getAll() {
    const soldProducts = await this.#repository.find();
    const response = new ResData(
      200,
      "Sold products retrieved successfully",
      soldProducts
    );
    return response;
  }
  async getById(id) {
    validMongoID(id);
    const soldProduct = await this.#repository.findById(id);
    const response = new ResData(
      200,
      "Sold product retrieved successfully",
      soldProduct
    );
    return response;
  }
  async getByClientId(clientId) {
    validMongoID(clientId);
    const soldProducts = await this.#repository.find({ client_id: clientId });
    const response = new ResData(
      200,
      "Sold products for client retrieved successfully",
      soldProducts
    );
    return response;
  }
  async getByProductId(productId) {
    validMongoID(productId);
    const soldProducts = await this.#repository.find({ product_id: productId });
    const response = new ResData(
      200,
      "Sold products for product retrieved successfully",
      soldProducts
    );
    return response;
  }
  async delete(id) {
    validMongoID(id);
    const deletedSoldProduct = await this.#repository.findByIdAndDelete(id);
    const response = new ResData(
      200,
      "Sold product deleted successfully",
      deletedSoldProduct
    );
    return response;
  }
  async salesmanSales(salesmanId) {
    validMongoID(salesmanId);
    const products = await this.#productService.getProductSalesman(salesmanId);
    let totalSales = 0;
    for (const product of products.data) {
      const soldProducts = await this.getByProductId(product._id);
      for (const soldProduct of soldProducts.data) {
        totalSales += soldProduct.total_price;
      }
    }
    const response = new ResData(
      200,
      "Total sales for salesman calculated successfully",
      { salesmanId, totalSales }
    );
    return response;
  }
  async reportsDailySales(date) {
    if (!date) {
      throw new CustomError(400, "Date parameter is required");
    }

    let parsedDate;
    if (date.includes(".")) {
      const [day, month, year] = date.split(".");
      parsedDate = new Date(year, month - 1, day);
    } else {
      parsedDate = new Date(date);
    }

    if (isNaN(parsedDate.getTime())) {
      throw new CustomError(
        400,
        "Invalid date format. Use DD.MM.YYYY or YYYY-MM-DD"
      );
    }

    const start = new Date(parsedDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(parsedDate);
    end.setHours(23, 59, 59, 999);

    const soldProducts = await this.#repository.find({
      sold_at: { $gte: start, $lte: end },
    });

    let totalSales = 0;
    for (const soldProduct of soldProducts) {
      totalSales += soldProduct.total_price;
    }

    const response = new ResData(
      200,
      "Daily sales report generated successfully",
      { date, totalSales, soldProductsCount: soldProducts.length }
    );
    return response;
  }
  async reportsProductSales(productId) {
    validMongoID(productId);
    const soldProducts = await this.#repository.find({ product_id: productId });
    let totalSales = 0;
    for (const soldProduct of soldProducts) {
      totalSales += soldProduct.total_price;
    }
    const response = new ResData(
      200,
      "Product sales report generated successfully",
      { productId, totalSales }
    );
    return response;
  }
  async reportsMonthlySales(month, year) {
    if (!month || !year) {
      throw new CustomError(400, "Month and year parameters are required");
    }

    const monthNum = parseInt(month);
    const yearNum = parseInt(year);

    if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      throw new CustomError(400, "Invalid month. Must be between 1 and 12");
    }

    if (isNaN(yearNum) || yearNum < 1900 || yearNum > 2100) {
      throw new CustomError(400, "Invalid year");
    }

    const start = new Date(yearNum, monthNum - 1, 1);
    const end = new Date(yearNum, monthNum, 0, 23, 59, 59, 999);

    const soldProducts = await this.#repository.find({
      sold_at: { $gte: start, $lte: end },
    });

    let totalSales = 0;
    for (const soldProduct of soldProducts) {
      totalSales += soldProduct.total_price;
    }

    const response = new ResData(
      200,
      "Monthly sales report generated successfully",
      {
        month: monthNum,
        year: yearNum,
        totalSales,
        soldProductsCount: soldProducts.length,
      }
    );
    return response;
  }
  async reportsYearlySales(year) {
    if (!year) {
      throw new CustomError(400, "Year parameter is required");
    }

    const yearNum = parseInt(year);

    if (isNaN(yearNum) || yearNum < 1900 || yearNum > 2100) {
      throw new CustomError(400, "Invalid year");
    }

    const start = new Date(yearNum, 0, 1);
    const end = new Date(yearNum, 11, 31, 23, 59, 59, 999);

    const soldProducts = await this.#repository.find({
      sold_at: { $gte: start, $lte: end },
    });

    let totalSales = 0;
    for (const soldProduct of soldProducts) {
      totalSales += soldProduct.total_price;
    }
    const response = new ResData(
      200,
      "Yearly sales report generated successfully",
      { year, totalSales }
    );
    return response;
  }
  async statsRevenueByProduct() {
    const soldProducts = await this.#repository.aggregate([
      {
        $group: {
          _id: "$product_id",
          totalRevenue: { $sum: "$total_price" },
        },
      },
    ]);
    const response = new ResData(
      200,
      "Revenue by product statistics generated successfully",
      soldProducts
    );
    return response;
  }
  async statsTopProducts(limit) {
    const topProducts = await this.#repository.aggregate([
      {
        $group: {
          _id: "$product_id",
          totalSold: { $sum: "$quantity" },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: limit },
    ]);
    const response = new ResData(
      200,
      "Top products statistics generated successfully",
      topProducts
    );
    return response;
  }
  async statsTopClients(limit) {
    const topClients = await this.#repository.aggregate([
      {
        $group: {
          _id: "$client_id",
          totalSpent: { $sum: "$total_price" },
        },
      },
      { $sort: { totalSpent: -1 } },
      { $limit: limit },
    ]);
    const response = new ResData(
      200,
      "Top clients statistics generated successfully",
      topClients
    );
    return response;
  }
  async statsTotalRevenue() {
    const result = await this.#repository.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total_price" },
        },
      },
    ]);
    const totalRevenue = result[0] ? result[0].totalRevenue : 0;
    const response = new ResData(
      200,
      "Total revenue statistics generated successfully",
      { totalRevenue }
    );
    return response;
  }
  async statsSalesmanPerformance() {
    const salesmen = await this.#userService.getUserSalesman();
    const performanceData = [];

    for (const salesman of salesmen.data) {
      const products = await this.#productService.getProductSalesman(
        salesman._id.toString()
      );
      let totalSales = 0;
      let productCount = products.data.length;

      for (const product of products.data) {
        const soldProducts = await this.getByProductId(product._id);
        for (const soldProduct of soldProducts.data) {
          totalSales += soldProduct.total_price;
        }
      }

      performanceData.push({
        salesmanId: salesman._id,
        salesmanName: salesman.name,
        totalSales,
        productCount,
      });
    }

    performanceData.sort((a, b) => b.totalSales - a.totalSales);

    const response = new ResData(
      200,
      "Salesman performance statistics generated successfully",
      performanceData
    );
    return response;
  }
  async update(id, data) {
    validMongoID(id);
    const value = validator(updateSoldProductDto, data);
    const updatedSoldProduct = await this.#repository.findByIdAndUpdate(
      id,
      {
        product_id: value.product_id,
        quantity: value.quantity,
        total_price: value.total_price,
        client_id: value.client_id,
      },
      { new: true }
    );
    if (!updatedSoldProduct) {
      throw new Error("Sold product not found");
    }
    const response = new ResData(
      200,
      "Sold product updated successfully",
      updatedSoldProduct
    );
    return response;
  }
}
const soldProductService = new SoldProductService(SoldProductModel);
export { soldProductService };
