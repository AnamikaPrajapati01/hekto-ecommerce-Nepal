/**
 * Error Handler Middleware
 * Catches all errors and sends a proper JSON response.
 * In development mode, includes stack trace for debugging.
 */

import { node_env } from "../config/config.js"

export const handleError = (err, req, res, next) => {
    let status = 500
    let message = "Internal Server Error"

    if (err.name === "ValidationError") {
        status = 400
        message = err.message
    } else if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
        status = 403
        message = "Invalid or expired token"
    } else if (err.status) {
        status = err.status
        message = err.message || message
    }

    if (node_env === "development") {
        console.error("Error:", err)
        return res.status(status).json({ message: message, stack: err.stack })
    }
    res.status(status).json({ message })
}