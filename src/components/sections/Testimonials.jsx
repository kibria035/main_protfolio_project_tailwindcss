
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Autoplay,
    Pagination,
    Navigation,
} from "swiper/modules";

import { Star, Quote, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";

import { testimonials } from "../../data/testimonials";

// Swiper CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import RadiaGradientBackground from '../backgrounds/RadiaGradientBackground';
const Testimonials = () => {
    return (
        <section
            id="testimonials"
            className="relative overflow-hidden bg-black px-5 py-24 text-white md:px-10"
        >

            {/* Background */}
            <RadiaGradientBackground variant="testimonials" />
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-primary/10 blur-3xl" />

            <div className="relative mx-auto max-w-[1200px]">

                {/* Section Heading */}
                <div className="mb-14 text-center">

                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Quote className="h-4 w-4 text-primary" />

                        <span className="text-sm font-medium">
                            {"Testimonials".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>

                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        {"What People ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${index * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span className="inline-block">
                            {"Say About Me".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 10) * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50 md:text-base">
                        Feedback and experiences from people I've worked with
                        and clients I've helped.
                    </p>

                </div>

                {/* Testimonials Slider */}
                <div className="relative px-1 pb-12">

                    <Swiper
                        modules={[Autoplay, Pagination, Navigation]}
                        spaceBetween={24}
                        slidesPerView={1}
                        loop={testimonials.length > 3}
                        speed={700}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={{
                            prevEl: ".testimonial-prev",
                            nextEl: ".testimonial-next",
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        className="testimonials-swiper"
                    >
                        {testimonials.map((item) => (
                            <SwiperSlide key={item.id} className="h-auto">

                                <div className="group flex h-full min-h-[320px] flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:bg-primary/[0.05] hover:shadow-[0_10px_35px_rgba(141,255,105,0.10)]">

                                    {/* Quote Icon */}
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                            <Quote size={22} />
                                        </div>

                                        {/* Rating */}
                                        <div className="flex items-center gap-1">
                                            {Array.from(
                                                { length: 5 },
                                                (_, index) => (
                                                    <Star
                                                        key={index}
                                                        size={15}
                                                        className={
                                                            index < item.rating
                                                                ? "fill-primary text-primary"
                                                                : "text-white/20"
                                                        }
                                                    />
                                                )
                                            )}
                                        </div>
                                    </div>

                                    {/* Testimonial */}
                                    <p className="mb-7 flex-1 text-sm leading-7 text-white/60">
                                        "{item.quote}"
                                    </p>

                                    {/* Divider */}
                                    <div className="mb-5 h-px w-full bg-white/10" />

                                    {/* User Information */}
                                    <div className="flex items-center gap-4">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-12 w-12 rounded-full border-2 border-primary/30 object-cover transition-all duration-300 group-hover:border-primary"
                                        />

                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-semibold text-white transition-colors duration-300 group-hover:text-primary">
                                                {item.name}
                                            </h3>

                                            <p className="mt-1 text-xs text-white/40">
                                                {item.role}
                                            </p>

                                            <p className="mt-1 truncate text-xs font-medium text-primary/80">
                                                {item.company}
                                            </p>
                                        </div>

                                    </div>
                                </div>

                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Previous / Next Buttons */}
                    <div className="mt-7 flex items-center justify-center gap-4">

                        <button
                            type="button"
                            className="testimonial-prev flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-primary hover:bg-primary hover:text-black"
                            aria-label="Previous testimonials"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <button
                            type="button"
                            className="testimonial-next flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:border-primary hover:bg-primary hover:text-black"
                            aria-label="Next testimonials"
                        >
                            <ChevronRight size={20} />
                        </button>

                    </div>
                </div>

            </div>

            {/* Pagination Styling */}
            <style>{`
                .testimonials-swiper {
                    padding-bottom: 35px;
                }

                .testimonials-swiper .swiper-pagination {
                    bottom: 0 !important;
                }

                .testimonials-swiper .swiper-pagination-bullet {
                    width: 8px;
                    height: 8px;
                    background: #ffffff;
                    opacity: 0.3;
                    transition: all 0.3s ease;
                }

                .testimonials-swiper .swiper-pagination-bullet-active {
                    width: 25px;
                    border-radius: 10px;
                    background: var(--color-primary, #8dff69);
                    opacity: 1;
                }
            `}</style>


        </section >
    );
};

export default Testimonials;

