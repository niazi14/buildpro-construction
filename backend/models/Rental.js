import mongoose from "mongoose";

const rentalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rentPerDay: Number,
    description: String,
    image: String,
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Rental", rentalSchema);
