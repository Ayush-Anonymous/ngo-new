import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const CallToAction = () => {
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
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    return (
        <section id="donate" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 animated-gradient" />
                <div className="absolute inset-0 bg-dark-950/40" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : { scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                    className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"
                    animate={prefersReducedMotion ? {} : { scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                />

                {/* Floating Shapes */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-4 h-4 bg-white/20 rounded-full"
                        style={{
                            top: `${20 + i * 15}%`,
                            left: `${10 + i * 15}%`,
                        }}
                        animate={prefersReducedMotion ? {} : {
                            y: [0, -30, 0],
                            opacity: [0.3, 0.7, 0.3],
                        }}
                        transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: i * 0.5,
                        }}
                    />
                ))}
            </div>

            <div className="section-container relative z-10">
                <motion.div
                    ref={ref}
                    className="max-w-4xl mx-auto text-center"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
                        variants={itemVariants}
                    >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Make an Impact Today</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight"
                        variants={itemVariants}
                    >
                        Together, We Can Create a{' '}
                        <span className="relative">
                            <span className="relative z-10">Better Tomorrow</span>
                            <motion.span
                                className="absolute bottom-2 left-0 w-full h-3 bg-accent-400/40 -z-0"
                                initial={{ scaleX: 0 }}
                                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                                transition={{ delay: 0.8, duration: 0.6 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
                        variants={itemVariants}
                    >
                        Your generosity can transform lives. Every donation, no matter the size, brings hope and creates lasting change in communities around the world.
                    </motion.p>

                    {/* Donation Options */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-4 mb-10"
                        variants={itemVariants}
                    >
                        {['$25', '$50', '$100', '$250', 'Custom'].map((amount, index) => (
                            <motion.button
                                key={amount}
                                className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 ${amount === '$100'
                                        ? 'bg-white text-primary-600 shadow-2xl'
                                        : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                                    }`}
                                whileHover={prefersReducedMotion ? {} : { scale: 1.05, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                            >
                                {amount}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-4"
                        variants={itemVariants}
                    >
                        <motion.a
                            href="#donate-form"
                            className="inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-primary-600 bg-white rounded-full shadow-2xl hover:bg-gray-50 transition-all duration-300"
                            whileHover={prefersReducedMotion ? {} : { scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            Donate Now
                        </motion.a>
                        <motion.a
                            href="#volunteer"
                            className="inline-flex items-center gap-3 px-10 py-5 text-xl font-semibold text-white border-2 border-white/30 rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                            whileHover={prefersReducedMotion ? {} : { scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Become a Volunteer
                        </motion.a>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div
                        className="mt-12 pt-10 border-t border-white/10"
                        variants={itemVariants}
                    >
                        <p className="text-white/50 text-sm mb-6">100% of donations go directly to our programs</p>
                        <div className="flex flex-wrap justify-center items-center gap-8">
                            {['Secure Payment', 'Tax Deductible', '501(c)(3) Certified'].map((badge, index) => (
                                <div key={badge} className="flex items-center gap-2 text-white/60">
                                    <svg className="w-5 h-5 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                    <span className="text-sm font-medium">{badge}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
