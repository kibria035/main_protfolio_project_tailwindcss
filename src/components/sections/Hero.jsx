
import { useEffect, useRef } from 'react';
import { init } from 'ityped';



import {
    ChevronDown,
    Star,
    ArrowUpRight,
} from 'lucide-react';

import {
    SiReact,
    SiNextdotjs,
    SiNodedotjs,
    SiTailwindcss,
    SiMongodb,
} from 'react-icons/si';

import hero from '../../assets/hero/hero.jpg';

import { PERSONAL_INFO, STATS } from '../../utils/constants';
import { scrollToSection } from '../../hooks/useScrollSpy';

import FadeIn from '../animations/FadeIn';
import RadiaGradientBackground from '../backgrounds/RadiaGradientBackground';


const Hero = () => {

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

    const technologies = [
        { name: 'React', icon: SiReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Node.js', icon: SiNodedotjs },
        { name: 'Tailwind', icon: SiTailwindcss },
        { name: 'MongoDB', icon: SiMongodb },
    ];

    return (

        <section
            id="home"
            className="hero-section relative min-h-screen flex items-center overflow-hidden bg-[#080808] pt-28 pb-20"
        >
            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />

            {/* Background */}
            <RadiaGradientBackground variant="hero" />



            {/* Hero Content */}
            <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div className="max-w-3xl">

                        {/* Availability Badge */}
                        <FadeIn delay={0}>
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">

                                <Star className="w-4 h-4 text-primary fill-primary" />
                                <span className="text-sm font-medium text-white/80">
                                    {`${PERSONAL_INFO.title} | Based in ${PERSONAL_INFO.location}`
                                        .split("")
                                        .map((letter, index) => (
                                            <span
                                                key={index}
                                                className="inline-block animate-letter-color"
                                                style={{ animationDelay: `${index * 0.12}s` }}
                                            >
                                                {letter === " " ? "\u00A0" : letter}
                                            </span>
                                        ))}
                                </span>



                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                                </span>

                            </div>
                        </FadeIn>

                        {/* Main Heading */}

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">

                            {/* Animated Building Digital */}
                            <span className="block">
                                {"Building Digital".split("").map((letter, index) => (
                                    <span
                                        key={index}
                                        className="inline-block animate-letter-color"
                                        style={{ animationDelay: `${index * 0.12}s` }}
                                    >
                                        {letter === " " ? "\u00A0" : letter}
                                    </span>
                                ))}
                            </span>

                            {/* Animated Experiences */}
                            <span className="block mt-3">
                                {"Experiences".split("").map((letter, index) => (
                                    <span
                                        key={index}
                                        className="inline-block animate-letter-color"
                                        style={{ animationDelay: `${(index + 16) * 0.12}s` }}
                                    >
                                        {letter}
                                    </span>
                                ))}
                            </span>

                            {/* Animated That Matter */}
                            <span className="block mt-3">
                                {"That Matter.".split("").map((letter, index) => (
                                    <span
                                        key={index}
                                        className="inline-block animate-letter-color"
                                        style={{ animationDelay: `${(index + 27) * 0.12}s` }}
                                    >
                                        {letter === " " ? "\u00A0" : letter}
                                    </span>
                                ))}
                            </span>

                        </h1>


                        {/* Description */}
                        <FadeIn delay={200}>
                            <p className="max-w-xl mt-8 text-base sm:text-lg text-white/60 leading-relaxed">
                                {PERSONAL_INFO.tagline}
                            </p>
                        </FadeIn>



                        {/* Action Buttons */}


                        <div className="flex flex-wrap items-center gap-4 mt-10">

                            {/* Animated Get in Touch Button */}
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="group relative flex items-center gap-3 overflow-hidden px-7 py-4 rounded-xl text-black font-semibold bg-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(141,255,105,0.4)]"
                            >
                                {/* Animated Background */}
                                <span className="absolute inset-0 bg-gradient-to-r from-primary via-[#c5ff9b] to-primary bg-[length:200%_100%] animate-[gradient_3s_ease_infinite]" />

                                {/* Ping Glow */}
                                <span className="absolute inset-0 rounded-xl animate-pulse bg-white/10" />

                                <span className="relative z-10">Get in Touch</span>

                                <ArrowUpRight
                                    size={20}
                                    className="relative z-10 group-hover:rotate-45 transition-transform duration-300"
                                />
                            </button>

                            {/* Animated View Projects Button */}
                            <button
                                onClick={() => scrollToSection('projects')}
                                className="group relative flex items-center gap-3 overflow-hidden px-7 py-4 rounded-xl border border-primary/40 text-white font-semibold transition-all duration-300 hover:-translate-y-1 hover:text-black"
                            >
                                {/* Animated Background */}
                                <span className="absolute inset-0 bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />

                                {/* Always Animated Border Glow */}
                                <span className="absolute inset-0 rounded-xl border border-primary/30 animate-pulse pointer-events-none" />

                                <span className="relative z-10 transition-colors duration-300">
                                    View Projects
                                </span>

                                <ArrowUpRight
                                    size={20}
                                    className="relative z-10 group-hover:rotate-45 transition-transform duration-300"
                                />
                            </button>

                        </div>




                        {/* Statistics */}
                        <FadeIn delay={400}>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/10">

                                {STATS.map((stat, index) => (
                                    <div key={index} className="space-y-2">

                                        <h3 className="text-3xl sm:text-4xl font-bold text-primary">
                                            {stat.value}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-white/50 font-medium">
                                            {stat.label}
                                        </p>

                                    </div>
                                ))}

                            </div>
                        </FadeIn>

                    </div>

                    {/* Right Content */}
                    <FadeIn delay={300}>
                        <div className="relative flex items-center justify-center">

                            {/* Decorative Background Circle */}
                            <div className="absolute w-[320px] h-[380px] sm:w-[420px] sm:h-[420px] rounded-full bg-primary/10 blur-[100px]" />

                            {/* Main Profile Card */}
                            <div className="relative w-full max-w-[460px]">

                                <div className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-2xl">

                                    {/* Card Top */}
                                    <div className="flex items-center justify-between mb-12">

                                        <div className="flex items-center gap-2">
                                            {/* Red Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-red-500" />
                                            </span>

                                            {/* Yellow Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-yellow-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-yellow-500" />
                                            </span>

                                            {/* Green Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-green-500" />
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            {/* Red Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-red-500" />
                                            </span>

                                            {/* Yellow Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-purple-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-purple-500" />
                                            </span>

                                            {/* Green Dot */}
                                            <span className="relative flex h-3 w-3">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-blue-500 opacity-75" />
                                                <span className="relative h-3 w-3 rounded-full bg-blue-500" />
                                            </span>
                                        </div>
                                        <div className="group relative inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-primary/60 hover:bg-primary/10">

                                            {/* Animated Background Glow */}
                                            <span className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            {/* Ping Indicator */}
                                            <span className="relative flex h-2.5 w-2.5 z-10">
                                                <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
                                                <span className="relative h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_#8dff69]" />
                                            </span>

                                            {/* Developer Text */}
                                            <span className="relative z-10 text-xs font-mono tracking-wider text-white/60 group-hover:text-primary transition-colors duration-300">
                                                developer.js
                                            </span>

                                            {/* Animated Dot */}
                                            <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />

                                        </div>

                                    </div>

                                    {/* Developer Profile Image */}
                                    <div className="flex justify-center mb-8">

                                        <div className="group relative w-50 h-50 rounded-full border border-primary/30 bg-primary/5 flex items-center justify-center">


                                            {/* Rotating Border */}
                                            <div className="absolute inset-2 rounded-full animate-spin [animation-duration:20s]">
                                                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary" />
                                                <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400 [transform:rotate(90deg)]" />
                                            </div>

                                            {/* Animated Outer Glow */}
                                            <div className="absolute inset-0 rounded-full border-2 border-transparent animate-border-color" />

                                            {/* Profile Image */}
                                            <div className="relative z-10 w-44 h-44 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_25px_rgba(141,255,105,0.2)]">
                                                <img
                                                    src={hero}
                                                    alt={PERSONAL_INFO.name}
                                                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                                />


                                            </div>


                                        </div>

                                    </div>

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

                                        {/* Animated Job Title (npm install ityped)*/}
                                        <p className="mt-3 text-lg font-medium">
                                            I'm <span ref={textRef} className="typed-span inline-block text-primary"></span>

                                        </p>


                                        {/* Location */}
                                        {/* Animated Description */}
                                        {/* <p className="mt-4 text-sm md:text-base">
                                            {PERSONAL_INFO.location.split("").map((letter, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-block animate-letter-color"
                                                    style={{ animationDelay: `${(index + 30) * 0.12}s` }}
                                                >
                                                    {letter === " " ? "\u00A0" : letter}
                                                </span>
                                            ))}
                                        </p> */}


                                    </div>


                                    {/* Technology Stack */}
                                    <div className="border-t border-white/10 pt-7">

                                        <p className="text-xs uppercase tracking-[3px] text-white/40 text-center mb-6">
                                            Technologies I Work With
                                        </p>

                                        <div className="flex flex-wrap justify-center gap-5">

                                            {technologies.map((tech) => {
                                                const Icon = tech.icon;

                                                return (
                                                    <div
                                                        key={tech.name}
                                                        title={tech.name}
                                                        className="group flex flex-col items-center gap-2"
                                                    >
                                                        <Icon className="text-3xl text-white/50 group-hover:text-primary group-hover:-translate-y-1 transition-all duration-300" />

                                                        <span className="text-[10px] text-white/40 group-hover:text-white transition-colors">
                                                            {tech.name}
                                                        </span>
                                                    </div>
                                                );
                                            })}

                                        </div>

                                    </div>

                                    {/* Available Badge */}
                                    <div className="absolute -bottom-5 -right-3 sm:-right-5 flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#151515] border border-primary/30 shadow-xl">

                                        <span className="relative flex h-3 w-3">
                                            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                                            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                                        </span>

                                        <span className="text-sm font-medium text-white">
                                            Open to Work
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>
                    </FadeIn>

                </div>

            </div>

            {/* Scroll Down Indicator */}
            <button
                onClick={() => scrollToSection('about')}
                aria-label="Scroll to About section"
                className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-primary transition-colors"
            >
                <span className="text-[10px] uppercase tracking-[3px]">
                    Scroll Down
                </span>

                <ChevronDown className="w-5 h-5 animate-bounce" />
            </button>

        </section >
    );
};

export default Hero;

