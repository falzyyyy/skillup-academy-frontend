import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Home, Settings, LogOut, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const links = [
        { name: 'My Learning', icon: BookOpen, path: '/dashboard' },
        { name: 'Browse Courses', icon: Home, path: '/' },
        { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-100 z-30 transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'
                }`}
        >
            <div className="h-16 flex items-center justify-center border-b border-gray-100 relative">
                <div className="flex items-center text-primary-600 font-bold text-xl">
                    <GraduationCap size={28} />
                    {isOpen && <span className="ml-2">SkillUp</span>}
                </div>

                <button
                    onClick={toggleSidebar}
                    className="absolute -right-3 top-6 bg-white border border-gray-100 rounded-full p-1 shadow-sm text-gray-500 hover:text-primary-600"
                >
                    {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                </button>
            </div>

            <div className="flex-grow py-6 flex flex-col gap-2 overflow-y-auto">
                {links.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        end={link.path === '/dashboard'}
                        className={({ isActive }) => `
              relative flex items-center px-6 py-3 text-sm font-medium transition-colors
              ${isActive
                                ? 'text-primary-600 bg-primary-50 border-r-4 border-primary-600'
                                : 'text-gray-500 hover:text-primary-600 hover:bg-gray-50'
                            }
            `}
                    >
                        <link.icon size={20} />
                        <span className={`ml-3 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>
                            {link.name}
                        </span>
                    </NavLink>
                ))}
            </div>

            <div className="p-4 border-t border-gray-100">
                <button className="flex items-center w-full px-2 py-2 text-gray-500 hover:text-red-500 transition-colors text-sm font-medium">
                    <LogOut size={20} />
                    {isOpen && <span className="ml-3">Log Out</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
