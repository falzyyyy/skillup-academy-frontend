import React from 'react';
import { Star, User, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <Link to={`/course/${course.id}`} className="group block h-full">
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden h-full flex flex-col border border-gray-100">
                <div className="relative">
                    <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {course.bestseller && (
                        <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded shadow-sm">
                            Bestseller
                        </span>
                    )}
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <div className="text-xs text-primary-600 font-semibold mb-2 uppercase tracking-wide">
                        {course.category}
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                        {course.title}
                    </h3>

                    <div className="flex items-center text-gray-500 text-xs mb-3 space-x-3">
                        <div className="flex items-center">
                            <User size={14} className="mr-1" />
                            <span>{course.instructor}</span>
                        </div>
                        <div className="flex items-center">
                            <Users size={14} className="mr-1" />
                            <span>{course.total_students.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="flex items-center mb-4">
                        <span className="text-yellow-500 font-bold mr-1">{course.rating}</span>
                        <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={14}
                                    className={i < Math.floor(course.rating) ? "fill-current" : "text-gray-300"}
                                />
                            ))}
                        </div>
                        <span className="text-gray-400 text-xs ml-2">({course.total_students})</span>
                    </div>

                    <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-900">
                                {formatPrice(course.price)}
                            </span>
                            {course.original_price && (
                                <span className="text-xs text-gray-400 line-through">
                                    {formatPrice(course.original_price)}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
