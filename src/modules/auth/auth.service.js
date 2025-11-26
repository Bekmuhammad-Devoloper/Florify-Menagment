import { usersService } from "../users/users.service.js";
import { bcryptInstance } from "../../lib/bcrypt.js";
import { CustomError } from "../../lib/customError.js";
import { jwtInstance } from "../../lib/generateToken.js";
import { validator } from "../../lib/validator.js";
import { loginDto } from "./dto/login.dto.js";
import { ResData } from "../../lib/resData.js";
import { registerDto } from "./dto/register.dto.js";

class AuthService {
  #userService;
  constructor() {
    this.#userService = usersService;
  }
  async login(data) {
    const value = validator(loginDto, data);
    const { email, password } = value;
    const userResult = await this.#userService.getByEmail(email);
    const user = userResult.data;
    if (!user) {
      throw new CustomError(404, "Invalid email or password");
    }
    const isValid = await bcryptInstance.compare(password, user.password);
    if (!isValid) {
      throw new CustomError(404, "Invalid email or password");
    }
    const tokenData = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    };
    const accessToken = jwtInstance.generateAccessToken(tokenData);
    const refreshToken = jwtInstance.generateRefreshToken(tokenData);
    const response = new ResData(200, "Login successful", {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      tokens: { accessToken, refreshToken },
    });
    return response;
  }

  async register(data) {
    const value = validator(registerDto, data);
    let existing = null;
    try {
      existing = await this.#userService.getByEmail(value.email);
    } catch (error) {
      if (error && error.statusCode === 404) {
        existing = null;
      } else {
        throw error;
      }
    }
    if (existing && existing.data) {
      throw new CustomError(409, "User already exists");
    }
    const hashedPassword = await bcryptInstance.hash(value.password);
    const newUser = await this.#userService.create({
      email: value.email,
      password: hashedPassword,
      username: value.username,
      role: value.role,
      is_active: value.is_active,
      address: value.address,
      phone: value.phone,
    });
    const response = new ResData(
      201,
      "User registered successfully",
      newUser.data
    );
    return response;
  }
  async refreshToken(token) {
    const payload = jwtInstance.verifyRefreshToken(token);
    const { data } = await this.#userService.getByEmail(payload.email);
    if (!data) {
      throw new CustomError(404, "User not found");
    }
    const accessToken = jwtInstance.generateAccessToken({
      id: data.id,
      email: data.email,
    });
    const refreshToken = jwtInstance.generateRefreshToken({
      id: data.id,
      email: data.email,
    });
    const response = new ResData(200, "Token refreshed successfully", {
      user: data,
      tokens: {
        accessToken,
        refreshToken,
      },
    });
    return response;
  }
  async refresh(token) {
    return this.refreshToken(token);
  }
  async me(accessToken) {
    const payload = jwtInstance.verifyAccessToken(accessToken);
    const { data } = await this.#userService.getByEmail(payload.email);
    if (!data) {
      throw new CustomError(404, "User not found");
    }
    const response = new ResData(200, "User data retrieved successfully", data);
    return response;
  }
  async changePassword(userId, oldPassword, newPassword, confirmNewPassword) {
    if (newPassword !== confirmNewPassword) {
      throw new CustomError(400, "New password and confirmation do not match");
    }
    const user = await this.#userService.getById(userId);
    if (!user) {
      throw new CustomError(404, "User not found");
    }
    const isValid = await bcryptInstance.compare(
      oldPassword,
      user.data.password
    );
    if (!isValid) {
      throw new CustomError(400, "Old password is incorrect");
    }
    const hashedPassword = await bcryptInstance.hash(newPassword);
    await this.#userService.update(userId, { password: hashedPassword });
    const updatedUser = await this.#userService.getById(userId);
    const response = new ResData(
      200,
      "Password changed successfully",
      updatedUser.data
    );
    return response;
  }
}

const authService = new AuthService();
export { authService };
