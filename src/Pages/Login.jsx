/**
 * Login / Register page
 * Toggle between login and register. After success, redirect to home.
 */

import React, { useState } from "react";
import { toast } from "react-toastify";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../useAuth";
import PageHeader from "../Components/PageHeader";

function Login() {
    const navigate = useNavigate();
    const { login, register, isLoggedIn } = useAuth();

    const [isLoginMode, setIsLoginMode] = useState(true);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        zipCode: ""
    });

    if (isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let result;
            if (isLoginMode) {
                result = await login(formData.email, formData.password);
            } else {
                result = await register(formData);
            }

            if (result && result.success) {
                toast.success(isLoginMode ? "Logged in successfully!" : "Account created successfully!");
                navigate("/");
            } else {
                toast.error(result?.message || "Something went wrong");
            }

        } catch (err) {
            console.error(err)
            toast.error("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="py-20 font-sans bg-white">
                <div className="container mx-auto px-4 max-w-7xl flex justify-center">
                    <div className="w-full max-w-[544px] shadow-[0_0_25px_10px_rgba(248,248,251,1)] p-12 bg-white rounded-sm">
                        <div className="text-center mb-9">
                            <h2 className="text-[#000000] text-3xl font-bold mb-2">
                                {isLoginMode ? "Login" : "Register"}
                            </h2>
                            <p className="text-[#9096B2] text-sm">
                                Please {isLoginMode ? "login" : "fill in"} your details below
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {!isLoginMode && (
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                    />
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                    />
                                </div>
                            )}

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                            />

                            {!isLoginMode && (
                                <>
                                    <input
                                        type="text"
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                    />
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Street Address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="City"
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                        />
                                        <input
                                            type="text"
                                            name="zipCode"
                                            placeholder="Zip Code"
                                            value={formData.zipCode}
                                            onChange={handleChange}
                                            required
                                            className="w-full border border-[#C2C5E1] px-4 py-3 outline-none text-[#9096B2] focus:border-[#FB2E86]"
                                        />
                                    </div>
                                </>
                            )}

                            {isLoginMode && (
                                <p className="text-[#9096B2] text-sm hover:text-[#FB2E86] cursor-pointer">
                                    Forgot your password?
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#FB2E86] text-white py-3 font-bold rounded-sm transition hover:bg-[#e02676] disabled:opacity-50"
                            >
                                {loading ? "Processing..." : (isLoginMode ? "Sign In" : "Create Account")}
                            </button>

                            <p className="text-[#9096B2] text-sm text-center">
                                {isLoginMode ? "Don't have an account?" : "Already have an account?"}
                                <span
                                    onClick={() => setIsLoginMode(!isLoginMode)}
                                    className="ml-1 cursor-pointer hover:underline text-indigo-500"
                                >
                                    {isLoginMode ? "Create account" : "Back to login"}
                                </span>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;
