// // import mongoose from "mongoose";

// // const userSchema = new mongoose.Schema(
// //   {
// //     name: { type: String, required: true },
// //     email: { type: String, unique: true, required: true },
// //     password: { type: String, required: true },
// //     phone: { type: String },
// //     role: { type: String, enum: ["user", "admin"], default: "user" },

// //     // For rentals – user uploads ID card image
// //     idCardImage: { type: String }, // /uploads/users/idcard.jpg

// //     address: { type: String },
// //   },
// //   { timestamps: true }
// // );

// // export default mongoose.model("User", userSchema);
// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, unique: true, required: true },
//     password: { type: String, required: true },
//     phone: { type: String },
//     role: { type: String, enum: ["user", "admin"], default: "user" },

//     isVerified: { type: Boolean, default: false }, // ✅ Add this

//     idCardImage: { type: String },
//     address: { type: String },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("User", userSchema);
// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, unique: true, required: true },
//     password: { type: String, required: true },
//     phone: { type: String },
//     role: { type: String, enum: ["user", "admin"], default: "user" },

//     // For rentals – user uploads ID card image
//     idCardImage: { type: String }, // /uploads/users/idcard.jpg

//     address: { type: String },

//     // ✅ Add this field for email verification
//     verified: { type: Boolean, default: false }, 
//   },
//   { timestamps: true }
// );

// export default mongoose.model("User", userSchema);


import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    phone: { type: String },
    address: { type: String },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    idCardImage: { type: String }, // uploaded file path

    verified: { type: Boolean, default: true }, // auto verified
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
