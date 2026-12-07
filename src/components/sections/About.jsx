
import React from 'react';

import {
    Code2,
    Sparkles,
    Download,
    ArrowUpRight,
    ChevronUp,
    ChevronDown,
} from 'lucide-react';

import {
    PERSONAL_INFO,
    STATS,
    ABOUT_STATS,
} from '../../utils/constants'
import RadialGradientBackground from '../backgrounds/RadiaGradientBackground';


// About Features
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


const About = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-black px-5 py-16 text-white md:px-10"
        >
            <RadialGradientBackground variant="hero" />
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 lg:grid-cols-2">

                {/* Left Content */}
                <div>

                    {/* About Badge */}
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm">

                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />

                        {"About Me".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{
                                    animationDelay: `${index * 0.12}s`
                                }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                    </span>


                    {/* Animated Heading */}
                    <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">

                        {"Crafting Digital".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{
                                    animationDelay: `${index * 0.12}s`
                                }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <br />

                        {"Experiences That ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{
                                    animationDelay: `${(index + 16) * 0.12}s`
                                }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Matter".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{
                                        animationDelay: `${(index + 32) * 0.12}s`
                                    }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>

                    </h2>


                    {/* Personal Information */}
                    <div className="mt-8 space-y-5 text-base leading-7 text-white/60">

                        {PERSONAL_INFO.bio.map((paragraph, index) => (
                            <p key={index}>
                                {paragraph}
                            </p>
                        ))}

                    </div>


                    {/* Statistics */}
                    <div className="mt-10 grid grid-cols-3 gap-4">

                        {STATS.slice(0, 3).map((stat) => (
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
                        href={PERSONAL_INFO.resume}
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

                        {ABOUT_STATS.map((item) => (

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
