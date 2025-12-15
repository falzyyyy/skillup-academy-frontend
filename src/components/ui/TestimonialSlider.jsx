import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialSlider = ({ testimonials }) => {
    return (
        <div className="py-8">
            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                }}
                className="pb-12"
            >
                {testimonials.map((item) => (
                    <SwiperSlide key={item.id} className="h-full">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col relative text-left">
                            <Quote className="absolute top-4 right-4 text-primary-100" size={40} strokeWidth={1} />

                            <div className="flex items-center mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className={`${i < item.rating ? "text-yellow-400 fill-current" : "text-gray-200"}`}
                                    />
                                ))}
                            </div>

                            <p className="text-gray-600 mb-6 flex-grow italic relative z-10">
                                "{item.comment}"
                            </p>

                            <div className="flex items-center mt-auto">
                                <img
                                    src={item.avatar_url}
                                    alt={item.name}
                                    className="w-10 h-10 rounded-full object-cover mr-3 border-2 border-primary-50"
                                />
                                <div>
                                    <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                                    <p className="text-primary-600 text-xs font-medium">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default TestimonialSlider;
