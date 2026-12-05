
import React, { useEffect, useState } from 'react';
import { Menu, X, Code } from 'lucide-react';

import {
    scrollToSection,
    useScrollSpy,
} from '../../hooks/useScrollSpy';

import { PERSONAL_INFO, NAV_LINKS } from '../../utils/constants';

const Navbar1 = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Active section detection
    const activeSection = useScrollSpy(
        NAV_LINKS.map((link) => link.id)
    );

    // Detect window scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        // Initial scroll check
        handleScroll();

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Handle navigation click
    const handleNavClick = (sectionId) => {
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    };

    // Scroll to home
    const handleLogoClick = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            {/* Navbar */}
            <nav
                className={`fixed top-0 left-0 right-0 z-[100] w-full py-4 transition-all duration-300 ${isScrolled
                    ? 'bg-black/50 backdrop-blur-lg shadow-lg'
                    : 'bg-transparent'
                    }`}
                style={{
                    transform: 'translate3d(0,0,0)',
                }}
            >
                <div className="max-w-[1320px] mx-auto px-5">
                    <div className="flex items-center justify-between">

                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <Code className="w-7 h-7 text-primary" />

                            <button
                                onClick={handleLogoClick}
                                className="text-2xl font-bold bg-linear-to-r from-primary via-primary/50 to-primary/30 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                                aria-label="Go to home"
                            >
                                {PERSONAL_INFO.name.split(' ')[0]}
                            </button>
                        </div>

                        {/* Desktop Navigation */}
                        <ul className="hidden md:flex items-center gap-7">
                            {NAV_LINKS.map((link) => (
                                <li key={link.id}>
                                    <button
                                        onClick={() => handleNavClick(link.id)}
                                        className={`text-base font-medium transition-all duration-300 ${activeSection === link.id
                                            ? 'text-primary'
                                            : 'text-white/70 hover:text-white'
                                            }`}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Hire Me Button */}
                        <div className="hidden md:flex items-center gap-2">
                            <button
                                onClick={() => scrollToSection('projects')}
                                className="group relative flex items-center gap-3 overflow-hidden px-7 py-2 rounded-xl border border-primary/40 text-white font-semibold transition-all duration-300 hover:-translate-y-1 hover:text-black"
                            >
                                {/* Animated Background */}
                                <span className="absolute inset-0 bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />

                                {/* Always Animated Border Glow */}
                                <span className="absolute inset-0 rounded-xl border border-primary/30 animate-pulse pointer-events-none" />

                                <span className="relative z-10 transition-colors duration-300">
                                    Hire Me
                                </span>


                            </button>

                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden text-white p-2"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMenuOpen}
                        >
                            {isMenuOpen ? (
                                <X size={26} />
                            ) : (
                                <Menu size={26} />
                            )}
                        </button>

                    </div>
                </div>

                {/* Mobile Navigation */}
                <div
                    className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg transition-all duration-300 overflow-hidden ${isMenuOpen
                        ? 'max-h-[500px] opacity-100 visible'
                        : 'max-h-0 opacity-0 invisible'
                        }`}
                >
                    <ul className="flex flex-col items-center gap-5 py-8">
                        {NAV_LINKS.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => handleNavClick(link.id)}
                                    className={`text-base font-semibold capitalize transition-colors duration-300 ${activeSection === link.id
                                        ? 'text-primary'
                                        : 'text-white hover:text-primary'
                                        }`}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}

                        {/* Mobile Hire Me */}
                        <li>
                            <button
                                onClick={() => handleNavClick('contact')}
                                className="px-7 py-3 bg-white text-[#212121] font-medium rounded-xl hover:bg-primary transition-all duration-300"
                            >
                                Hire Me
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
};

export default Navbar1;

