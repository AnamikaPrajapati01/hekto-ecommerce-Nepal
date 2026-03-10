/**
 * Wishlist Context
 * Manages wishlist/saved items. Saved to localStorage.
 * Use useWishlist() hook in any component to access wishlist.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

/** Hook to use wishlist - must be used inside WishlistProvider */
export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};

/** Get product ID (MongoDB uses _id, some APIs use id) */
const getItemId = (item) => item._id || item.id;

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState(() => {
        const savedWishlist = localStorage.getItem('wishlist');
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    // Save wishlist to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    /** Add product to wishlist (skip if already in list) */
    const addToWishlist = (product) => {
        const productId = getItemId(product);
        setWishlistItems((prevItems) => {
            const alreadyInList = prevItems.some((item) => getItemId(item) === productId);
            if (alreadyInList) return prevItems;
            return [...prevItems, { ...product, _id: productId, id: productId }];
        });
    };

    /** Remove product from wishlist */
    const removeFromWishlist = (productId) => {
        setWishlistItems((prevItems) => prevItems.filter((item) => getItemId(item) !== productId));
    };

    /** Clear the entire wishlist */
    const clearWishlist = () => {
        setWishlistItems([]);
    };

    const wishlistCount = wishlistItems.length;

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                clearWishlist,
                wishlistCount,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};
