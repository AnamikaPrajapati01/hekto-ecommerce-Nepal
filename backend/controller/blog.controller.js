/**
 * Blog Controller
 * Handles all blog-related requests (create, read, update, delete)
 */

import Joi from "joi";
import Blog from "../model/Blog.model.js";

const blogSchema = Joi.object({
    title: Joi.string().required(),
    desc: Joi.string().allow(""),
    author: Joi.string().allow(""),
    image: Joi.string().allow(""),
    public_id: Joi.string().allow("").optional(),
});

/** Get all blogs, sorted by newest first */
export const getBlogs = async (req, res, next) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).send({ message: "Blogs fetched", data: blogs });
    } catch (err) {
        next(err);
    }
};

/** Create a new blog */
export const createBlog = async (req, res, next) => {
    try {
        // Copy form data from request body
        const blogData = { ...req.body };

        // If image was uploaded to Cloudinary, use that URL instead
        if (req.cloudinary && req.cloudinary.url) {
            blogData.image = req.cloudinary.url;
        }

        const { error, value } = blogSchema.validate(blogData);
        if (error) {
            return res.status(400).send({ message: error.details[0].message });
        }

        const blog = await Blog.create(value);
        res.status(201).send({ message: "Blog created", data: blog });
    } catch (err) {
        next(err);
    }
};

/** Get a single blog by ID */
export const getBlogById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).send({ message: "Blog not found" });
        }

        res.status(200).send({ message: "Blog fetched", data: blog });
    } catch (err) {
        next(err);
    }
};

/** Update an existing blog */
export const updateBlog = async (req, res, next) => {
    try {
        const id = req.params.id;
        const blogData = { ...req.body };

        if (req.cloudinary && req.cloudinary.url) {
            blogData.image = req.cloudinary.url;
        }

        const { error, value } = blogSchema.validate(blogData);
        if (error) {
            return res.status(400).send({ message: error.details[0].message });
        }

        const blog = await Blog.findByIdAndUpdate(id, { $set: value }, { new: true });

        if (!blog) {
            return res.status(404).send({ message: "Blog not found" });
        }

        res.status(200).send({ message: "Blog updated successfully", data: blog });
    } catch (err) {
        next(err);
    }
};

/** Delete a blog */
export const deleteBlog = async (req, res, next) => {
    try {
        const id = req.params.id;
        const blog = await Blog.findByIdAndDelete(id);

        if (!blog) {
            return res.status(404).send({ message: "Blog not found" });
        }

        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (err) {
        next(err);
    }
};
