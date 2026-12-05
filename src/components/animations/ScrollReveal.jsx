
import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const ScrollReveal = ({
    children,
    animation = 'fadeUp',
    delay = 0,
    duration = 700,
    threshold = 0.1,
    className = '',
}) => {

    // Scroll reveal hook
    const { ref, isVisible } = useScrollReveal({
        threshold,
    });

    // Animation classes
    const animationClasses = {
        fadeUp: 'opacity-0 translate-y-8',
        fadeIn: 'opacity-0',
        slideLeft: 'opacity-0 -translate-x-12',
        slideRight: 'opacity-0 translate-x-12',
        scaleIn: 'opacity-0 scale-90',
    };

    // Visible classes
    const visibleClasses =
        'opacity-100 translate-y-0 translate-x-0 scale-100';

    // Select animation
    const selectedAnimation =
        animationClasses[animation] || animationClasses.fadeUp;

    return (
        <div
            ref={ref}
            className={`
        transition-all ease-out
        ${isVisible ? visibleClasses : selectedAnimation}
        ${className}
      `}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    );
};

