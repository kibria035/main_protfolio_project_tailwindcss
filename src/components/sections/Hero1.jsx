
import React, { useEffect, useRef } from "react";
import { init } from "ityped";
import { PERSONAL_INFO, STATS } from '../../utils/constants';
import {
    Star,
    ChevronDown,
    Atom,
    Code2,
    Layers,
    Leaf,
    ChevronUp,
} from "lucide-react";

import hero from "../../assets/hero/hero.jpg";

const Hero1 = () => {
    const textRef = useRef(null);
    const typedInitialized = useRef(false); // Prevent double init

    useEffect(() => {
        if (textRef.current && !typedInitialized.current) {
            init(textRef.current, {
                showCursor: true,
                backDelay: 1500,
                backSpeed: 60,
                strings: [
                    'Md Golam Kibria',
                    'a Web Developer',
                    'Content Creator',
                    'Youtuber',
                    'in Dhaka',
                    'in Bangladesh'
                ],
            });
            typedInitialized.current = true;
        }
    }, []);
    // iTyped Animation


    // Statistics
    const stats = [
        { number: "3+", label: "Years", subLabel: "Experience" },
        { number: "50+", label: "Projects", subLabel: "Completed" },
        { number: "15+", label: "Technologies", subLabel: "" },
        { number: "98%", label: "Client", subLabel: "Satisfaction" },
    ];

    // Technologies
    const technologies = [
        { icon: Atom, label: "React" },
        { icon: Code2, label: "JavaScript" },
        { icon: Layers, label: "Node.js" },
        { icon: Leaf, label: "MongoDB" },
    ];

    // Letter-by-letter animation
    const renderAnimatedText = (text, startIndex = 0) =>
        text.split("").map((letter, index) => (
            <span
                key={`${startIndex}-${index}`}
                className="inline-block animate-letter-color"
                style={{
                    animationDelay: `${(startIndex + index) * 0.12}s`,
                }}
            >
                {letter === " " ? "\u00A0" : letter}
            </span>
        ));

    return (
        <section
            id="home"
            className="hero-section relative min-h-screen overflow-hidden bg-[#030704] text-white"
        >

            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />

            {/* Main Content */}
            <div className="relative z-10 mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

                {/* =================================
                    LEFT CONTENT
                ================================= */}

                <div className="hero-content order-2 lg:order-1">

                    {/* Top Badge */}
                    <div className="hero-stagger-1 mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 backdrop-blur-md">

                        <Star className="h-4 w-4 animate-pulse fill-green-300 text-green-300" />

                        <span className="text-xs tracking-wide text-gray-200 sm:text-sm">
                            React Developer & UI/UX Enthusiast
                        </span>

                        <span className="relative flex h-3 w-3">
                            <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                            <span className="relative h-3 w-3 rounded-full bg-red-500" />
                        </span>
                    </div>



                    {/* Status Dots + Developer Badge */}
                    <div className="hero-stagger-2 mb-7 flex flex-wrap items-center gap-4">

                        {/* Red, Yellow, Green Dots */}
                        <div className="flex items-center gap-3">

                            <span className="relative flex h-3 w-3">
                                <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                                <span className="relative h-3 w-3 rounded-full bg-red-500" />
                            </span>

                            <span className="relative flex h-3 w-3">
                                <span className="absolute inset-0 animate-ping rounded-full bg-yellow-500 opacity-75" />
                                <span className="relative h-3 w-3 rounded-full bg-yellow-500" />
                            </span>

                            <span className="relative flex h-3 w-3">
                                <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-75" />
                                <span className="relative h-3 w-3 rounded-full bg-green-500" />
                            </span>

                        </div>

                        {/* Developer.js Badge */}
                        <div className="developer-badge group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 backdrop-blur-md transition-all duration-500 hover:border-green-400/60 hover:bg-green-400/10">

                            <span className="absolute inset-0 bg-green-400/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                            <span className="relative z-10 flex h-2.5 w-2.5">
                                <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-75" />
                                <span className="relative h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                            </span>

                            <span className="relative z-10 font-mono text-xs tracking-wider text-white/60 transition-colors duration-300 group-hover:text-green-300">
                                developer.js
                            </span>

                            <span className="relative z-10 h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />

                        </div>

                    </div>

                    {/* Main Heading */}
                    <h1 className="hero-stagger-3 mb-7 text-4xl font-light leading-[1.2] tracking-tight sm:text-5xl lg:text-[52px] xl:text-[58px]">

                        <span className="block">
                            React.js Developer
                        </span>

                        <span className="hero-title-gradient inline-block">
                            Portfolio
                        </span>

                    </h1>

                    {/* Description */}
                    <p className="hero-stagger-4 mb-8 max-w-[490px] text-sm leading-7 text-gray-400 sm:text-base">

                        Building modern, scalable web applications with React,
                        JavaScript, and cutting-edge technologies. Transforming
                        ideas into exceptional digital experiences.

                    </p>

                    {/* Animated Letter Heading */}
                    <div className="mb-9">

                        <h2 className="text-2xl font-bold leading-[1.3] tracking-tight sm:text-3xl lg:text-4xl">

                            <span className="block">
                                {renderAnimatedText("Building Digital")}
                            </span>

                            <span className="mt-2 block">
                                {renderAnimatedText("Experiences", 16)}
                            </span>

                            <span className="mt-2 block">
                                {renderAnimatedText("That Matter.", 27)}
                            </span>

                        </h2>

                    </div>

                    {/* Contact Button */}
                    <div className="hero-stagger-5">

                        <a
                            href="#contact"
                            className="hero-button inline-flex items-center justify-center rounded-2xl bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:bg-green-300 hover:shadow-[0_0_30px_rgba(134,239,172,0.35)]"
                        >
                            Get in Touch
                        </a>

                    </div>

                    {/* Statistics */}
                    <div className="mt-12 grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-0">

                        {stats.map((item, index) => (

                            <div
                                key={index}
                                style={{
                                    animationDelay: `${0.8 + index * 0.2}s`,
                                }}
                                className={`stat-item hero-stat-enter ${index !== 0
                                    ? "sm:border-l sm:border-white/30 sm:pl-7"
                                    : ""
                                    }`}
                            >

                                <h3 className="mb-2 text-2xl font-medium text-green-400">
                                    {item.number}
                                </h3>

                                <p className="text-xs leading-5 text-gray-300">

                                    {item.label}

                                    {item.subLabel && (
                                        <>
                                            <br />
                                            {item.subLabel}
                                        </>
                                    )}

                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                {/* =================================
                    RIGHT PROFILE IMAGE
                ================================= */}

                <div className="hero-image-wrapper relative z-10 order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:ml-auto">

                    {/* Outer Three-Color Rotating Border */}
                    <div className="hero-image-ring group relative aspect-[4/5] w-full rounded-[30px]">

                        {/* Rotating Border */}
                        <div className="hero-rotating-border" />

                        {/* Inner Image Border - 4px Gap */}
                        <div className="hero-image-inner absolute inset-[3px] overflow-hidden rounded-[25px] bg-[#101914]">

                            {/* Image Frame - 2px Gap */}
                            <div className="hero-image-frame absolute inset-[2px] overflow-hidden rounded-[22px]">

                                <img
                                    src={hero}
                                    alt="React Developer working on a laptop"
                                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#020805]/70 via-transparent to-transparent" />

                                {/* Inner White Border */}
                                <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-white/30" />

                                {/* Technology Icons */}
                                <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-full border border-green-400/20 bg-black/70 px-5 py-3 shadow-lg backdrop-blur-xl">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-75" />
                                        <span className="relative h-2 w-2 rounded-full bg-green-400" />
                                    </span>

                                    {technologies.map((item, index) => {

                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={index}
                                                title={item.label}
                                                style={{
                                                    animationDelay: `${index * 0.3}s`,
                                                }}
                                                className="tech-icon"
                                            >
                                                <Icon className="h-5 w-5 text-green-400" />
                                            </div>
                                        );

                                    })}
                                    <span className="relative flex h-3 w-3">
                                        <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                                        <span className="relative h-3 w-3 rounded-full bg-red-500" />
                                    </span>
                                </div>

                                {/* Developer Badge on Image */}
                                <div className="absolute bottom-5 right-5">

                                    <div className="developer-badge group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-green-400/20 bg-black/70 px-3 py-2 backdrop-blur-xl">

                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-75" />
                                            <span className="relative h-2 w-2 rounded-full bg-green-400" />
                                        </span>

                                        <span className="relative z-10 font-mono text-[10px] tracking-wider text-green-300">
                                            developer.js
                                        </span>
                                        <span className="relative flex h-3 w-3">
                                            <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                                            <span className="relative h-3 w-3 rounded-full bg-red-500" />
                                        </span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* iTyped Animation */}
                    {/* Developer Details */}

                    <div className="text-center mb-10">
                        {/* Animated Name */}
                        <h2 className="text-3xl font-bold">
                            {PERSONAL_INFO.name.split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </h2>

                        {/* Animated Job Title
                        <p className="mt-3 text-lg font-medium">
                            {PERSONAL_INFO.title.split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{
                                        animationDelay: `${(index + PERSONAL_INFO.name.length) * 0.12}s`,
                                    }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </p> */}

                        {/* Animated Job Title (npm install ityped)*/}
                        <p className="mt-1 text-xl font-medium">
                            I'm <span ref={textRef} className="typed-span inline-block text-primary"></span>

                        </p>

                    </div>


                    {/* Decorative Green Glow */}
                    <div className="pointer-events-none absolute -z-10 h-40 w-40 rounded-full bg-green-500/20 blur-[100px]" />

                </div>





            </div>


        </section>
    );
};

export default Hero1;


