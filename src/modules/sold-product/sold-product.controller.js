import { soldProductService } from "./sold-product.service.js";
import { validMongoID } from "../../lib/validMongoID.js";
import { validator } from "../../lib/validator.js";
import { updateSoldProductDto } from "./dto/update-sold-product.dto.js";
import { CustomError } from "../../lib/customError.js";

class SoldProductController {
  #soldProductService;
  constructor() {
    this.#soldProductService = soldProductService;
  }
  async create(req, res, next) {
    try {
      const soldProductData = req.body;
      const newSoldProduct = await this.#soldProductService.create(
        soldProductData
      );
      res.status(201).json(newSoldProduct);
    } catch (error) {
      next(error);
    }
  }
  async findAll(req, res, next) {
    try {
      const soldProducts = await this.#soldProductService.getAll();
      res.status(200).json(soldProducts);
    } catch (error) {
      next(error);
    }
  }
  async findOne(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const soldProduct = await this.#soldProductService.getById(id);
      res.status(200).json(soldProduct);
    } catch (error) {
      next(error);
    }
  }
  async getByClient(req, res, next) {
    try {
      const { clientId } = req.params;
      validMongoID(clientId);
      const soldProducts = await this.#soldProductService.getByClientId(
        clientId
      );
      res.status(200).json(soldProducts);
    } catch (error) {
      next(error);
    }
  }
  async getByProduct(req, res, next) {
    try {
      const { productId } = req.params;
      validMongoID(productId);
      const soldProducts = await this.#soldProductService.getByProductId(
        productId
      );
      res.status(200).json(soldProducts);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const deletedSoldProduct = await this.#soldProductService.delete(id);
      res.status(200).json(deletedSoldProduct);
    } catch (error) {
      next(error);
    }
  }
  async reportsDailySales(req, res, next) {
    try {
      const { date } = req.query;
      const report = await this.#soldProductService.reportsDailySales(date);
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  }
  async reportsMonthlySales(req, res, next) {
    try {
      const { month, year } = req.query;
      const report = await this.#soldProductService.reportsMonthlySales(
        month,
        year
      );
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  }
  async reportsYearlySales(req, res, next) {
    try {
      const { year } = req.query;
      const report = await this.#soldProductService.reportsYearlySales(year);
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  }
  async salesmanSales(req, res, next) {
    try {
      const { salesmanId } = req.params;
      const report = await this.#soldProductService.salesmanSales(salesmanId);
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  }
  async statsRevenue(req, res, next) {
    try {
      const stats = await this.#soldProductService.statsTotalRevenue();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async statsRevenueByProduct(req, res, next) {
    try {
      const stats = await this.#soldProductService.statsRevenueByProduct();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async statsSalesmanPerformance(req, res, next) {
    try {
      const stats = await this.#soldProductService.statsSalesmanPerformance();
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async statsTopClients(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const stats = await this.#soldProductService.statsTopClients(limit);
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async statsTopProducts(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 5;
      const stats = await this.#soldProductService.statsTopProducts(limit);
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const soldProductData = req.body;
      const updatedSoldProduct = await this.#soldProductService.update(
        id,
        soldProductData
      );
      res.status(200).json(updatedSoldProduct);
    } catch (error) {
      next(error);
    }
  }
}

const soldProductController = new SoldProductController();
export { soldProductController };
