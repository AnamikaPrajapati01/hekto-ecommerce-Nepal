import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../Components/PageHeader';
import Logos from '../Components/Logos';

function NotFound() {
    return (
        <div className="bg-white font-sans">

            <div className="container mx-auto px-4 max-w-7xl text-center py-20">
                {/* 404 Illustration */}
                <div className="max-w-4xl mx-auto mb-12 transform hover:scale-105 transition-transform duration-500">
                    <img
                        src="/404.png"
                        alt="404 Not Found"
                        className="w-full h-auto mx-auto drop-shadow-sm"
                    />
                </div>

                <h2 className="text-[#151875] font-bold text-3xl mb-8 leading-tight">oops! The page you requested was not found!</h2>

                <Link
                    to="/"
                    className="inline-block bg-[#FB2E86] text-white px-10 py-3 rounded-sm font-semibold text-sm hover:bg-[#e02676] transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
                >
                    Back To Home
                </Link>
            </div>

            {/* Logos Bar */}
            <div className="py-20">
                <Logos />
            </div>
        </div>
    );
}

export default NotFound;
