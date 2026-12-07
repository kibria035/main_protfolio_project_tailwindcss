
import React from "react";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiMongodb,
} from "react-icons/si";

import FadeIn from "../animations/FadeIn";
import { Zap } from "lucide-react";

const skills = [
    { name: "React.js", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "MongoDB", icon: SiMongodb },
];

const Skills = () => {
    return (


        <section
            id="skills"
            className="hero-section relative overflow-hidden bg-black px-5 py-26 text-white md:px-10"
        >
            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />
            {/* Background Glow */}
            <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />

            {/* Main Container */}
            <div className="relative mx-auto max-w-[1200px]">

                {/* Section Heading */}
                <div className="mb-12 text-center">

                    {/* Skills Badge */}
                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Zap className="h-4 w-4 fill-primary text-primary" />

                        <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium">
                            {"My Skills".split("").map((letter, index) => (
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
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        </span>
                    </div>

                    {/* Animated Heading */}
                    <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        {"Tech Stack & ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 8) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Expertise".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 21) * 0.12}s` }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </h2>

                    {/* Animated Description */}
                    <p className="mt-4 text-sm md:text-base">
                        {"Technologies I work with to build amazing products".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 30) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}
                    </p>

                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                    {skills.map((skill, index) => {
                        const Icon = skill.icon;

                        return (
                            <FadeIn key={skill.name} delay={index * 100}>
                                <div
                                    className="group flex min-h-36 cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:bg-primary/[0.08] hover:shadow-[0_10px_35px_rgba(141,255,105,0.12)]"
                                >
                                    <Icon
                                        size={38}
                                        className="text-primary transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(141,255,105,0.5)]"
                                    />

                                    <h3 className="text-sm font-medium text-white/70 transition-colors duration-300 group-hover:text-primary">
                                        {skill.name}
                                    </h3>
                                </div>
                            </FadeIn>
                        );
                    })}

                </div>
            </div>
        </section >
    );
};

export default Skills;