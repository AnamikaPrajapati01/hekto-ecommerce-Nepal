import Joi from "joi";
import Order from "../model/Order.model.js";

const orderSchema = Joi.object({
    items: Joi.array().items(
        Joi.object({
            product: Joi.string().required(),
            quantity: Joi.number().min(1).required(),
            price: Joi.number().min(0).required(),
        })
    ).min(1).required(),
    total: Joi.number().min(0).required(),
    shippingAddress: Joi.object({
        address: Joi.string().optional(),
        city: Joi.string().optional(),
        zipCode: Joi.string().optional(),
        country: Joi.string().optional(),
    }).optional(),
});

export const createOrder = async (req, res, next) => {
    try {
        const { error, value } = orderSchema.validate(req.body);
        if (error) return res.status(400).send({ message: error.details[0].message });

        const order = await Order.create({
            user: req.user._id,
            items: value.items,
            total: value.total,
            shippingAddress: value.shippingAddress || {},
            status: "pending",
        });

        const populated = await Order.findById(order._id)
            .populate("items.product", "title image price")
            .populate("user", "-password");

        res.status(201).send({ message: "Order created successfully", data: populated });
    } catch (err) {
        next(err);
    }
};

export const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate("items.product", "title image price")
            .sort({ createdAt: -1 });
        res.status(200).send({ message: "Orders fetched", data: orders });
    } catch (err) {
        next(err);
    }
};

export const getOrderById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await Order.findById(id)
            .populate("items.product", "title image price")
            .populate("user", "-password");
        if (!order) return res.status(404).send({ message: "Order not found" });
        if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin" && req.user.role !== "superadmin") {
            return res.status(403).send({ message: "Unauthorized" });
        }
        res.status(200).send({ message: "Order fetched", data: order });
    } catch (err) {
        next(err);
    }
};

export const getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({})
            .populate("items.product", "title image price")
            .populate("user", "firstName lastName email")
            .sort({ createdAt: -1 });
        res.status(200).send({ message: "All orders fetched", data: orders });
    } catch (err) {
        next(err);
    }
};

export const updateOrderStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const validStatuses = ["pending", "completed"];
        if (!validStatuses.includes(status)) {
            return res.status(400).send({ message: "Invalid status" });
        }
        const order = await Order.findByIdAndUpdate(id, { status }, { new: true })
            .populate("items.product", "title image price")
            .populate("user", "-password");
        if (!order) return res.status(404).send({ message: "Order not found" });
        res.status(200).send({ message: "Order updated", data: order });
    } catch (err) {
        next(err);
    }
};
