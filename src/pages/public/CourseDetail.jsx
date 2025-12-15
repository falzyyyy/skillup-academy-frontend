import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Globe, Award, PlayCircle, CheckCircle, MessageSquare } from 'lucide-react';
import { courses, testimonials } from '../../data/mockData';
import Accordion from '../../components/ui/Accordion';

const CourseDetail = () => {
    const { id } = useParams();
    const course = courses.find(c => c.id === parseInt(id)) || courses[0];
    const [activeTab, setActiveTab] = useState('about');

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="pb-32">
            {/* Header */}
            <div className="bg-gray-900 text-white pt-12 pb-24">
                <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center space-x-2 text-primary-400 text-sm font-bold uppercase tracking-wide">
                            <span>{course.category}</span>
                            <span>&bull;</span>
                            <span>Best Seller</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
                            {course.title}
                        </h1>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            {course.description}
                        </p>

                        <div className="flex items-center space-x-6 text-sm">
                            <div className="flex items-center text-yellow-400 space-x-1">
                                <span className="font-bold text-lg">{course.rating}</span>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} className={i < Math.floor(course.rating) ? "fill-current" : "text-gray-700"} />
                                    ))}
                                </div>
                                <span className="underline ml-2 text-gray-400">({course.total_students} ratings)</span>
                            </div>

                            <div className="flex items-center text-gray-300">
                                <Globe size={16} className="mr-2" /> English
                            </div>

                            <div className="flex items-center text-gray-300">
                                <Clock size={16} className="mr-2" /> Last updated Dec 2024
                            </div>
                        </div>

                        <div className="flex items-center space-x-3 pt-4">
                            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-10 h-10 rounded-full" alt={course.instructor} />
                            <div>
                                <p className="text-sm text-gray-400">Created by <span className="text-white hover:underline cursor-pointer font-medium">{course.instructor}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-3 gap-12 -mt-16 sticky top-20 z-0">
                <div className="lg:col-span-2">
                    {/* Tabs */}
                    <div className="bg-white rounded-t-xl border-b border-gray-200 sticky top-[72px] z-30 shadow-sm">
                        <div className="flex">
                            {['about', 'content', 'reviews'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-4 font-bold text-sm uppercase items-center flex border-b-2 transition-colors ${activeTab === tab ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-900'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-b-xl p-8 shadow-sm border border-gray-100 min-h-[500px]">
                        {activeTab === 'about' && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold">What you'll learn</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className="flex items-start space-x-3">
                                            <CheckCircle size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600 text-sm">Master the core concepts of the subject including advanced techniques.</span>
                                        </div>
                                    ))}
                                </div>

                                <h3 className="text-2xl font-bold pt-6">Requirements</h3>
                                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                                    <li>No prior knowledge required.</li>
                                    <li>A computer with internet access.</li>
                                    <li>Willingness to learn.</li>
                                </ul>
                            </div>
                        )}

                        {activeTab === 'content' && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-2xl font-bold">Course Content</h3>
                                    <span className="text-sm text-gray-500">10 Sections &bull; 45 Lectures &bull; 12h 30m</span>
                                </div>
                                {course.syllabus && course.syllabus.length > 0 ? (
                                    <Accordion items={course.syllabus.map(chapter => ({
                                        title: <div className="flex justify-between w-full pr-8"><span className="font-bold">{chapter.title}</span><span className="text-xs text-gray-400 font-normal">{chapter.lessons.length} lectures</span></div>,
                                        content: (
                                            <ul className="space-y-3">
                                                {chapter.lessons.map(lesson => (
                                                    <li key={lesson.id} className="flex justify-between items-center text-sm group cursor-pointer hover:bg-gray-100 p-2 rounded">
                                                        <div className="flex items-center space-x-3">
                                                            <PlayCircle size={16} className="text-gray-400 group-hover:text-primary-600" />
                                                            <span className="text-gray-700 group-hover:text-primary-700">{lesson.title}</span>
                                                        </div>
                                                        <span className="text-gray-400 text-xs">{lesson.duration}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )
                                    }))} />
                                ) : (
                                    <p className="text-gray-500 italic">Syllabus details coming soon.</p>
                                )}
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="space-y-8">
                                <h3 className="text-2xl font-bold">Student Feedback</h3>
                                <div className="flex items-center space-x-4 mb-8">
                                    <div className="bg-yellow-50 text-yellow-600 font-black text-4xl p-4 rounded-xl text-center">
                                        4.8
                                        <div className="text-xs font-normal mt-1 opacity-75">Course Rating</div>
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        {[5, 4, 3, 2, 1].map(star => (
                                            <div key={star} className="flex items-center text-xs text-gray-500">
                                                <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden mr-2">
                                                    <div className="h-full bg-yellow-400" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : 5}%` }}></div>
                                                </div>
                                                <div className="flex text-yellow-400">
                                                    {[...Array(5)].map((_, i) => <Star key={i} size={10} className={i < star ? "fill-current" : "text-gray-200"} />)}
                                                </div>
                                                <span className="ml-2">{star === 5 ? '70%' : '5%'}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {testimonials.map(t => (
                                        <div key={t.id} className="border-b border-gray-100 pb-6 last:border-0">
                                            <div className="flex items-center space-x-3 mb-3">
                                                <img src={t.avatar_url} className="w-10 h-10 rounded-full" alt={t.name} />
                                                <div>
                                                    <h5 className="font-bold text-sm text-gray-900">{t.name}</h5>
                                                    <div className="flex text-yellow-400">
                                                        {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < t.rating ? "fill-current" : "text-gray-300"} />)}
                                                    </div>
                                                </div>
                                                <span className="text-xs text-gray-400 ml-auto">2 weeks ago</span>
                                            </div>
                                            <p className="text-gray-600 text-sm leading-relaxed">{t.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar/Floating Card */}
                <div className="relative z-10">
                    <div className="bg-white p-2 rounded-2xl shadow-xl sticky top-24 border border-gray-200">
                        <div className="relative rounded-xl overflow-hidden mb-4 group cursor-pointer">
                            <img src={course.thumbnail} className="w-full h-48 object-cover" alt="Preview" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PlayCircle size={64} className="text-white fill-black/50" />
                            </div>
                            <div className="absolute bottom-4 left-0 right-0 text-center font-bold text-white text-sm">Preview this course</div>
                        </div>

                        <div className="p-4">
                            <div className="flex items-end space-x-2 mb-4">
                                <span className="text-3xl font-black text-gray-900">{formatPrice(course.price)}</span>
                                <span className="text-gray-400 line-through mb-1">{formatPrice(course.original_price)}</span>
                            </div>

                            <div className="space-y-3 mb-6">
                                <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary-200 transition-all transform hover:scale-105">
                                    Buy Now
                                </button>
                                <button className="w-full bg-white border border-gray-900 text-gray-900 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                                    Add to Cart
                                </button>
                            </div>

                            <div className="space-y-4 text-sm text-gray-600">
                                <p className="font-bold text-gray-900">This course includes:</p>
                                <div className="space-y-2">
                                    <div className="flex items-center"><PlayCircle size={16} className="mr-3 text-gray-400" /> 12.5 hours on-demand video</div>
                                    <div className="flex items-center"><Award size={16} className="mr-3 text-gray-400" /> Certificate of completion</div>
                                    <div className="flex items-center"><MessageSquare size={16} className="mr-3 text-gray-400" /> Access on mobile and TV</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky Bottom Bar Mobile */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-2xl z-50 flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="text-lg font-bold text-gray-900">{formatPrice(course.price)}</span>
                    <span className="text-xs text-gray-500 line-through">{formatPrice(course.original_price)}</span>
                </div>
                <button className="bg-primary-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg">
                    Buy Now
                </button>
            </div>
        </div>
    );
};

export default CourseDetail;
