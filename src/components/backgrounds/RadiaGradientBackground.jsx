
import React from 'react';

const RadialGradientBackground = ({ variant = 'default' }) => {
    const backgrounds = {
        hero: 'bg-[radial-gradient(ellipse_at_top_left,rgba(141,255,105,0.12),transparent_50%)]',
        default: 'bg-[radial-gradient(circle,rgba(141,255,105,0.08),transparent_60%)]',
    };

    return (
        <div
            className={`absolute inset-0 pointer-events-none ${backgrounds[variant] || backgrounds.default}`}
            aria-hidden="true"
        />
    );
};

export default RadialGradientBackground;

