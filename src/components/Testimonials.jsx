import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const Testimonials = () => {
    const { testimonials } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.95 },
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

    const avatarImages = [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
        'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80'
    ];

    return (
        <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
            <div className="section-container">
                {/* Header */}
                <motion.div
                    ref={ref}
                    className="text-center max-w-3xl mx-auto mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-50 border border-accent-100 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-accent-500" />
                        <span className="text-accent-700 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
                    </motion.div>

                    <h2 className="section-title mb-4">
                        What People <span className="text-gradient">Say About Us</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Hear from our donors, volunteers, and the communities we serve about the impact of our work.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <motion.div
                    className="grid md:grid-cols-3 gap-8"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            className="group relative"
                            variants={cardVariants}
                        >
                            <div className="relative h-full p-8 rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl hover:border-primary-100 transition-all duration-500">
                                {/* Quote Icon */}
                                <div className="absolute -top-4 left-8">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-1 mb-6 mt-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <motion.svg
                                            key={i}
                                            className="w-5 h-5 text-accent-400"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                                            transition={{ delay: 0.5 + index * 0.1 + i * 0.05, duration: 0.3, type: 'spring' }}
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </motion.svg>
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-dark-600 leading-relaxed mb-8 text-lg italic">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4">
                                    <motion.div
                                        className="relative"
                                        whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
                                    >
                                        <img
                                            src={avatarImages[index]}
                                            alt={testimonial.name}
                                            className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-lg"
                                        />
                                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-secondary-500 border-2 border-white flex items-center justify-center">
                                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </motion.div>
                                    <div>
                                        <h4 className="font-bold text-dark-900">{testimonial.name}</h4>
                                        <p className="text-sm text-dark-500">{testimonial.role}</p>
                                    </div>
                                </div>

                                {/* Decorative Element */}
                                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-primary-50 to-transparent rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
