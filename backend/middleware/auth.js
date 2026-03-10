/**
 * Auth Middleware
 * Protects routes - only logged-in users (or admins) can access them.
 */

import jwt from "jsonwebtoken"
import { secret } from "../config/config.js";

/**
 * Check if user is logged in.
 * Gets the token from the Authorization header (format: "Bearer TOKEN").
 */
export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader ? authHeader.split(" ")[1] : null;

    if (!token) {
        return res.status(403).send({ message: "Please authenticate" });
    }

    try {
        const user = jwt.verify(token, secret);
        req.user = user;  // Add user info to request for use in controllers
        next();
    } catch (err) {
        return res.status(403).send({ message: "Invalid or expired token" });
    }
};

/**
 * Check if user is admin. Must be used AFTER authenticate middleware.
 */
export const isAdmin = (req, res, next) => {
    const user = req.user;

    if (user && (user.role === "admin" || user.role === "superadmin")) {
        next();
    } else {
        res.status(403).send({
            message: "You do not have permission to perform this action"
        });
    }
};
