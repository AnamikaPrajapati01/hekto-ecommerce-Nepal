import express from "express"
import { deleteUser, getAllUsers, getUserById, updateUser } from "../controller/user.controller.js"
import { authenticate, isAdmin } from "../middleware/auth.js"
import { createUser, login } from "../controller/auth.controller.js"

const router = express.Router()

router.post("/signup", createUser)
router.post("/login", login)
router.get("/", authenticate, isAdmin, getAllUsers)
router.get("/:id", authenticate, isAdmin, getUserById)
router.patch("/:id", authenticate, updateUser)
router.delete("/:id", authenticate, isAdmin, deleteUser)

export default router