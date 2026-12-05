
import React from 'react';
import { Mail, MapPin, Heart } from 'lucide-react';
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaDribbble,
} from 'react-icons/fa';

const Footer = () => {
    const quickLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Services', href: '#services' },
        { name: 'Contact', href: '#contact' },
    ];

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
        {
            icon: FaDribbble,
            url: 'https://dribbble.com',
            label: 'Dribbble',
        },
    ];

    return (
        <footer className="relative overflow-hidden rounded-b-3xl border-t border-white/10 bg-black px-5 pb-8 pt-16 text-white md:px-10">
            <div className="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-primary/[0.05] blur-3xl" />

            <div className="relative mx-auto max-w-[1200px]">
                {/* Footer Columns */}
                <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-3">
                    {/* Personal Information */}
                    <div>
                        <a
                            href="#home"
                            className="inline-block text-3xl font-bold text-primary transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(141,255,105,0.5)]"
                        >
                            {"Golam Kibria".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </a>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 md:text-base">
                            {"Crafting seamless digital experiences with modern web technologies and creative solutions.".split("").map((letter, index) => (
                                <span
                                    key={index}
                                    className="inline-block animate-letter-color"
                                    style={{ animationDelay: `${(index + 32) * 0.12}s` }}
                                >
                                    {letter === " " ? "\u00A0" : letter}
                                </span>
                            ))}
                        </p>

                        {/* Email */}
                        <a
                            href="mailto:gkibria99999@gmail.com"
                            className="group mt-6 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_8px_25px_rgba(141,255,105,0.08)]"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                <Mail size={19} />
                            </span>

                            <span className="break-all text-sm text-white/70 transition-colors group-hover:text-primary">
                                gkibria99999@gmail.com
                            </span>
                        </a>

                        {/* Location */}
                        <div className="group mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/[0.07] hover:shadow-[0_8px_25px_rgba(141,255,105,0.08)]">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black">
                                <MapPin size={19} />
                            </span>

                            <span className="text-sm text-white/70 transition-colors group-hover:text-primary">
                                Dhaka, Bangladesh
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-lg font-semibold">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-white/50 transition-all duration-300 hover:translate-x-1 hover:text-primary"
                                    >
                                        <span className="text-primary/50 transition-colors group-hover:text-primary">
                                            •
                                        </span>
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="mb-6 text-lg font-semibold">
                            Connect With Me
                        </h3>

                        <p className="mb-6 text-sm leading-7 text-white/50">
                            Let's connect and create something amazing together.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-black hover:shadow-[0_8px_25px_rgba(141,255,105,0.15)]"
                                    >
                                        <Icon size={20} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-white/40 sm:text-sm">
                        © {new Date().getFullYear()} Md Golam Kibria. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs text-white/40 sm:text-sm">
                        Built with
                        <Heart
                            size={15}
                            className="fill-primary text-primary"
                        />
                        using React & Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

