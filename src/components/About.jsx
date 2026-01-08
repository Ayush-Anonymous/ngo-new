import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const About = () => {
    const { about } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

    const textVariants = {
        hidden: { opacity: 0, x: -80 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, x: 80, scale: 0.95 },
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: {
                duration: 0.9,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.2
            }
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const staggerItem = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    return (
        <section id="about" className="py-24 md:py-32 bg-white overflow-hidden">
            <div className="section-container">
                <div
                    ref={ref}
                    className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                >
                    {/* Text Content - Slides from Left */}
                    <motion.div
                        variants={prefersReducedMotion ? {} : textVariants}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        {/* Section Label */}
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-6"
                            variants={staggerItem}
                        >
                            <span className="w-2 h-2 rounded-full bg-primary-500" />
                            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">About Us</span>
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            className="section-title mb-4"
                            variants={staggerItem}
                        >
                            {about.title}
                        </motion.h2>

                        {/* Subtitle */}
                        <motion.p
                            className="text-xl md:text-2xl text-secondary-600 font-medium mb-6"
                            variants={staggerItem}
                        >
                            {about.subtitle}
                        </motion.p>

                        {/* Description */}
                        <motion.p
                            className="text-lg text-dark-500 leading-relaxed mb-8"
                            variants={staggerItem}
                        >
                            {about.description}
                        </motion.p>

                        {/* Mission & Vision */}
                        <motion.div
                            className="space-y-6 mb-10"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={inView ? 'visible' : 'hidden'}
                        >
                            <motion.div
                                className="flex gap-4 p-5 rounded-2xl bg-gradient-to-r from-primary-50 to-transparent border-l-4 border-primary-500"
                                variants={staggerItem}
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                                        <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-dark-900 mb-1">Our Mission</h4>
                                    <p className="text-dark-500">{about.mission}</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex gap-4 p-5 rounded-2xl bg-gradient-to-r from-secondary-50 to-transparent border-l-4 border-secondary-500"
                                variants={staggerItem}
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-xl bg-secondary-100 flex items-center justify-center">
                                        <svg className="w-6 h-6 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-dark-900 mb-1">Our Vision</h4>
                                    <p className="text-dark-500">{about.vision}</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* CTA */}
                        <motion.a
                            href="#programs"
                            className="btn-primary"
                            variants={staggerItem}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Explore Our Programs
                            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </motion.a>
                    </motion.div>

                    {/* Image - Slides from Right */}
                    <motion.div
                        className="relative"
                        variants={prefersReducedMotion ? {} : imageVariants}
                        initial="hidden"
                        animate={inView ? 'visible' : 'hidden'}
                    >
                        {/* Main Image */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1031&q=80"
                                alt="Children in classroom"
                                className="w-full h-[500px] lg:h-[600px] object-cover"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 via-transparent to-transparent" />
                        </div>

                        {/* Floating Stats Card */}
                        <motion.div
                            className="absolute -bottom-8 -left-8 md:left-8 p-6 rounded-2xl bg-white shadow-2xl border border-gray-100"
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.9 }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary-500 to-secondary-600 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-3xl font-display font-bold text-dark-900">15+</div>
                                    <div className="text-dark-500 font-medium">Years of Impact</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            className="absolute -top-4 -right-4 md:right-8 p-4 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-xl"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                            transition={{ delay: 1, duration: 0.5, type: 'spring' }}
                        >
                            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </motion.div>

                        {/* Decorative Elements */}
                        <div className="absolute -z-10 -bottom-16 -right-16 w-64 h-64 bg-secondary-100 rounded-full blur-3xl opacity-60" />
                        <div className="absolute -z-10 -top-16 -left-16 w-48 h-48 bg-primary-100 rounded-full blur-3xl opacity-60" />
                    </motion.div>
                </div>

                {/* Highlights Section */}
                <motion.div
                    className="grid md:grid-cols-3 gap-8 mt-24"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.2 }
                        }
                    }}
                >
                    {about.highlights.map((highlight, index) => (
                        <motion.div
                            key={index}
                            className="group p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-2xl hover:border-primary-100 transition-all duration-500"
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
                                }
                            }}
                            whileHover={prefersReducedMotion ? {} : { y: -8 }}
                        >
                            <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center ${index === 0 ? 'bg-primary-100 text-primary-600' :
                                    index === 1 ? 'bg-secondary-100 text-secondary-600' :
                                        'bg-accent-100 text-accent-600'
                                }`}>
                                {index === 0 && (
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                )}
                                {index === 1 && (
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                )}
                                {index === 2 && (
                                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                )}
                            </div>
                            <h3 className="text-xl font-display font-bold text-dark-900 mb-3">{highlight.title}</h3>
                            <p className="text-dark-500 leading-relaxed">{highlight.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
