
import React, { useState } from 'react';
import {
    Mail,
    MapPin,
    Send,
    ArrowUpRight,
    Quote,
    ChevronUp,
} from 'lucide-react';

import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
} from 'react-icons/fa';
const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const subject = encodeURIComponent(
            `Portfolio Contact from ${formData.name}`
        );

        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );

        window.location.href =
            `mailto:gkibria99999@gmail.com?subject=${subject}&body=${body}`;
    };

    const socialLinks = [
        {
            icon: FaGithub,
            url: 'https://github.com/kibria035',
            label: 'GitHub',
        },
        {
            icon: FaLinkedin,
            url: 'https://linkedin.com',
            label: 'LinkedIn',
        },
        {
            icon: FaTwitter,
            url: 'https://twitter.com',
            label: 'Twitter',
        },
    ];

    return (

        <section
            id="contact"
            className="hero-section relative overflow-hidden bg-black px-5 py-10 text-white md:px-10"
        >
            {/* Animated Background */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />
            <div className="hero-grid absolute inset-0" />
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.06] blur-3xl" />

            <div className="relative mx-auto max-w-[1200px]">
                {/* Section Heading */}
                <div className="mb-14 text-center">


                    <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                        <Quote className="h-4 w-4 text-primary" />

                        <span className="text-sm font-medium">
                            {"Get In Touch".split("").map((letter, index) => (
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
                        {"Let's Work ".split("").map((letter, index) => (
                            <span
                                key={index}
                                className="inline-block animate-letter-color"
                                style={{ animationDelay: `${(index + 12) * 0.12}s` }}
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>
                        ))}

                        <span>
                            {"Together".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 22) * 0.12}s` }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </h2>




                    <p className="mt-5 text-sm text-white/50 md:text-base">
                        Have a project in mind? Let's discuss how we can bring
                        your ideas to life.
                    </p>
                </div>

                {/* Contact Content */}
                <div className="grid gap-10 lg:grid-cols-2">
                    {/* Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-[0_10px_35px_rgba(141,255,105,0.06)] sm:p-8"
                    >
                        <div className="mb-6">
                            <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-white/80"
                            >
                                Name
                            </label>

                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-primary focus:bg-primary/[0.04] focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        <div className="mb-6">
                            <label
                                htmlFor="email"
                                className="mb-3 block text-sm text-white/80"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-primary focus:bg-primary/[0.04] focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        <div className="mb-7">
                            <label
                                htmlFor="message"
                                className="mb-3 block text-sm text-white/80"
                            >
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-primary focus:bg-primary/[0.04] focus:ring-2 focus:ring-primary/10"
                            />
                        </div>

                        <button
                            type="submit"
                            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-primary/20 via-primary/60 to-primary px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(141,255,105,0.2)]"
                        >
                            Send Message
                            <Send
                                size={18}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </button>
                    </form>

                    {/* Contact Information */}
                    <div className="flex flex-col justify-center">
                        <h3 className="text-2xl font-semibold">
                            Let's <span className="text-primary">Connect</span>
                        </h3>

                        <p className="mt-5 max-w-lg leading-7 text-white/50">
                            I'm always open to discussing new projects,
                            creative ideas, or opportunities to be part of
                            your vision. Feel free to reach out!
                        </p>

                        {/* Email Card */}
                        <a
                            href="mailto:gkibria99999@gmail.com"
                            className="group mt-8 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_10px_30px_rgba(141,255,105,0.08)]"
                        >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                <Mail size={25} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-sm text-white/50">Email</p>
                                <p className="mt-1 break-all text-sm font-medium text-white sm:text-base">
                                    gkibria99999@gmail.com
                                </p>
                            </div>

                            <ArrowUpRight
                                size={20}
                                className="text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                            />
                        </a>

                        {/* Location Card */}
                        <div className="group mt-4 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_10px_30px_rgba(141,255,105,0.08)]">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                <MapPin size={25} />
                            </div>

                            <div>
                                <p className="text-sm text-white/50">Location</p>
                                <p className="mt-1 text-base font-medium text-white">
                                    Dhaka, Bangladesh
                                </p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-8">
                            <p className="mb-5 text-sm text-white/50">
                                Connect with me
                            </p>

                            <div className="flex gap-4">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.label}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-black hover:shadow-[0_8px_25px_rgba(141,255,105,0.15)]"
                                        >
                                            <Icon size={23} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Scroll Down */}
            {/* <a
                href="#about"
                aria-label="Scroll to About section"
                className="scroll-indicator absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-green-400 transition-colors hover:text-green-200"
            >
                <ChevronUp className="h-7 w-7" />
            </a> */}
        </section>
    );
};

export default Contact;

