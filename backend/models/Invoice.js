import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    clientName: String,
    clientEmail: String,

    items: [
      {
        name: String,
        qty: Number,
        price: Number,
        total: Number,
      },
    ],

    grandTotal: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
