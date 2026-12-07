
import React from 'react';
import {
    PanelsTopLeft,
    Smartphone,
    Palette,
    Code2,
    Zap,
    GitBranch,
} from 'lucide-react';

const offers = [
    {
        title: 'Frontend Development',
        description:
            'Building responsive and performant web applications using React, Next.js, and modern JavaScript frameworks with pixel-perfect designs.',
        icon: PanelsTopLeft,
        featured: true,
    },
    {
        title: 'Responsive Design',
        description:
            'Creating mobile-first, responsive interfaces that work seamlessly across all devices and screen sizes with an excellent user experience.',
        icon: Smartphone,
        featured: true,
    },
    {
        title: 'UI/UX Design',
        description:
            'Designing intuitive and visually appealing user interfaces with a focus on usability, accessibility, and modern design principles.',
        icon: Palette,
    },
    {
        title: 'Custom Components',
        description:
            'Developing reusable, scalable component libraries and design systems that maintain consistency across applications.',
        icon: Code2,
    },
    {
        title: 'Performance Optimization',
        description:
            'Optimizing web applications for speed and efficiency through clean code, code splitting, and lazy loading.',
        icon: Zap,
    },
    {
        title: 'Code Review & Consulting',
        description:
            'Providing code reviews, architecture consulting, and technical guidance to improve your application quality.',
        icon: GitBranch,
    },
];

const Offers = () => {
    return (

        <section
            id="services"
            className="hero-section relative min-h-screen overflow-hidden px-5 py-16 bg-[#030704] text-white"
        >
            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />
            {/* Background grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(141,255,105,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(141,255,105,0.12) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    maskImage:
                        'radial-gradient(ellipse at center, black, transparent 80%)',
                }}
            />

            <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-primary/[0.07] blur-3xl" />

            <div className="relative mx-auto max-w-[1200px]">
                {/* Heading */}
                <div className="mb-14 text-center">

                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Code2 className="h-4 w-4 text-primary" />

                        <span>
                            {"What I Offer".split("").map((letter, index) => (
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

                    <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        {"Services & ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 12) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Solutions".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 23) * 0.12}s` }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 md:text-base">
                        {"I help businesses and individuals turn ideas into modern, responsive, and user-friendly digital experiences.".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 32) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}
                    </p>
                </div>

                {/* Offer Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {offers.map((offer) => {
                        const Icon = offer.icon;

                        return (
                            <article
                                key={offer.title}
                                className={`group rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_12px_35px_rgba(141,255,105,0.10)] ${offer.featured ? 'sm:col-span-1 lg:col-span-2' : ''
                                    }`}
                            >
                                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-black">
                                    <Icon size={27} />
                                </div>

                                <h3 className="mb-3 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-primary md:text-xl">
                                    {offer.title}
                                </h3>

                                <p className="text-sm leading-6 text-white/50 transition-colors duration-300 group-hover:text-white/70">
                                    {offer.description}
                                </p>

                                <div className="mt-6 h-px w-full bg-white/10 transition-all duration-300 group-hover:bg-primary/30" />
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Offers;
