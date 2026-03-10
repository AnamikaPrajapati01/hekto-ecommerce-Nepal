import Joi from "joi";
import mongoose from "mongoose";
import User from "../model/User.model.js";

const updateUserSchema = Joi.object({
    firstName: Joi.string().optional(),
    lastName: Joi.string().optional(),
    phone: Joi.string().optional(),
    address: Joi.string().optional(),
    city: Joi.string().optional(),
    zipCode: Joi.string().optional(),
});

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = new mongoose.Types.ObjectId(id);
        const user = await User.findByIdAndDelete(userId);
        if (!user) return res.status(404).send({ message: "User not found" });
        res.status(200).send({ message: "User deleted successfully" });
    } catch (err) {
        next(err);
    }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const allUsers = await User.find({}, { password: 0 });
        res.status(200).send({ data: allUsers });
    } catch (err) {
        next(err);
    }
};

export const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userID = new mongoose.Types.ObjectId(id);
        const user = await User.findById(userID).select("-password");
        if (!user) return res.status(404).send({ message: "User not found" });
        res.status(200).send({ data: user });
    } catch (err) {
        next(err);
    }
};

export const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const isAdmin = req.user.role === "admin" || req.user.role === "superadmin";
        if (req.user._id.toString() !== id && !isAdmin) {
            return res.status(403).send({ message: "You can only update your own profile" });
        }
        const { error, value } = updateUserSchema.validate(req.body);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const user = await User.findByIdAndUpdate(id, value, { new: true }).select("-password");
        if (!user) return res.status(404).send({ message: "User not found" });
        res.status(200).send({ message: "User updated successfully", data: user });
    } catch (err) {
        next(err);
    }
};
