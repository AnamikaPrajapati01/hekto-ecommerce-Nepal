/**
 * Cart Context
 * Manages shopping cart state (add, remove, update quantity).
 * Cart is saved to localStorage so it persists on page refresh.
 * Use useCart() hook in any component to access cart data.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

/**
 * Convert price to number (handles both number and string like "$99.99")
 */
const getPriceAsNumber = (item) => {
    if (typeof item.price === 'number') return item.price;
    if (typeof item.price === 'string') {
        const cleaned = item.price.replace(/[^0-9.-]+/g, '');  // Remove non-numeric chars
        const parsed = parseFloat(cleaned);
        return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
};

/** Hook to use cart - must be used inside CartProvider */
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    // Load saved cart from localStorage on first load
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    /** Add product to cart or increase quantity if already in cart */
    const addToCart = (product) => {
        const productId = product._id || product.id;
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => (item._id || item.id) === productId);
            if (existingItem) {
                return prevItems.map((item) =>
                    (item._id || item.id) === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevItems, { ...product, _id: productId, id: productId, quantity: 1 }];
        });
    };

    /** Remove product from cart */
    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => (item._id || item.id) !== productId));
    };

    /** Change quantity of a product in cart */
    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) return;
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                (item._id || item.id) === productId ? { ...item, quantity } : item
            )
        );
    };

    /** Empty the cart */
    const clearCart = () => {
        setCartItems([]);
    };

    // Calculate total price: sum of (price * quantity) for each item
    const cartTotal = cartItems.reduce((total, item) => {
        return total + getPriceAsNumber(item) * (item.quantity || 1);
    }, 0);

    // Total number of items (counting quantity of each)
    const cartCount = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartTotal,
                cartCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
