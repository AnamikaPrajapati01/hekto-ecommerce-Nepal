# Image Upload Guide

## Overview

The application now supports dynamic image uploads for:
- **Products**
- **Categories**
- **Banners**
- **Blogs**

All images are automatically uploaded to **Cloudinary** and the URLs are stored in MongoDB.

## How to Upload Images

### 1. Products

**Admin Panel → Products → Create/Edit Product**

1. Navigate to `/admin/product/create` or click "Edit" on an existing product
2. Fill in product details (title, description, price, category, etc.)
3. Click "Choose File" in the **Product Image** field
4. Select an image from your computer (`.jpg`, `.png`, `.webp`, `.gif`)
5. Preview will appear below the file input
6. Click "Create Product" or "Update Product"

**Result**: Image is uploaded to Cloudinary and displayed in:
- Product listing (Shop page)
- Product details page
- Featured/Latest/Trending sections
- Cart and Checkout
- Admin product table

---

### 2. Categories

**Admin Panel → Categories → Create/Edit Category**

1. Navigate to `/admin/category/create` or click "Edit" on a category
2. Enter category title
3. Click "Choose File" in the **Category Image** field
4. Select an image
5. Preview appears below
6. Click "Create Category" or "Update Category"

**Result**: Image is displayed in:
- Top Categories section (homepage)
- Admin category table

---

### 3. Banners

**Admin Panel → Banners → Create Banner**

1. Navigate to `/admin/banner/create`
2. Fill in banner details:
   - Title
   - Quote (e.g., "50% off")
   - Description
   - Product ID (optional)
3. Click "Choose File" in the **Banner Image** field
4. Select an image
5. Preview appears below
6. Click "Save Banner"

**Result**: Image is displayed in:
- Hero carousel (homepage)
- Admin banner table

---

### 4. Blogs

**Admin Panel → Blogs → Create Blog**

1. Navigate to `/admin/blog/create`
2. Fill in blog details:
   - Title
   - Description
   - Author
3. Click "Choose File" in the **Blog Image** field
4. Select an image
5. Preview appears below
6. Click "Create Blog"

**Result**: Image is displayed in:
- Latest Blog section (homepage)
- Admin blog table

---

## Technical Details

### Backend

**Models Updated:**
- `Category.model.js` - Added `image` field
- `Banner.model.js` - Added `image` field
- `Blog.model.js` - Already had `image` field

**Controllers Updated:**
- All create/update controllers now handle `req.cloudinary.url`
- Image URL is automatically extracted from Cloudinary response

**Routes Updated:**
- All POST/PATCH routes include middleware chain:
  ```javascript
  upload.single("image") → uploadToCloudinary → checkkFile → controller
  ```

**Middleware:**
- `multer.js` - Handles file upload from form
- `cloudinary.js` - Uploads to Cloudinary
- `checkfiles.js` - Extracts Cloudinary URL

### Frontend

**Forms Updated:**
- `ProductForm.jsx` - Image upload with preview
- `CategoryForm.jsx` - Image upload with preview
- `BannerForm.jsx` - Image upload with preview
- `BlogForm.jsx` - Image upload with preview

**Display Components:**
- All components use fallback logic: `image || img || fallbackPath`
- Admin tables display image thumbnails

**API Calls:**
- All form submissions use `FormData` with `Content-Type: multipart/form-data`
- Axios automatically handles file uploads

---

## Supported Image Formats

- `.jpg` / `.jpeg`
- `.png`
- `.webp`
- `.gif`

**Recommended:**
- Products: 500x500px or higher
- Categories: 300x300px or higher
- Banners: 1200x600px or higher
- Blogs: 800x400px or higher

---

## Cloudinary Configuration

Make sure your `.env` file has:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Get these from: https://cloudinary.com/console

---

## Troubleshooting

### Image not uploading?
1. Check Cloudinary credentials in `.env`
2. Verify file size (max 10MB by default)
3. Check browser console for errors
4. Ensure you're logged in as admin

### Image not displaying?
1. Check if URL is stored in MongoDB (use MongoDB Compass)
2. Verify Cloudinary URL is accessible
3. Check browser network tab for 404 errors
4. Clear browser cache

### Preview not showing?
1. Make sure you selected a valid image file
2. Check browser console for errors
3. Try a different image format

---

## Example Workflow

### Creating a Product with Image

1. Login as admin
2. Go to `/admin/product/create`
3. Fill in:
   - Title: "Modern Office Chair"
   - Description: "Comfortable ergonomic chair"
   - Price: 299
   - Category: Select from dropdown
   - Stock: 50
4. Click "Choose File" → Select `chair1.png`
5. Preview appears
6. Click "Create Product"
7. Product appears in Shop with uploaded image

### Creating a Category with Image

1. Go to `/admin/category/create`
2. Title: "Office Furniture"
3. Click "Choose File" → Select category image
4. Click "Create Category"
5. Category appears in "Top Categories" section with image

---

## Notes

- **Old data**: Existing products/categories without images will show fallback images
- **Public folder**: You can still reference images in `/public` folder by entering the path (e.g., `/chair1.png`) in the image URL field for products
- **Production**: Cloudinary automatically handles CDN, optimization, and transformations
- **Storage**: Images are stored on Cloudinary, not on your server

---

## API Examples

### Create Product with Image (cURL)

```bash
curl -X POST http://localhost:5000/api/v1/product \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "title=Modern Chair" \
  -F "desc=Comfortable chair" \
  -F "price=299" \
  -F "category=CATEGORY_ID" \
  -F "stock=50" \
  -F "image=@/path/to/chair.png"
```

### Create Category with Image

```bash
curl -X POST http://localhost:5000/api/v1/category \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "title=Office Furniture" \
  -F "image=@/path/to/category.png"
```

---

## Summary

✅ All admin forms support image upload
✅ Images automatically uploaded to Cloudinary
✅ URLs stored in MongoDB
✅ Images displayed throughout the app
✅ Preview before upload
✅ Fallback images for old data

**You're all set!** 🎉
