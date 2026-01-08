import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const Impact = () => {
    const { impact } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const headingVariants = {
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

    const getIcon = (index) => {
        const icons = [
            <svg key="money" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>,
            <svg key="users" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>,
            <svg key="heart" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>,
            <svg key="building" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ];
        return icons[index % icons.length];
    };

    const getGradient = (index) => {
        const gradients = [
            'from-primary-500 to-primary-600',
            'from-secondary-500 to-secondary-600',
            'from-accent-500 to-accent-600',
            'from-dark-600 to-dark-700'
        ];
        return gradients[index % gradients.length];
    };

    return (
        <section id="impact" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-dark-950/95 via-dark-900/90 to-primary-900/80" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-0 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary-500/15 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : { scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                />
            </div>

            <div className="section-container relative z-10">
                {/* Header */}
                <motion.div
                    ref={ref}
                    className="text-center max-w-3xl mx-auto mb-16"
                    variants={prefersReducedMotion ? {} : headingVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6"
                        variants={headingVariants}
                    >
                        <span className="w-2 h-2 rounded-full bg-secondary-400" />
                        <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Our Impact</span>
                    </motion.div>

                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
                        variants={headingVariants}
                    >
                        {impact.title}
                    </motion.h2>
                    <motion.p
                        className="text-xl text-white/70"
                        variants={headingVariants}
                    >
                        {impact.subtitle}
                    </motion.p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {impact.stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="relative group"
                            variants={itemVariants}
                        >
                            <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden">
                                {/* Glow Effect */}
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${getGradient(index)} blur-xl`} />

                                {/* Content */}
                                <div className="relative z-10">
                                    {/* Icon */}
                                    <motion.div
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getGradient(index)} flex items-center justify-center text-white mb-6 shadow-lg`}
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                                        transition={{ delay: 0.3 + index * 0.15, duration: 0.6, type: 'spring' }}
                                    >
                                        {getIcon(index)}
                                    </motion.div>

                                    {/* Number */}
                                    <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                                        {stat.prefix && <span>{stat.prefix}</span>}
                                        {inView && !prefersReducedMotion ? (
                                            <CountUp
                                                end={stat.value}
                                                duration={2.5}
                                                separator=","
                                                delay={0.5}
                                            />
                                        ) : (
                                            stat.value.toLocaleString()
                                        )}
                                        {stat.suffix && <span className="text-3xl">{stat.suffix}</span>}
                                    </div>

                                    {/* Label */}
                                    <p className="text-white/60 font-medium text-lg">{stat.label}</p>
                                </div>

                                {/* Decorative Corner */}
                                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${getGradient(index)} opacity-10 rounded-bl-3xl`} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Trust Indicators */}
                <motion.div
                    className="mt-16 pt-16 border-t border-white/10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 1, duration: 0.6 }}
                >
                    <p className="text-center text-white/50 text-sm uppercase tracking-wider mb-8">Trusted by leading organizations worldwide</p>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                        {content.partners.map((partner, index) => (
                            <motion.div
                                key={partner}
                                className="text-white/40 hover:text-white/70 font-display font-bold text-lg transition-colors duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
                            >
                                {partner}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Impact;
