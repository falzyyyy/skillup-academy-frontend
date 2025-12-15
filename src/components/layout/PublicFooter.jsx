import React from 'react';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const PublicFooter = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-white mb-4">
                            <GraduationCap size={28} className="text-primary-400" />
                            <span className="font-bold text-xl">SkillUp Academy</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering learners worldwide with cutting-edge skills for the future workforce.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-600 transition-colors"><Facebook size={18} /></a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-600 transition-colors"><Twitter size={18} /></a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-600 transition-colors"><Instagram size={18} /></a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary-600 transition-colors"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">All Courses</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Become an Instructor</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Testimonials</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">blog</a></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Categories</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Web Development</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Data Science</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">UI/UX Design</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Digital Marketing</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Business</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold mb-6 text-lg">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start">
                                <MapPin size={18} className="mr-3 text-primary-400 mt-0.5" />
                                <span>Jl. Teknologi No. 10, Jakarta Selatan, 12000, Indonesia</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={18} className="mr-3 text-primary-400" />
                                <span>+62 21 555 0199</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="mr-3 text-primary-400" />
                                <span>hello@skillup.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} SkillUp Academy. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PublicFooter;
