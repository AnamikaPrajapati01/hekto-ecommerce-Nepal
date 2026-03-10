/**
 * Product Controller
 * Handles product CRUD operations (Create, Read, Update, Delete)
 */

import Joi from "joi";
import Product from "../model/Product.model.js";

const productSchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    description: Joi.string().allow(""),
    category: Joi.string().allow(""),
    price: Joi.number().required(),
    image: Joi.string().allow(""),
    productOf: Joi.string(),
});

const productUpdateSchema = Joi.object({
    title: Joi.string().min(3).max(100).optional(),
    description: Joi.string().allow("").optional(),
    category: Joi.string().allow("").optional(),
    price: Joi.number().optional(),
    image: Joi.string().allow("").optional(),
});

/** Create a new product */
export const createProduct = async (req, res, next) => {
    try {
        // Set the product owner to the logged-in user
        req.body.productOf = req.user._id;

        const { error, value } = productSchema.validate(req.body, { allowUnknown: true });
        if (error) {
            return res.status(400).send({ message: error.details[0].message });
        }

        await Product.create(value);
        res.status(201).json({ message: "Product created successfully!" });
    } catch (err) {
        next(err);
    }
}

/** Get all products with category and owner info filled in */
export const getAllProducts = async (req, res, next) => {
    try {
        const allProduct = await Product.find()
            .populate("category")           // Replace category ID with full category object
            .populate("productOf", { password: 0 });  // Replace owner ID with user object (without password)
        res.status(200).send({ message: "All products fetched", data: allProduct });
    } catch (err) {
        next(err);
    }
};

/** Get a single product by ID */
export const getProductById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const product = await Product.findById(id)
            .populate("category")
            .populate("productOf", { password: 0 });

        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        res.status(200).send({ message: "Product fetched successfully", data: product });
    } catch (err) {
        next(err);
    }
};

/** Update an existing product */
export const updateProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        const { error, value } = productUpdateSchema.validate(req.body, { allowUnknown: true });
        if (error) {
            return res.status(400).send({ message: error.details[0].message });
        }

        const product = await Product.findByIdAndUpdate(id, { $set: value }, { new: true });

        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        res.status(200).send({ message: "Product updated successfully!", data: product });
    } catch (err) {
        next(err);
    }
};

/** Delete a product */
export const deleteProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully!" });
    } catch (err) {
        next(err);
    }
};
