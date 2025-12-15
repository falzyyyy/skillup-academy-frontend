import React from 'react';
import { Bell, Search } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="bg-white h-16 border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-20">
            <div className="flex items-center text-gray-400 bg-gray-50 px-4 py-2 rounded-lg w-96">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search for courses..."
                    className="bg-transparent border-none outline-none ml-2 text-sm w-full text-gray-700"
                />
            </div>

            <div className="flex items-center space-x-6">
                <button className="relative text-gray-500 hover:text-primary-600 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center space-x-3 pl-6 border-l border-gray-100">
                    <div className="text-right hidden md:block">
                        <h4 className="text-sm font-bold text-gray-900">Naufal Nazhif</h4>
                        <p className="text-xs text-gray-500">Student</p>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&h=128&q=80"
                        alt="User"
                        className="w-9 h-9 rounded-full object-cover border-2 border-gray-100"
                    />
                </div>
            </div>
        </header>
    );
};

export default Topbar;
