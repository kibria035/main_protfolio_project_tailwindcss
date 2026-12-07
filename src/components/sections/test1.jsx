

import React from "react";
import { Star, ChevronDown, Atom, Code2, Layers, Leaf } from "lucide-react";
import hero from '../../assets/hero/hero.jpg';

import hero from '../../assets/hero/hero.jpg';


const Hero1 = () => {
    const stats = [
        { number: "3+", label: "Years", subLabel: "Experience" },
        { number: "50+", label: "Projects", subLabel: "Completed" },
        { number: "15+", label: "Technologies", subLabel: "" },
        { number: "98%", label: "Client", subLabel: "Satisfaction" },
    ];

    const technologies = [
        { icon: Atom, label: "React" },
        { icon: Code2, label: "JavaScript" },
        { icon: Layers, label: "Node.js" },
        { icon: Leaf, label: "MongoDB" },
    ];

    return (
        <section
            id="home"
            className="hero-section relative min-h-screen overflow-hidden bg-[#030704] text-white"
        >
            {/* Animated background shapes */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />

            <div className="hero-grid absolute inset-0" />

            {/* Main content */}
            <div className="relative z-10 mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

                {/* Left content */}
                <div className="hero-content order-2 lg:order-1">

                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 backdrop-blur-md">
                        <Star className="h-4 w-4 fill-green-300 text-green-300" />

                        <span className="text-xs tracking-wide text-gray-200 sm:text-sm">
                            React Developer & UI/UX Enthusiast | Based in Dhaka, Bangladesh
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="mb-7 text-4xl font-light leading-[1.2] tracking-tight sm:text-5xl lg:text-[52px] xl:text-[58px]">
                        React.js Developer
                        <br />
                        <span className="hero-title-gradient">
                            Portfolio
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mb-8 max-w-[490px] text-sm leading-7 text-gray-400 sm:text-base">
                        Building modern, scalable web applications with React,
                        JavaScript, and cutting-edge technologies. Transforming
                        ideas into exceptional digital experiences.
                    </p>

                    {/* Button */}
                    <a
                        href="#contact"
                        className="hero-button inline-flex items-center justify-center rounded-2xl bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:bg-green-300 hover:shadow-[0_0_30px_rgba(134,239,172,0.25)]"
                    >
                        Get in Touch
                    </a>

                    {/* Statistics */}
                    <div className="mt-12 grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-0">
                        {stats.map((item, index) => (
                            <div
                                key={index}
                                className={`stat-item ${index !== 0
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

                {/* Right profile image */}
                <div className="hero-image-wrapper order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:ml-auto">

                    <div className="hero-image-card group relative aspect-[4/5] overflow-hidden rounded-[20px] border border-green-400/20 bg-[#101914] shadow-[0_0_60px_rgba(34,197,94,0.08)]">

                        {/* Replace with your own profile image */}
                        <img
                            src={hero}
                            alt="React Developer working on a laptop"
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Image overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020805]/70 via-transparent to-transparent" />

                        {/* Green image border */}
                        <div className="pointer-events-none absolute inset-0 rounded-[20px] border border-green-400/20" />

                        {/* Technology icons */}
                        <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-full border border-green-400/20 bg-black/70 px-5 py-3 shadow-lg backdrop-blur-xl">
                            {technologies.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={index}
                                        title={item.label}
                                        className="tech-icon"
                                    >
                                        <Icon className="h-5 w-5 text-green-400" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Decorative green glow */}
                    <div className="pointer-events-none absolute -z-10 h-40 w-40 rounded-full bg-green-500/20 blur-[100px]" />
                </div>
            </div>

            {/* Scroll down */}
            <a
                href="#about"
                aria-label="Scroll to About section"
                className="scroll-indicator absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-green-400 transition-colors hover:text-green-200"
            >
                <ChevronDown className="h-7 w-7" />
            </a>
        </section>
    );
};

export default Hero1;





import React from "react";
import {
    Star,
    ChevronDown,
    Atom,
    Code2,
    Layers,
    Leaf,
} from "lucide-react";

import hero from "../../assets/hero/hero.jpg";

const Hero1 = () => {
    const stats = [
        { number: "3+", label: "Years", subLabel: "Experience" },
        { number: "50+", label: "Projects", subLabel: "Completed" },
        { number: "15+", label: "Technologies", subLabel: "" },
        { number: "98%", label: "Client", subLabel: "Satisfaction" },
    ];

    const technologies = [
        { icon: Atom, label: "React" },
        { icon: Code2, label: "JavaScript" },
        { icon: Layers, label: "Node.js" },
        { icon: Leaf, label: "MongoDB" },
    ];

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

                {/* Left Content */}
                <div className="hero-content order-2 lg:order-1">

                    {/* Top Badge */}
                    <div className="hero-stagger-1 mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 backdrop-blur-md">

                        <Star className="h-4 w-4 animate-pulse fill-green-300 text-green-300" />

                        <span className="text-xs tracking-wide text-gray-200 sm:text-sm">
                            React Developer & UI/UX Enthusiast | Based in Dhaka, Bangladesh
                        </span>
                    </div>

                    {/* Animated Status Dots + Developer Badge */}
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

                    {/* Heading */}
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

                    {/* Button */}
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
                                style={{ animationDelay: `${0.8 + index * 0.2}s` }}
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

                {/* Right Profile Image */}

                {/* Right Profile Image */}
                <div className="hero-image-wrapper order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:ml-auto">

                    {/* Three-Color Animated Outside Border */}
                    <div className="hero-image-ring group relative aspect-[4/5] w-full rounded-[25px]">

                        {/* Rotating Border */}
                        <div className="hero-rotating-border" />

                        {/* Image Card */}
                        <div className="hero-image-card absolute inset-[3px] overflow-hidden rounded-[22px] bg-[#101914]">

                            <img
                                src={hero}
                                alt="React Developer working on a laptop"
                                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Image Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#020805]/70 via-transparent to-transparent" />

                            {/* Inner Green Border */}
                            <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-green-400/20" />

                            {/* Technology Icons */}
                            <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-full border border-green-400/20 bg-black/70 px-5 py-3 shadow-lg backdrop-blur-xl">

                                {technologies.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={index}
                                            title={item.label}
                                            style={{ animationDelay: `${index * 0.3}s` }}
                                            className="tech-icon"
                                        >
                                            <Icon className="h-5 w-5 text-green-400" />
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                    </div>

                    {/* Decorative Green Glow */}
                    <div className="pointer-events-none absolute -z-10 h-40 w-40 rounded-full bg-green-500/20 blur-[100px]" />

                </div>

            </div>

            {/* Scroll Down */}
            <a
                href="#about"
                aria-label="Scroll to About section"
                className="scroll-indicator absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-green-400 transition-colors hover:text-green-200"
            >
                <ChevronDown className="h-7 w-7" />
            </a>
        </section>
    );
};

export default Hero1;





import React from 'react'

const test1 = () => {
    return (
        <section className="relative py-20 bg-black overflow-hidden">
            <div className="flex items-center gap-2">

                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">

                    {/* Animated Building Digital */}
                    <span className="block bg-gradient-to-r from-white via-primary to-cyan-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                        Building Digital
                    </span>

                    {/* Animated Experiences */}
                    <span className="block mt-3 bg-gradient-to-r from-primary via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_4s_ease_infinite]">
                        Experiences
                    </span>

                    {/* Animated That Matter */}
                    <span className="block mt-3 bg-gradient-to-r from-purple-400 via-pink-400 to-primary bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_6s_ease_infinite]">
                        That Matter.
                    </span>

                </h1>

                <div>
                    {/* Animated Name */}
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                        {PERSONAL_INFO.name}
                    </h2>

                    {/* Animated Job Title */}
                    <p className="mt-3 font-medium text-lg bg-gradient-to-r from-purple-400 via-pink-400 via-primary to-cyan-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_4s_ease_infinite]">
                        {PERSONAL_INFO.title}
                    </p>

                    {/* Location */}
                    <p className="mt-3 text-sm text-white/50">
                        {PERSONAL_INFO.location}
                    </p>
                </div>

                <div className="mb-12 text-center">

                    <FadeIn delay={0}>
                        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                            <Zap className="h-4 w-4 fill-primary text-primary" />

                            <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium bg-gradient-to-r from-primary via-cyan-400 to-purple-400 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                                My Skills
                            </span>

                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                            </span>
                        </div>
                    </FadeIn>

                    <FadeIn delay={100}>
                        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                            Tech Stack &{" "}
                            <span className="inline-block bg-gradient-to-r from-primary via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-[length:300%_auto] animate-[gradient_5s_ease_infinite]">
                                Expertise
                            </span>
                        </h2>
                    </FadeIn>

                    <FadeIn delay={200}>
                        <p className="mt-4 bg-gradient-to-r from-white/50 via-primary to-cyan-400 bg-clip-text text-sm text-transparent bg-[length:300%_auto] animate-[gradient_6s_ease_infinite] md:text-base">
                            Technologies I work with to build amazing products
                        </p>
                    </FadeIn>

                </div>

                {/* Action Buttons */}
                <FadeIn delay={300}>
                    <div className="flex flex-wrap items-center gap-4 mt-10">

                        <button
                            onClick={() => scrollToSection('contact')}
                            className="group flex items-center gap-3 px-7 py-4 bg-primary text-black font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1"
                        >
                            Get in Touch

                            <ArrowUpRight
                                size={20}
                                className="group-hover:rotate-45 transition-transform duration-300"
                            />
                        </button>

                        <button
                            onClick={() => scrollToSection('projects')}
                            className="flex items-center gap-3 px-7 py-4 border border-white/20 text-white font-semibold rounded-xl hover:border-primary hover:text-primary transition-all duration-300"
                        >
                            View Projects
                        </button>

                    </div>
                </FadeIn>

                <div className="text-center mb-10">

                    <h2 className="text-3xl font-bold text-white">
                        {PERSONAL_INFO.name}
                    </h2>

                    <p className="mt-3 text-primary font-medium">
                        {PERSONAL_INFO.title}
                    </p>

                    <p className="mt-3 text-sm text-white/50">
                        {PERSONAL_INFO.location}
                    </p>

                </div>

                <FadeIn delay={100}>
                    <h1 className="text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight text-white">

                        Building Digital

                        <span className="block bg-linear-to-r from-primary via-primary/70 to-primary/30 bg-clip-text text-transparent mt-3">
                            Experiences
                        </span>

                        <span className="block text-white mt-3">
                            That Matter.
                        </span>

                    </h1>
                </FadeIn>

                <FadeIn delay={0}>

                    <div className="text-center mb-12">

                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">

                            <Briefcase className="w-4 h-4 text-primary" />

                            <span className="text-sm text-primary font-medium">
                                My Work
                            </span>

                        </div>

                        <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
                            Featured Projects
                        </h2>

                        <p className="text-lg text-white/60 max-w-2xl mx-auto">
                            Explore my latest projects, creative solutions,
                            and development experience. I build modern,
                            responsive, and user-friendly web applications.
                        </p>

                    </div>

                </FadeIn>

                <FadeIn delay={0}>
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">

                        <Zap className="h-4 w-4 fill-primary text-primary" />

                        <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                            My Skills
                        </span>

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />

                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>

                    </div>
                </FadeIn>

                <FadeIn delay={100}>
                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        Tech Stack &{" "}
                        <span className="text-primary">
                            Expertise
                        </span>
                    </h2>
                </FadeIn>

                <FadeIn delay={200}>
                    <p className="mt-4 text-sm text-white/50 md:text-base">
                        Technologies I work with to build amazing products
                    </p>
                </FadeIn>

                <div>

                    {/* Section Heading */}
                    <div className="mb-14 text-center">

                        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                            <Quote className="h-4 w-4 text-primary" />

                            <span className="text-sm font-medium text-primary">
                                Testimonials
                            </span>

                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                            </span>
                        </div>

                        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                            What People{" "}
                            <span className="text-primary">
                                Say About Me
                            </span>
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50 md:text-base">
                            Feedback and experiences from people I've worked with
                            and clients I've helped.
                        </p>

                    </div>

                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        About Me
                    </span>

                    <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                        Crafting Digital
                        <br />
                        Experiences That{' '}
                        <span className="text-primary">Matter</span>
                    </h2>

                </div>

                <div>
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

                    {/* Animated Job Title */}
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
                    </p>

                    {/* Location */}
                    <p className="mt-3 text-sm text-white/50">
                        {PERSONAL_INFO.location}
                    </p>
                </div>

                <div>
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Code2 className="h-4 w-4 text-primary" />

                        What I Offer

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        Services & <span className="text-primary">Solutions</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
                        I help businesses and individuals turn ideas into modern,
                        responsive, and user-friendly digital experiences.
                    </p>
                </div>

                <div>
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Quote className="h-4 w-4 text-primary" />

                        <span className="text-sm font-medium text-primary">
                            Get In Touch
                        </span>

                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        Let's Work{' '}
                        <span className="text-primary">Together</span>
                    </h2>
                </div>

                <div className="mb-14 text-center">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
                        <Zap size={15} />
                        My Expertise
                    </span>

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        Skills & <span className="text-primary">Technologies</span>
                    </h2>

                    <p className="mt-4 text-sm text-white/50 md:text-base">
                        A comprehensive overview of my technical skills and proficiency levels
                    </p>
                </div>

                <div>
                    {/* Rotating Border */}
                    <div className="absolute inset-2 rounded-full border border-dashed border-primary/40 animate-spin [animation-duration:20s]" />

                    {/* Profile Image */}
                    <div className="relative z-10 w-44 h-44 rounded-full overflow-hidden border-2 border-primary/40">
                        <img
                            src={hero}
                            alt={PERSONAL_INFO.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                </div>
                <div className="flex justify-center mb-8">

                    <div className="group relative w-50 h-50 rounded-full border border-primary/30 bg-primary/5 flex items-center justify-center">


                        {/* Rotating Border */}
                        <div className="absolute inset-2 rounded-full border border-dashed border-primary/40 animate-spin [animation-duration:20s]" />

                        {/* Profile Image */}
                        <div className="relative z-10 w-44 h-44 rounded-full overflow-hidden border-2 border-primary/40">
                            <img
                                src={hero}
                                alt={PERSONAL_INFO.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    </div>
                </div>
                <div>










                </div>
            </div>
        </section>
    )
}

export default test1






import React from 'react';
import {
    Code2,
    Sparkles,
    Download,
    ArrowUpRight,
} from 'lucide-react';

const aboutFeatures = [
    {
        icon: Code2,
        title: 'Expertise',
        description:
            'Specialized in building scalable web applications with modern technologies and best practices.',
        className: 'md:col-span-2',
    },
    {
        icon: Sparkles,
        title: 'Clean Code',
        description:
            'Writing maintainable, well-documented code that scales.',
    },
    {
        icon: Download,
        title: 'Performance',
        description:
            'Optimizing for speed and efficiency in every project.',
    },
];

const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '13+', label: 'Happy Clients' },
];

const About = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-black px-5 py-24 text-white md:px-10"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">

                {/* Left Content */}
                <div>

                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm">
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />

                        {"About Me".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${index * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}
                    </span>

                    <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                        {"Crafting Digital".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${index * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <br />

                        {"Experiences That ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 16) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Matter".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 32) * 0.12}s` }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </h2>



                    <div className="mt-8 space-y-5 text-base leading-7 text-white/60">
                        <p>
                            I'm a passionate React Developer with experience
                            building scalable, performant web applications.
                            I specialize in creating intuitive user interfaces
                            that combine beautiful design with exceptional
                            functionality.
                        </p>

                        <p>
                            My expertise spans the frontend ecosystem, from
                            React and Next.js to TypeScript and modern CSS
                            frameworks. I'm committed to writing clean,
                            maintainable code and staying current with the
                            latest web technologies.
                        </p>

                        <p>
                            When I'm not coding, you'll find me contributing
                            to open-source projects, learning new technologies,
                            or exploring new design trends.
                        </p>
                    </div>

                    {/* Statistics */}
                    <div className="mt-10 grid grid-cols-3 gap-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="border-l-2 border-primary pl-3 transition-all duration-300 hover:translate-x-1"
                            >
                                <h3 className="text-2xl font-semibold text-white md:text-3xl">
                                    {stat.value}
                                </h3>

                                <p className="mt-2 text-xs text-white/50 md:text-sm">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Resume Button */}
                    <a
                        href="/resume.pdf"
                        download
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:shadow-[0_0_25px_rgba(141,255,105,0.25)]"
                    >
                        <Download size={19} />
                        Download Resume
                        <ArrowUpRight size={17} />
                    </a>
                </div>

                {/* Right Feature Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {aboutFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={`group rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_10px_35px_rgba(141,255,105,0.08)] ${feature.className || ''}`}
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mb-3 text-lg font-semibold text-white">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-6 text-white/50">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}

                    {/* Bottom Highlight Card */}
                    <div className="group col-span-1 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_10px_35px_rgba(141,255,105,0.08)] sm:col-span-2">
                        {[
                            { value: '100%', label: 'Client Focus' },
                            { value: '24/7', label: 'Learning' },
                            { value: 'Fast', label: 'Development' },
                        ].map((item) => (
                            <div key={item.label}>
                                <h3 className="text-2xl font-bold text-primary">
                                    {item.value}
                                </h3>

                                <p className="mt-2 text-xs text-white/50">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

