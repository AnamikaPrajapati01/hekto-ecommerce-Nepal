/**
 * Main Router
 * Combines all route files and mounts them under /api/v1
 * Example: /api/v1/user, /api/v1/product, etc.
 */

import express from "express"
import userRouter from "./user.router.js"
import categoryRouter from "./category.router.js"
import bannerRouter from "./banner.router.js"
import orderRouter from "./order.router.js"
import blogRouter from "./blog.router.js"
import productRouter from "./product.router.js"

const router = express.Router();

// List of all API route groups
const allRouters = [
    { path: "/user", router: userRouter },
    { path: "/category", router: categoryRouter },
    { path: "/product", router: productRouter },
    { path: "/banner", router: bannerRouter },
    { path: "/order", router: orderRouter },
    { path: "/blog", router: blogRouter },
];

// Mount each router at its path
for (let i = 0; i < allRouters.length; i++) {
    const route = allRouters[i];
    router.use(route.path, route.router);
}

export default router;