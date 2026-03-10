import React from 'react';

function PageHeader({ title, breadcrumb }) {
    return (
        <div className="bg-[#F6F5FF] py-24 mb-20 font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <h1 className="text-4xl font-bold text-[#101750] mb-2">{title}</h1>
                <div className="flex gap-2 text-sm font-medium">
                    <span className="text-black">Home</span>
                    <span className="text-black">.</span>
                    <span className="text-black">Pages</span>
                    <span className="text-black">.</span>
                    <span className="text-[#FB2E86]">{breadcrumb}</span>
                </div>
            </div>
        </div>
    );
}

export default PageHeader;
