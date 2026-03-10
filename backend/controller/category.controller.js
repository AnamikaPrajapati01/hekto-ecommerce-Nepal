/**
 * Category Controller - Handles category CRUD operations
 */

import Category from "../model/Category.model.js";
import Joi from "joi";

const categorySchema = Joi.object({
    title: Joi.string().required(),
    image: Joi.string().allow("").optional(),
    public_id: Joi.string().allow("").optional(),
});

export const createCategory = async (req, res, next) => {
    try {
        const categoryData = { ...req.body };
        if (req.cloudinary && req.cloudinary.url) {
            categoryData.image = req.cloudinary.url;
        }
        
        const { error, value } = categorySchema.validate(categoryData);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const category = await Category.create(value);
        res.status(201).send({
            message: "Category created",
            data: category
        });
    } catch (err) {
        next(err);
    }
}




export const getCategory = async (req, res, next) => {
    try {
        const categories = await Category.find();
        res.status(200).send({ message: "All categories", data: categories });
    } catch (err) {
        next(err);
    }
}

export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const categoryData = { ...req.body };
        if (req.cloudinary && req.cloudinary.url) {
            categoryData.image = req.cloudinary.url;
        }
        
        const { error, value } = categorySchema.validate(categoryData);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const category = await Category.findByIdAndUpdate(id, { $set: value }, { new: true });
        if (!category) return res.status(404).send({ message: "Category not found" });

        res.status(200).send({ message: "Category updated successfully", data: category });
    } catch (err) {
        next(err);
    }
}

export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params
        const category = await Category.findByIdAndDelete(id)
        if (!category) return res.status(404).send({ message: "Category not found" })
        res.status(200).json({ message: "Category deleted successfully" })
    } catch (err) {
        next(err)
    }
}
