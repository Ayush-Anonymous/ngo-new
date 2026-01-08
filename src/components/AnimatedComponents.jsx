import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

// Animated Section Wrapper - handles scroll reveal
export const AnimatedSection = ({
    children,
    className = '',
    animation = 'fadeUp',
    delay = 0,
    threshold = 0.1,
    once = true
}) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({
        threshold,
        triggerOnce: once,
        rootMargin: '-50px 0px',
    });

    const animations = {
        fadeUp: {
            hidden: { opacity: 0, y: 60 },
            visible: { opacity: 1, y: 0 }
        },
        fadeDown: {
            hidden: { opacity: 0, y: -60 },
            visible: { opacity: 1, y: 0 }
        },
        fadeLeft: {
            hidden: { opacity: 0, x: -80 },
            visible: { opacity: 1, x: 0 }
        },
        fadeRight: {
            hidden: { opacity: 0, x: 80 },
            visible: { opacity: 1, x: 0 }
        },
        scaleUp: {
            hidden: { opacity: 0, scale: 0.85 },
            visible: { opacity: 1, scale: 1 }
        },
        fade: {
            hidden: { opacity: 0 },
            visible: { opacity: 1 }
        }
    };

    const selectedAnimation = animations[animation] || animations.fadeUp;

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={selectedAnimation}
            transition={{
                duration: 0.7,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
        >
            {children}
        </motion.div>
    );
};

// Stagger Container for multiple children
export const StaggerContainer = ({
    children,
    className = '',
    staggerDelay = 0.1,
    delayChildren = 0
}) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
        rootMargin: '-30px 0px',
    });

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            ref={ref}
            className={className}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: staggerDelay,
                        delayChildren,
                    }
                }
            }}
        >
            {children}
        </motion.div>
    );
};

// Stagger Item - child of StaggerContainer
export const StaggerItem = ({
    children,
    className = '',
    animation = 'fadeUp'
}) => {
    const animations = {
        fadeUp: {
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 }
        },
        fadeLeft: {
            hidden: { opacity: 0, x: -40 },
            visible: { opacity: 1, x: 0 }
        },
        fadeRight: {
            hidden: { opacity: 0, x: 40 },
            visible: { opacity: 1, x: 0 }
        },
        scale: {
            hidden: { opacity: 0, scale: 0.8 },
            visible: { opacity: 1, scale: 1 }
        }
    };

    return (
        <motion.div
            className={className}
            variants={animations[animation] || animations.fadeUp}
            transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
        >
            {children}
        </motion.div>
    );
};

// Parallax Image Component
export const ParallaxImage = ({
    src,
    alt,
    className = '',
    parallaxStrength = 30
}) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({
        threshold: 0,
        triggerOnce: false,
    });

    if (prefersReducedMotion) {
        return (
            <div ref={ref} className={`overflow-hidden ${className}`}>
                <img src={src} alt={alt} className="w-full h-full object-cover" />
            </div>
        );
    }

    return (
        <motion.div
            ref={ref}
            className={`overflow-hidden ${className}`}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            <motion.img
                src={src}
                alt={alt}
                className="w-full h-full object-cover"
                style={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
            />
        </motion.div>
    );
};

// Text Reveal Animation
export const TextReveal = ({
    children,
    className = '',
    as = 'span',
    delay = 0
}) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({
        threshold: 0.5,
        triggerOnce: true,
    });

    const Component = motion[as];

    if (prefersReducedMotion) {
        return <span className={className}>{children}</span>;
    }

    return (
        <span className="overflow-hidden inline-block">
            <Component
                ref={ref}
                className={className}
                initial={{ y: '100%', opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{
                    duration: 0.7,
                    delay,
                    ease: [0.25, 0.46, 0.45, 0.94]
                }}
            >
                {children}
            </Component>
        </span>
    );
};

// Hover Scale Card
export const HoverCard = ({
    children,
    className = '',
    hoverScale = 1.02,
    hoverY = -8
}) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            className={className}
            whileHover={{
                scale: hoverScale,
                y: hoverY,
                transition: { duration: 0.3, ease: 'easeOut' }
            }}
            whileTap={{ scale: 0.98 }}
        >
            {children}
        </motion.div>
    );
};

export default AnimatedSection;
