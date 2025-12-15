import React from 'react';
import { ArrowRight, Code, PenTool, Database, BarChart, Play } from 'lucide-react';
import { courses, testimonials } from '../../data/mockData';
import CourseCard from '../../components/ui/CourseCard';
import TestimonialSlider from '../../components/ui/TestimonialSlider';
import Accordion from '../../components/ui/Accordion';

const Home = () => {
    const categories = [
        { name: 'Development', icon: Code, count: '120+ Courses' },
        { name: 'Design', icon: PenTool, count: '80+ Courses' },
        { name: 'Data Science', icon: Database, count: '50+ Courses' },
        { name: 'Marketing', icon: BarChart, count: '40+ Courses' },
    ];

    const faqs = [
        { title: "Can I watch the courses offline?", content: "Yes! Once you purchase a course, you can download the lessons on our mobile app to watch offline anytime." },
        { title: "Do I get a certificate?", content: "Absolutely. Every course completion comes with an industry-recognized certificate." },
        { title: "What is the refund policy?", content: "We offer a 30-day money-back guarantee if you are not satisfied with the course content." },
    ];

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0 bg-primary-50/50 transform -skew-y-3 origin-top-left scale-110"></div>
                <div className="container mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <span className="text-primary-600 font-bold tracking-wider uppercase text-sm bg-primary-100 px-3 py-1 rounded-full">
                            Unlock Your Potential
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">
                            Master New Skills, <br />
                            <span className="text-primary-600">Build Your Future.</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-lg">
                            Learn from industry experts and join a community of millions of learners.
                            High-quality courses in tech, design, business, and more.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full font-bold text-lg shadow-xl shadow-primary-200 hover:shadow-2xl hover:scale-105 transition-all flex items-center">
                                Start Learning Now <ArrowRight size={20} className="ml-2" />
                            </button>
                            <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-3.5 rounded-full font-bold text-lg shadow-sm hover:shadow transition-all flex items-center">
                                <Play size={20} className="mr-2 fill-gray-900 text-gray-900" /> Demo
                            </button>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-500 pt-6">
                            <span className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://randomuser.me/api/portraits/men/${20 + i}.jpg`} alt="User" />
                                ))}
                            </span>
                            <span>
                                <span className="font-bold text-gray-900">45k+</span> Active Students
                            </span>
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <div className="absolute -inset-4 bg-primary-200/50 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                            alt="Learning"
                            className="relative rounded-2xl shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-700 z-10"
                        />

                        {/* Floating Badge */}
                        <div className="absolute top-10 -right-10 bg-white p-4 rounded-xl shadow-xl z-20 animate-bounce delay-1000">
                            <div className="flex items-center space-x-3">
                                <div className="bg-green-100 text-green-600 p-2 rounded-lg">
                                    <BarChart size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Career Growth</h4>
                                    <p className="text-xs text-gray-500">+45% Salary Inc.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Categories</h2>
                    <p className="text-gray-500">Explore our most demanded topics</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <div key={cat.name} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 text-center hover:-translate-y-1 transition-all cursor-pointer group">
                            <div className="bg-primary-50 text-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <cat.icon size={28} />
                            </div>
                            <h3 className="font-bold text-lg text-gray-900">{cat.name}</h3>
                            <p className="text-sm text-gray-400 mt-1">{cat.count}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Courses */}
            <section id="courses" className="container mx-auto px-4 md:px-8 bg-gray-50 py-16 -mx-8 rounded-3xl">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Courses</h2>
                        <p className="text-gray-500">Top picks for you</p>
                    </div>
                    <a href="#" className="text-primary-600 font-bold hover:underline flex items-center">View All <ArrowRight size={16} className="ml-1" /></a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {courses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="container mx-auto px-4 md:px-8">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">What Our Students Say</h2>
                <TestimonialSlider testimonials={testimonials} />
            </section>

            {/* FAQ */}
            <section className="container mx-auto px-4 md:px-8 max-w-3xl">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
                <Accordion items={faqs.map(f => ({ title: f.title, content: f.content }))} />
            </section>

            {/* CTA Bottom */}
            <section className="container mx-auto px-4 md:px-8">
                <div className="bg-primary-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to start your learning journey?</h2>
                        <p className="text-primary-200 mb-8 max-w-2xl mx-auto">Join thousands of students and start learning today. Your future self will thank you.</p>
                        <button className="bg-white text-primary-900 px-8 py-3.5 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
                            Get Started for Free
                        </button>
                    </div>

                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary-800 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-700 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 opacity-50"></div>
                </div>
            </section>
        </div>
    );
};

export default Home;
