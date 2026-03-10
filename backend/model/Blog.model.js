import mongoose from "mongoose";

const { Schema } = mongoose;
const blogSchema = new Schema({
    title: { type: String, required: true },
    desc: { type: String },
    author: { type: String, default: "Admin" },
    image: { type: String },
}, { timestamps: true });

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
