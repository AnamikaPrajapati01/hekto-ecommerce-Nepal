import express from "express"
import { authenticate, isAdmin } from "../middleware/auth.js"
import { createBanner, getBanner, deleteBanner, getBannerById, updateBanner } from "../controller/banner.controller.js"
import { upload } from "../middleware/multer.js"
import { uploadToCloudinary } from "../middleware/cloudinary.js"
import { checkkFile } from "../middleware/checkfiles.js"

const router = express.Router()

router.post("/", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, createBanner)
router.get("/", getBanner)
router.get("/:id", getBannerById)
router.patch("/:id", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, updateBanner)
router.delete("/:id", authenticate, isAdmin, deleteBanner)

export default router
