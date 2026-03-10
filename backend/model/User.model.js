import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
    email: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: String },
    address: { type: String },
    city: { type: String },
    zipCode: { type: String },
    role: { type: String, enum: ["admin", "buyer", "seller", "superadmin"], default: "buyer" },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
