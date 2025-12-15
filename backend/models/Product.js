import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    price: Number,
    category: String,
    image: String, // upload path
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
