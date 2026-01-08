import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const Hero = () => {
    const { hero, organization } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 1.1 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1.2,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const buttonVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <motion.div
                className="absolute inset-0 z-0"
                variants={prefersReducedMotion ? {} : imageVariants}
                initial="hidden"
                animate="visible"
            >
                <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Children learning together"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 hero-gradient" />
                <div className="absolute inset-0 bg-gradient-to-b from-dark-950/30 via-transparent to-dark-950/60" />
            </motion.div>

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : {
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-40 right-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : {
                        x: [0, -40, 0],
                        y: [0, 40, 0],
                        scale: [1, 1.15, 1]
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                />
            </div>

            {/* Content */}
            <div className="section-container relative z-10 pt-32 pb-20">
                <motion.div
                    ref={ref}
                    className="max-w-4xl"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {/* Tagline */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
                        <span className="text-white/90 text-sm font-medium">{organization.tagline}</span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight mb-6 text-shadow-lg"
                    >
                        {hero.headline}
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-white/85 max-w-2xl mb-10 leading-relaxed"
                    >
                        {hero.subheadline}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap gap-4 mb-16"
                    >
                        <motion.a
                            href="#donate"
                            className="inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-primary-600 bg-white rounded-full shadow-2xl hover:bg-gray-50 transition-all duration-300"
                            variants={buttonVariants}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {hero.ctaText}
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </motion.a>
                        <motion.a
                            href="#about"
                            className="inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                            variants={buttonVariants}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {hero.ctaSecondary}
                        </motion.a>
                    </motion.div>

                    {/* Hero Stats */}
                    <motion.div
                        variants={itemVariants}
                        className="grid grid-cols-3 gap-6 max-w-xl"
                    >
                        {hero.stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="text-center p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ delay: 0.8 + index * 0.15, duration: 0.6 }}
                            >
                                <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                                    {inView && !prefersReducedMotion ? (
                                        <CountUp end={stat.value} duration={2.5} separator="," />
                                    ) : (
                                        stat.value.toLocaleString()
                                    )}
                                    {stat.suffix}
                                </div>
                                <div className="text-sm text-white/70 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
            >
                <motion.a
                    href="#about"
                    className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors"
                    animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <span className="text-sm font-medium">Scroll to explore</span>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </motion.a>
            </motion.div>
        </section>
    );
};

export default Hero;
