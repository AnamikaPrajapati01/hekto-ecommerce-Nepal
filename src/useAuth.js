/**
 * useAuth - Hook to access login state and auth functions.
 * Returns: { user, token, isLoggedIn, login, register, logout, addOrder, clearOrders }
 */

import { useContext } from 'react';
import { AuthContext } from './contexts/AuthContext';

export const useAuth = () => useContext(AuthContext);
