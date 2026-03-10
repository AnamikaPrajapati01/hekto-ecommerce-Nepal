import express from "express"
import { upload, uploadImage } from "../config/multer.js"
import { checkkFile } from "../middleware/checkfiles.js"
import { createProduct, getAllProducts, deleteProduct, getProductById, updateProduct } from "../controller/product.controller.js"
import { authenticate, isAdmin } from "../middleware/auth.js"

const router = express.Router()

router.get("/", getAllProducts)
router.get("/:id", getProductById)
router.post("/", authenticate, isAdmin, upload.single("image"), uploadImage, checkkFile, createProduct)
router.patch("/:id", authenticate, isAdmin, upload.single("image"), uploadImage, checkkFile, updateProduct)
router.delete("/:id", authenticate, isAdmin, deleteProduct)

export default router
