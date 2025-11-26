import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 2, maxlength: 100 },
    description: { type: String, maxlength: 500 },
  },
  { timestamps: true }
);

const CategoryModel = mongoose.model('Category', categorySchema,'categories');

export { CategoryModel };