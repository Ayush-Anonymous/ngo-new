import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

// Check for reduced motion preference
export const usePrefersReducedMotion = () => {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);

        const handleChange = (event) => {
            setPrefersReducedMotion(event.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    return prefersReducedMotion;
};

// Custom scroll reveal hook with Intersection Observer
export const useScrollReveal = (options = {}) => {
    const defaultOptions = {
        threshold: 0.1,
        triggerOnce: true,
        rootMargin: '-50px 0px',
        ...options,
    };

    const [ref, inView] = useInView(defaultOptions);
    const prefersReducedMotion = usePrefersReducedMotion();

    return {
        ref,
        inView: prefersReducedMotion ? true : inView,
        prefersReducedMotion,
    };
};

// Animation variants for Framer Motion
export const fadeInUp = {
    hidden: {
        opacity: 0,
        y: 60
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

export const fadeInDown = {
    hidden: {
        opacity: 0,
        y: -60
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

export const fadeInLeft = {
    hidden: {
        opacity: 0,
        x: -80
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

export const fadeInRight = {
    hidden: {
        opacity: 0,
        x: 80
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

export const scaleIn = {
    hidden: {
        opacity: 0,
        scale: 0.8
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        }
    }
};

export const staggerItem = {
    hidden: {
        opacity: 0,
        y: 40
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

// Image reveal animation
export const imageReveal = {
    hidden: {
        opacity: 0,
        scale: 1.1,
        filter: 'blur(10px)'
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
};

// Slide in from side with scale
export const slideInScale = (direction = 'left') => ({
    hidden: {
        opacity: 0,
        x: direction === 'left' ? -100 : 100,
        scale: 0.95
    },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
        }
    }
});

// Number counter animation hook
export const useCountUp = (end, duration = 2000, inView = false) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;

        let startTime = null;
        const startValue = 0;
        const endValue = end;

        const animate = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(startValue + (endValue - startValue) * easeOut));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [end, duration, inView]);

    return count;
};
