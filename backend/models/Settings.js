import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    companyName: String,
    logo: String,
    phone: String,
    email: String,
    address: String,
  },
  { timestamps: true }
);

export default mongoose.model("Settings", settingsSchema);
