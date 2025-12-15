import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Play, CheckCircle, Lock, Menu } from 'lucide-react';
import { courses } from '../../data/mockData';
import Accordion from '../../components/ui/Accordion';

const Classroom = () => {
    const { courseId } = useParams();
    const course = courses.find(c => c.id === parseInt(courseId)) || courses[0];
    const [currentLesson, setCurrentLesson] = useState(course.syllabus[0]?.lessons[0] || { title: "Introduction", duration: "10:00" });
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] -m-8">
            {/* Top Navigation for Classroom */}
            <div className="bg-gray-900 text-white p-4 flex items-center justify-between shadow-md z-20">
                <div className="flex items-center space-x-4">
                    <Link to="/dashboard" className="hover:bg-gray-800 p-2 rounded-lg transition-colors">
                        <ChevronLeft size={24} />
                    </Link>
                    <div>
                        <h1 className="font-bold text-lg leading-tight line-clamp-1">{course.title}</h1>
                    </div>
                </div>
                <div className="text-sm font-medium bg-gray-800 px-4 py-2 rounded-full">
                    Progress: 40%
                </div>
            </div>

            <div className="flex flex-grow overflow-hidden">
                {/* Main Content (Video) */}
                <div className="flex-grow bg-black flex flex-col items-center justify-center relative overflow-y-auto">
                    <div className="w-full max-w-5xl aspect-video bg-gray-800 shadow-2xl relative group">
                        {/* Mock Video Player */}
                        <img src={course.thumbnail} className="w-full h-full object-cover opacity-50" alt="Video Placeholder" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <button className="bg-primary-600 text-white p-6 rounded-full shadow-2xl hover:scale-110 transition-transform hover:shadow-primary-500/50">
                                <Play size={48} fill="currentColor" className="ml-2" />
                            </button>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <h3 className="font-bold text-lg">{currentLesson.title}</h3>
                        </div>
                    </div>

                    <div className="w-full max-w-5xl p-8 text-white">
                        <h2 className="text-2xl font-bold mb-4">{currentLesson.title}</h2>
                        <p className="text-gray-400">
                            In this lesson, we will cover the fundamentals of the topic. Make sure to download the resources below.
                        </p>
                    </div>
                </div>

                {/* Course Sidebar (Playlist) */}
                <div className={`${isSidebarOpen ? 'w-96' : 'w-0'} bg-white border-l border-gray-200 transition-all duration-300 flex flex-col relative`}>
                    {/* Toggle Button */}
                    <button
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="absolute top-4 -left-10 bg-white p-2 rounded-l-md shadow-md border-y border-l border-gray-200 text-gray-600 hover:text-primary-600 z-10"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="p-4 border-b border-gray-100 font-bold text-gray-900 bg-gray-50">
                        Course Content
                    </div>

                    <div className="overflow-y-auto flex-grow">
                        {course.syllabus.map((chapter, index) => (
                            <div key={index} className="border-b border-gray-100">
                                <div className="bg-gray-50/50 p-4 font-bold text-sm text-gray-800 sticky top-0">
                                    Section {index + 1}: {chapter.title}
                                </div>
                                <div>
                                    {chapter.lessons.map((lesson, lIndex) => (
                                        <button
                                            key={lIndex}
                                            onClick={() => setCurrentLesson(lesson)}
                                            className={`w-full text-left p-4 flex items-start space-x-3 hover:bg-gray-50 transition-colors border-l-4 ${currentLesson.id === lesson.id
                                                ? 'bg-primary-50 border-primary-600'
                                                : 'border-transparent'
                                                }`}
                                        >
                                            <div className="mt-1">
                                                {lIndex === 0 && index === 0 ? (
                                                    <CheckCircle size={16} className="text-green-500" />
                                                ) : currentLesson.id === lesson.id ? (
                                                    <Play size={16} className="text-primary-600 fill-current" />
                                                ) : (
                                                    <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                                                )}
                                            </div>
                                            <div>
                                                <p className={`text-sm font-medium ${currentLesson.id === lesson.id ? 'text-primary-700' : 'text-gray-700'}`}>
                                                    {lesson.title}
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">{lesson.duration}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Classroom;
