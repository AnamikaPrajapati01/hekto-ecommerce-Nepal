/**
 * Cloudinary Middleware
 * Uploads image files to Cloudinary (cloud image storage) and adds the URL to the request.
 */

import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary with API keys from .env file
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload file to Cloudinary.
 * If no file was uploaded, skip and call next().
 * Otherwise convert file to base64, upload to Cloudinary, and attach URL to req.cloudinary.
 */
export const uploadToCloudinary = async (req, res, next) => {
  try {
    if (!req.file) {
      return next();
    }

    // Convert file buffer to base64 string (required by Cloudinary)
    const fileMimetype = req.file.mimetype;
    const fileBase64 = req.file.buffer.toString("base64");
    const dataUri = `data:${fileMimetype};base64,${fileBase64}`;

    const result = await cloudinary.uploader.upload(dataUri, {
      folder: "anamika",
    });

    // Attach the uploaded image URL so the controller can save it to the database
    req.cloudinary = {
      url: result.secure_url,
      public_id: result.public_id,
    };

    next();
  } catch (err) {
    next(err);
  }
};
