
import React, { useRef, useState } from "react";

import {
    Briefcase,
    Target,
    Palette,
    Zap,
    ChevronLeft,
    ChevronRight,
    Globe,
} from "lucide-react";

import { projects, categories } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import FadeIn from "../animations/FadeIn";

const Projects = () => {

    const [activeCategory, setActiveCategory] = useState("All");
    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollContainerRef = useRef(null);

    // Filter projects
    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            );

    // Get visible cards based on screen size
    const getVisibleCards = () => {
        if (typeof window === "undefined") return 3;

        if (window.innerWidth < 768) return 1;

        if (window.innerWidth < 1024) return 2;

        return 3;
    };

    // Calculate maximum index
    const getMaxIndex = () => {
        return Math.max(
            0,
            filteredProjects.length - getVisibleCards()
        );
    };

    // Change category
    const handleCategoryChange = (category) => {

        setActiveCategory(category);
        setCurrentIndex(0);

        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                left: 0,
                behavior: "smooth",
            });
        }
    };

    // Scroll to specific project
    const scrollToIndex = (index) => {

        const container = scrollContainerRef.current;

        if (!container) return;

        const newIndex = Math.min(
            Math.max(0, index),
            getMaxIndex()
        );

        setCurrentIndex(newIndex);

        const card = container.querySelector(".project-card");

        if (card) {

            const cardWidth = card.getBoundingClientRect().width;
            const gap = 24;

            container.scrollTo({
                left: (cardWidth + gap) * newIndex,
                behavior: "smooth",
            });
        }
    };

    // Next slide
    const nextSlide = () => {
        scrollToIndex(currentIndex + 1);
    };

    // Previous slide
    const prevSlide = () => {
        scrollToIndex(currentIndex - 1);
    };

    // Category icons
    const categoryIcons = {
        "All": Target,
        "Frontend": Palette,
        "Full Stack": Zap,
        'Web Apps': Globe,
    };

    return (


        <section
            id="projects"
            className="hero-section relative min-h-screen overflow-hidden bg-[#030704] text-white"
        >
            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />
            {/* Background Effects */}

            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />

                <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl" />

                <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl" />

            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}

                <div className="text-center mb-12">

                    {/* Animated Badge */}
                    <div className="group inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6 animate-pulse">

                        <Briefcase className="w-4 h-4 text-primary animate-bounce" />

                        <span className="text-sm font-medium">
                            {"My Work".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </span>

                    </div>

                    {/* Animated Heading */}
                    <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                        {"Featured Projects".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 8) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}
                    </h2>

                    {/* Animated Description */}
                    <p className="text-lg max-w-2xl mx-auto leading-relaxed">
                        {"Explore my latest projects, creative solutions, and development experience. I build modern, responsive, and user-friendly web applications.".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 25) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}
                    </p>

                </div>


                {/* Category Filters */}

                <FadeIn delay={100}>

                    <div className="flex flex-wrap justify-center gap-3 mb-16">

                        {categories.map((category) => {

                            const Icon = categoryIcons[category] || Target;

                            return (

                                <button
                                    key={category}
                                    onClick={() => handleCategoryChange(category)}
                                    className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-500 ${activeCategory === category
                                        ? "text-white"
                                        : "text-white/60 hover:text-white"
                                        }`}
                                >

                                    <div
                                        className={`absolute inset-0 rounded-full transition-all duration-300 ${activeCategory === category
                                            ? "bg-primary/10 border border-primary/40"
                                            : "bg-white/5 border border-white/10 group-hover:bg-white/10"
                                            }`}
                                    />

                                    <div className="relative flex items-center gap-2">

                                        <Icon className="w-4 h-4" />

                                        <span className="text-sm">
                                            {category}
                                        </span>

                                    </div>

                                    {activeCategory === category && (

                                        <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl -z-10" />

                                    )}

                                </button>

                            );

                        })}

                    </div>

                </FadeIn>

                {/* Project Carousel */}

                <FadeIn delay={200}>

                    <div className="relative">

                        <div
                            ref={scrollContainerRef}
                            className="overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
                        >

                            <div className="flex gap-6 pb-4">

                                {filteredProjects.map((project) => (

                                    <div
                                        key={project.id}
                                        className="project-card w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start"
                                    >

                                        <ProjectCard project={project} />

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Navigation Arrows */}

                        {filteredProjects.length > getVisibleCards() && (

                            <>

                                <button
                                    onClick={prevSlide}
                                    disabled={currentIndex === 0}
                                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-4 flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed z-10"
                                    aria-label="Previous projects"
                                >

                                    <ChevronLeft className="w-6 h-6 text-white" />

                                </button>

                                <button
                                    onClick={nextSlide}
                                    disabled={currentIndex >= getMaxIndex()}
                                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-4 flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed z-10"
                                    aria-label="Next projects"
                                >

                                    <ChevronRight className="w-6 h-6 text-white" />

                                </button>

                            </>

                        )}

                        {/* Pagination Dots */}

                        {filteredProjects.length > getVisibleCards() && (

                            <div className="flex justify-center items-center gap-2 mt-6">

                                {Array.from({
                                    length: getMaxIndex() + 1,
                                }).map((_, index) => (

                                    <button
                                        key={index}
                                        onClick={() => scrollToIndex(index)}
                                        className={`transition-all duration-300 rounded-full ${index === currentIndex
                                            ? "bg-primary w-6 h-2"
                                            : "bg-white/30 w-2 h-2 hover:bg-white/50"
                                            }`}
                                        aria-label={`Go to Slide ${index + 1}`}
                                    />

                                ))}

                            </div>

                        )}

                    </div>

                </FadeIn>

            </div>

        </section>

    );

};

export default Projects;
