import mongoose from "mongoose";

const UsersSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  address: { type: String },
  role: {
    type: String,
    enum: ["user", "admin", "client", "salesman"],
    default: "user",
  },
  is_active: { type: Boolean, default: true },
});

const UsersModel = mongoose.model("Users", UsersSchema,'users');

export { UsersModel };