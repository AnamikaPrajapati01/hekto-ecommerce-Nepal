/**
 * Main Express App
 * Sets up the server, middleware, and routes.
 */
import dotenv from "dotenv";
dotenv.config();
import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import process from "node:process"
import router from "./router/index.js"
import { handleError } from "./middleware/handleError.js"
import cors from "cors"

// In ES modules, __dirname is not available. We create it from import.meta.url:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "../uploads");

const app = express();
app.use(express.json())
app.use(express.urlencoded())
app.use(cors(
    {
        origin: process.env.FRONTEND_URL || "http://localhost:5174",
        credentials: true,
    }
))

app.get("/", (req, res) => {
    res.status(200).send({
        message: `Server is running at port ${process.env.PORT || 5000} in ${process.env.NODE_ENV || "development"} mode`
    })
})


app.use("/api/v1",router)
app.use('/uploads', express.static(uploadDir));
app.use(handleError)


export default app