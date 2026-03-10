/**
 * AuthContext - A shared "container" for user/login state.
 * AuthProvider (in AuthContext.jsx) fills it with user data.
 * useAuth() hook lets any component read user and login/logout functions.
 */

import { createContext } from 'react';

export const AuthContext = createContext();
