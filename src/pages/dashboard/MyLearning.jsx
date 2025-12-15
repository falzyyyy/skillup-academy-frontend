import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Clock, Award } from 'lucide-react';
import { userCourses } from '../../data/mockData';

const MyLearning = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">My Learning</h1>
                <p className="text-gray-500">Pick up where you left off</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                        <div className="relative h-40">
                            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                <Link to={`/dashboard/classroom/${course.id}`} className="bg-white/90 p-3 rounded-full text-primary-600 hover:scale-110 transition-transform">
                                    <PlayCircle size={32} fill="currentColor" className="text-white" />
                                </Link>
                            </div>
                        </div>

                        <div className="p-5 flex flex-col flex-grow">
                            <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                            <p className="text-sm text-gray-500 mb-4">{course.instructor}</p>

                            <div className="mt-auto space-y-3">
                                <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                                    <span>{course.progress}% Complete</span>
                                    {course.progress === 100 && <span className="text-green-600 flex items-center"><Award size={12} className="mr-1" /> Certified</span>}
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                                        style={{ width: `${course.progress}%` }}
                                    ></div>
                                </div>

                                <Link
                                    to={`/dashboard/classroom/${course.id}`}
                                    className="block text-center w-full py-2 bg-gray-50 hover:bg-primary-50 text-gray-900 hover:text-primary-700 font-bold text-sm rounded-lg transition-colors border border-gray-200 hover:border-primary-200 mt-4"
                                >
                                    {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyLearning;
