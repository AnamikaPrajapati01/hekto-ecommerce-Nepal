import express from "express";
import { getBlogs, createBlog, getBlogById, updateBlog, deleteBlog } from "../controller/blog.controller.js";
import { authenticate, isAdmin } from "../middleware/auth.js";
import { upload } from "../middleware/multer.js";
import { uploadToCloudinary } from "../middleware/cloudinary.js";
import { checkkFile } from "../middleware/checkfiles.js";

const router = express.Router();
router.get("/", getBlogs);
router.get("/:id", getBlogById);
router.post("/", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, createBlog);
router.patch("/:id", authenticate, isAdmin, upload.single("image"), uploadToCloudinary, checkkFile, updateBlog);
router.delete("/:id", authenticate, isAdmin, deleteBlog);

export default router;
