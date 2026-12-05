
import React, { useEffect, useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

import {
    scrollToSection,
    useScrollSpy,
} from '../../hooks/useScrollSpy';

// Navigation Links
const NAV_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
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

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
                ? 'bg-black/90 backdrop-blur-lg shadow-lg py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('home');
                    }}
                    className="flex items-center gap-2"
                >
                    <Code2 className="w-8 h-8 text-primary" />

                    <span className="text-2xl font-bold text-white">
                        Kibria<span className="text-primary">.</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <li key={link.id}>
                            <button
                                onClick={() => handleNavClick(link.id)}
                                className={`text-sm font-semibold capitalize transition-all duration-300 relative ${activeSection === link.id
                                    ? 'text-primary'
                                    : 'text-white/80 hover:text-primary'
                                    }`}
                            >
                                {link.label}

                                {activeSection === link.id && (
                                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary rounded-full" />
                                )}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden text-white p-2"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? (
                        <X size={26} />
                    ) : (
                        <Menu size={26} />
                    )}
                </button>

            </nav>

            {/* Mobile Navigation */}
            <div
                className={`lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-lg transition-all duration-300 overflow-hidden ${isMenuOpen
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
                </ul>
            </div>
        </header>
    );
};

export default Navbar;




