import User from "../model/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Joi from "joi";
import { secret } from "../config/config.js";

const userSchema = Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().optional(),
    address: Joi.string().optional(),
    city: Joi.string().optional(),
    zipCode: Joi.string().optional(),
    role: Joi.string().optional(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export const createUser = async (req, res, next) => {
    try {
        const { error, value } = userSchema.validate(req.body);
        if (error) return res.status(400).send({ message: error.details[0].message });
        const existingUser = await User.findOne({ email: value.email });
        if (existingUser) return res.status(400).send({ message: "Email already registered" });

        const hashedPassword = bcrypt.hashSync(value.password, 10);
        const user = await User.create({ ...value, password: hashedPassword });

        const userObject = user.toObject();
        delete userObject.password;

        const token = jwt.sign({ ...userObject }, secret);
        res.status(201).send({ message: "Registration successful", token, user: userObject });
    } catch (err) {
        next(err);
    }
}

export const login = async (req, res, next) => {
    try {
        console.log("Login request body:", req.body); // Debug log
        const { error, value } = loginSchema.validate(req.body);
        if (error) return res.status(400).send({ message: error.details[0].message });
        const user = await User.findOne({ email: value.email });
        if (!user) return res.status(403).send({ message: "Invalid email or password" });

        const match = await bcrypt.compare(value.password, user.password);
        if (!match) return res.status(403).send({ message: "Invalid email or password" });

        const userObject = user.toObject();
        delete userObject.password;

        const token = jwt.sign({ ...userObject }, secret);
        res.status(200).send({ message: "Login successful", token, user: userObject });
    } catch (err) {
        next(err);
    }
}
