import express from "express";
import { register } from "../controllers/authController.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Multer setup for ID card uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/idcards"); // folder to save files
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});
const upload = multer({ storage });

// POST /api/auth/register
router.post("/register", upload.single("idCardImage"), register);

export default router;
