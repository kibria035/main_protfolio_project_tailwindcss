
import React from 'react';
import {
    Code2,
    FileCode,
    Zap,
    Globe,
    Server,
    GitBranch,
    Smartphone,
    Palette,
    Rocket,
} from 'lucide-react';
// import { SiFigma } from 'react-icons/si';
const skillGroups = [
    {
        title: 'Frontend Development',
        skills: [
            { name: 'React.js', icon: Code2, years: '3+ years', level: 'Expert', progress: 95 },
            { name: 'JavaScript', icon: FileCode, years: '4+ years', level: 'Expert', progress: 95 },
            { name: 'TypeScript', icon: FileCode, years: '2+ years', level: 'Advanced', progress: 80 },
            { name: 'Next.js', icon: Zap, years: '2+ years', level: 'Advanced', progress: 80 },
            { name: 'Tailwind CSS', icon: Palette, years: '3+ years', level: 'Expert', progress: 95 },
        ],
    },
    {
        title: 'Backend & APIs',
        skills: [
            { name: 'Node.js', icon: Server, years: '2+ years', level: 'Intermediate', progress: 65 },
            { name: 'REST APIs', icon: Globe, years: '3+ years', level: 'Advanced', progress: 80 },
        ],
    },
    {
        title: 'Tools & Others',
        skills: [
            { name: 'Git & GitHub', icon: GitBranch, years: '4+ years', level: 'Advanced', progress: 80 },
            { name: 'Responsive Design', icon: Smartphone, years: '3+ years', level: 'Expert', progress: 95 },
            { name: 'Responsive Design', icon: Smartphone, years: '3+ years', level: 'Expert', progress: 95 },

            { name: 'Vite', icon: Rocket, years: '1+ years', level: 'Advanced', progress: 80 },
        ],
    },
];

const levelStyles = {
    Expert: 'border-primary/30 bg-primary/10 text-primary',
    Advanced: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-400',
    Intermediate: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-400',
};

const Experience = () => {
    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-black px-5 py-24 text-white md:px-10"
        >
            <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-primary/[0.06] blur-3xl" />

            <div className="relative mx-auto max-w-[1200px]">
                {/* Heading */}
                <div className="mb-14 text-center">

                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm">
                        <Zap size={15} className="text-primary" />

                        <span>
                            {"My Expertise".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </span>
                    </span>

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        {"Skills & ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 12) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Technologies".split("").map((letter, index) => (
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
                        {"A comprehensive overview of my technical skills and proficiency levels".split("").map((letter, index) => (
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

                {/* Skill Groups */}
                <div className="grid items-start gap-6 lg:grid-cols-3">
                    {skillGroups.map((group) => (
                        <div
                            key={group.title}
                            className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.06] hover:shadow-[0_10px_35px_rgba(141,255,105,0.08)]"
                        >
                            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
                                <span className="h-7 w-1 rounded-full bg-primary" />
                                <h3 className="text-lg font-medium">{group.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {group.skills.map((skill) => {
                                    const Icon = skill.icon;

                                    return (
                                        <div key={skill.name} className="group/skill">
                                            <div className="mb-2 flex items-center justify-between gap-2">
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover/skill:bg-primary group-hover/skill:text-black">
                                                        <Icon size={16} />
                                                    </span>

                                                    <div>
                                                        <h4 className="text-sm font-medium text-white">
                                                            {skill.name}
                                                        </h4>
                                                        <p className="text-xs text-white/40">
                                                            {skill.years}
                                                        </p>
                                                    </div>
                                                </div>

                                                <span
                                                    className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-medium sm:text-xs ${levelStyles[skill.level]}`}
                                                >
                                                    {skill.level}
                                                </span>
                                            </div>

                                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                                                <div
                                                    className="h-full rounded-full bg-linear-to-r from-primary/40 to-primary transition-all duration-700"
                                                    style={{ width: `${skill.progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
