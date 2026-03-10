/**
 * Layout - Wrapper for public pages (Home, Shop, Cart, etc.)
 * Shows Header, then the page content (Outlet), then Footer.
 */

import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;
