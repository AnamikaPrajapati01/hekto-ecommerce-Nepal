/**
 * Banner Controller - Handles banner CRUD operations
 */

import Banner from "../model/Banner.model.js";
import Joi from "joi";

const bannerSchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    description: Joi.string().allow(""),
    quote: Joi.string().allow(""),
    product: Joi.string().allow(""),
    image: Joi.string().allow("").optional(),
});

export const createBanner = async (req, res, next) => {
    try {
        const bannerData = { ...req.body };
        if (req.cloudinary && req.cloudinary.url) {
            bannerData.image = req.cloudinary.url;
        }
        
        const { error, value } = bannerSchema.validate(bannerData);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const banner = await Banner.create(value);
        res.status(201).send({ message: "Banner created successfully!", data: banner });
    } catch (err) {
        next(err);
    }
}


export const getBanner = async (req, res, next) => {
    try {
        const banner = await Banner.find({}).populate("product")
        res.status(200).send({ message: "Banners fetched successfully", data: banner })
    } catch (err) {
        next(err)
    }
}

export const getBannerById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const banner = await Banner.findById(id).populate("product");
        if (!banner) return res.status(404).send({ message: "Banner not found" });
        res.status(200).send({ message: "Banner fetched successfully", data: banner });
    } catch (err) {
        next(err);
    }
}

export const updateBanner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const bannerData = { ...req.body };
        if (req.cloudinary && req.cloudinary.url) {
            bannerData.image = req.cloudinary.url;
        }
        
        const { error, value } = bannerSchema.validate(bannerData);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const banner = await Banner.findByIdAndUpdate(id, { $set: value }, { new: true }).populate("product");
        if (!banner) return res.status(404).send({ message: "Banner not found" });

        res.status(200).send({ message: "Banner updated successfully!", data: banner });
    } catch (err) {
        next(err);
    }
}

export const deleteBanner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const banner = await Banner.findByIdAndDelete(id);
        if (!banner) return res.status(404).send({ message: "Banner not found" });
        res.status(200).json({ message: "Banner deleted successfully!" });
    } catch (err) {
        next(err);
    }
}


