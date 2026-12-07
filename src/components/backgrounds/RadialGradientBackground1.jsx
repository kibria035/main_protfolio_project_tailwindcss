
import React from "react";

const RadialGradientBackground1 = ({ variant = "hero" }) => {

    const backgrounds = {
        hero: "bg-[radial-gradient(ellipse_at_top_left,rgba(141,255,105,0.12),transparent_50%)]",
        default: "bg-[radial-gradient(circle,rgba(141,255,105,0.08),transparent_60%)]",
    };

    return (
        <div
            className={`absolute inset-0 pointer-events-none overflow-hidden ${backgrounds[variant] || backgrounds.default
                }`}
            aria-hidden="true"
        >
            {/* Animated Background Shapes */}
            <div className="hero-glow hero-glow-one" />
            <div className="hero-glow hero-glow-two" />
            <div className="hero-glow hero-glow-three" />

            {/* Background Grid */}
            <div className="hero-grid absolute inset-0" />
        </div>
    );
};

export default RadialGradientBackground1;
