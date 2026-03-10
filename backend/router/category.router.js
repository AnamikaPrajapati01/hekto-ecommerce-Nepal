import express from "express"
import { createCategory, deleteCategory, getCategory, updateCategory } from "../controller/category.controller.js"
import { authenticate, isAdmin } from "../middleware/auth.js"
import { upload } from "../middleware/multer.js"
import { uploadToCloudinary } from "../middleware/cloudinary.js"
import { checkkFile } from "../middleware/checkfiles.js"

const router = express.Router()

router.post("/", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, createCategory)
router.get("/", getCategory)
router.patch("/:id", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, updateCategory)
router.delete("/:id", authenticate, isAdmin, deleteCategory)

export default router
