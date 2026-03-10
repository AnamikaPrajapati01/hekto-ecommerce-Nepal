/**
 * Auth Context (Authentication Provider)
 * Stores logged-in user info and provides login, register, logout functions.
 * Use useAuth() hook in any component to access user data.
 */

import React, { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from './constants';
import { AuthContext } from './contexts/AuthContext';

/** Load saved user from localStorage when app starts (keeps user logged in on refresh) */
const initializeUser = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        return JSON.parse(savedUser);
    }
    return null;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(initializeUser);
    const [token, setToken] = useState(localStorage.getItem('token') || null);

    /** Log in with email and password */
    const login = async (email, password) => {
        try {
            const response = await axios.post(`${BASE_URL}/user/login`, { email, password });
            const userData = response.data.user;
            const tokenFromServer = response.data.token;

            setUser(userData);
            setToken(tokenFromServer);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('token', tokenFromServer);

            return { success: true };
        } catch (error) {
            const errorMessage = error.response && error.response.data && error.response.data.message
                ? error.response.data.message
                : 'Login failed';
            return { success: false, message: errorMessage };
        }
    };

    /** Register a new user */
    const register = async (userData) => {
        try {
            const response = await axios.post(`${BASE_URL}/user/signup`, userData);
            const newUser = response.data.user;
            const tokenFromServer = response.data.token;

            setUser(newUser);
            setToken(tokenFromServer);
            localStorage.setItem('user', JSON.stringify(newUser));
            localStorage.setItem('token', tokenFromServer);

            return { success: true };
        } catch (error) {
            const errorMessage = error.response && error.response.data && error.response.data.message
                ? error.response.data.message
                : 'Registration failed';
            return { success: false, message: errorMessage };
        }
    };

    /** Log out - clear user and token */
    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        setToken(null);
    };

    /** Add an order to the user's order list */
    const addOrder = (order) => {
        if (!user) return;
        const existingOrders = user.orders || [];
        const updatedUser = { ...user, orders: [...existingOrders, order] };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
    };

    /** Clear all orders from user profile */
    const clearOrders = () => {
        if (!user) return;
        const updatedUser = { ...user, orders: [] };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
    };

    // isLoggedIn is true when user exists (!! converts to boolean)
    const isLoggedIn = user !== null;

    return (
        <AuthContext.Provider value={{ user, token, isLoggedIn, login, register, logout, addOrder, clearOrders }}>
            {children}
        </AuthContext.Provider>
    );
};



