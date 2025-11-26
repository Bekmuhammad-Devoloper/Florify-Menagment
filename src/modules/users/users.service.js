import { UsersModel } from "./users.entity.js";
import { createUsersDto } from "./dto/create-users.dto.js";
import { validator } from "../../lib/validator.js";
import { ResData } from "../../lib/resData.js";
import { updateUsersDto } from "./dto/update-users.dto.js";
import { CustomError } from "../../lib/customError.js";

class UsersService {
  #repository;
  constructor(repository) {
    this.#repository = repository;
  }
  async create(data) {
    const value = validator(createUsersDto, data);
    const user = await this.#repository.create({
      username: value.username,
      email: value.email,
      password: value.password,
      phone: value.phone,
      address: value.address,
      role: value.role,
      is_active: value.is_active,
    });
    const response = new ResData(true, "User created successfully", user);
    return response;
  }
  async findAll() {
    const users = await this.#repository.find();
    const response = new ResData(true, "Users retrieved successfully", users);
    return response;
  }
  async findOne(id) {
    const user = await this.#repository.findById(id);
    const response = new ResData(true, "User retrieved successfully", user);
    return response;
  }
  async getById(id) {
    const user = await this.#repository.findById(id);
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User retrieved successfully", user);
    return response;
  }
  async getUserClient() {
    const users = await this.#repository.find({ role: "client" });
    const response = new ResData(
      true,
      "Client users retrieved successfully",
      users
    );
    return response;
  }
  async getUserSalesman() {
    const users = await this.#repository.find({ role: "salesman" });
    const response = new ResData(
      true,
      "Salesman users retrieved successfully",
      users
    );
    return response;
  }
  async getByEmail(email) {
    const user = await this.#repository.findOne({ email: email });
    const response = new ResData(true, "User retrieved successfully", user);
    return response;
  }
  async getStats() {
    const totalUsers = await this.#repository.countDocuments();
    const activeUsers = await this.#repository.countDocuments({
      is_active: true,
    });
    const response = new ResData(
      true,
      "User statistics retrieved successfully",
      { totalUsers, activeUsers }
    );
    return response;
  }
  async update(id, data) {
    const value = validator(updateUsersDto, data);
    const user = await this.#repository.findByIdAndUpdate(
      id,
      {
        username: value.username,
        email: value.email,
        password: value.password,
        phone: value.phone,
        address: value.address,
        role: value.role,
        is_active: value.is_active,
      },
      { new: true }
    );
    if (!user) {
      throw new CustomError(404, "User not found!");
    }
    const response = new ResData(200, "User updated successfully", user);
    return response;
  }
  async delete(id) {
    const user = await this.#repository.findByIdAndDelete(id);
    if (!user) {
      throw new CustomError(404, "User not found!");
    }
    const response = new ResData(200, "User deleted successfully", user);
    return response;
  }
}

const usersService = new UsersService(UsersModel);
export { usersService };
