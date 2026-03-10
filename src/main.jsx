/**
 * Entry point - mounts the React app into index.html
 * Provider order: ErrorBoundary wraps everything, then Auth, then Cart, then Wishlist, then App
 */

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './ErrorBoundary.jsx'
import { AuthProvider } from './AuthContext'
import { CartProvider } from './CartContext'
import { WishlistProvider } from './WishlistContext'

const container = document.getElementById('root');

if (!container) {
  console.error("FATAL: Root element not found in index.html!");
} else {
  const root = createRoot(container);
  root.render(
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <App />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
