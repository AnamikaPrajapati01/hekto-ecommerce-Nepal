import mongoose from "mongoose";

const { Schema } = mongoose;
const ObjectId = mongoose.Types.ObjectId;
const orderSchema = new Schema({
    user: { type: ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    items: [{
        product: { type: ObjectId, ref: "Product" },
        quantity: { type: Number, default: 1 },
        price: { type: Number },
    }],
    total: { type: Number, default: 0 },
    shippingAddress: {
        address: String,
        city: String,
        zipCode: String,
        country: String,
    },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
