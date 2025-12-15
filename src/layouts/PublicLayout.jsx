import React from 'react';
import { Outlet } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';

const PublicLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
            <PublicNavbar />
            <main className="flex-grow pt-16">
                {/* pt-16 to offset fixed navbar */}
                <Outlet />
            </main>
            <PublicFooter />
        </div>
    );
};

export default PublicLayout;
