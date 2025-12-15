// // // import mongoose from "mongoose";
// // // import dotenv from "dotenv";
// // // dotenv.config();

// // // const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/buildpro";

// // // const connectDB = async () => {
// // //   try {
// // //     await mongoose.connect(MONGO_URI, {
// // //       // options (Mongoose 7+ removes need for many options)
// // //     });
// // //     console.log("MongoDB connected");
// // //   } catch (err) {
// // //     console.error("MongoDB connection error:", err.message || err);
// // //     process.exit(1);
// // //   }
// // // };

// // // export default connectDB;
// // import mongoose from "mongoose";
// // import dotenv from "dotenv";
// // dotenv.config();

// // // Use credentials in the URI
// // const MONGO_URI =
// //   process.env.MONGO_URI ||
// //   "mongodb://junaid:123456@127.0.0.1:27017/buildpro?authSource=admin";

// // const connectDB = async () => {
// //   try {
// //     await mongoose.connect(MONGO_URI);
// //     console.log("MongoDB connected");
// //   } catch (err) {
// //     console.error("MongoDB connection error:", err.message || err);
// //     process.exit(1);
// //   }
// // };

// // export default connectDB;
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// dotenv.config();

// // Use credentials in the URI
// const MONGO_URI =
//   process.env.MONGO_URI ||
//   "mongodb://junaid:123456@127.0.0.1:27017/buildpro?authSource=admin";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log("MongoDB connected");
//   } catch (err) {
//     console.error("MongoDB connection error:", err.message || err);
//     process.exit(1);
//   }
// };

// export default connectDB;
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message || err);
    process.exit(1);
  }
};

export default connectDB;
