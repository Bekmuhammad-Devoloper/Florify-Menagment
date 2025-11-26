import { usersService } from "./users.service.js";
import { CustomError } from "../../lib/customError.js";
import { validMongoID } from "../../lib/validMongoID.js";
import { bcryptInstance } from "../../lib/bcrypt.js";

class UserController {
  constructor() {
    this.usersService = usersService;
  }
  async create(req, res, next) {
    try {
      const dto = req.body;
      const existingEmail = await this.usersService.getByEmail(dto.email);
      if (existingEmail.data) {
        throw new CustomError(400, "Email already in use");
      }
      const hash = await bcryptInstance.hash(dto.password);
      dto.password = hash;
      const result = await this.usersService.create(dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
  async findAll(req, res, next) {
    try {
      const result = await this.usersService.findAll();
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async findOne(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const result = await this.usersService.findOne(id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getUserClient(req, res, next) {
    try {
      const result = await this.usersService.getUserClient();
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getUserSalesman(req, res, next) {
    try {
      const result = await this.usersService.getUserSalesman();
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getStats(req, res, next) {
    try {
      const result = await this.usersService.getStats();
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async getByEmail(req, res, next) {
    try {
      const { email } = req.params;
      const result = await this.usersService.getByEmail(email);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async update(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const dto = req.body;
      const result = await this.usersService.update(id, dto);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      validMongoID(id);
      const result = await this.usersService.delete(id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

const userController = new UserController();
export { userController };
