import mongoose from "mongoose";

const SoldProductSchema = new mongoose.Schema({
  product_id: { type: String, required: true },
  quantity: { type: Number, required: true },
  total_price: { type: Number, required: true },
  client_id: { type: String, required: true },
  sold_at: { type: Date, default: Date.now },
});

const SoldProductModel = mongoose.model(
  "SoldProduct",
  SoldProductSchema,
  "sold_products"
);

export { SoldProductModel };
