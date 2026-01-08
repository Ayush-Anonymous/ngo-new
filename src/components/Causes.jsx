import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const Causes = () => {
    const { causes } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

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
        hidden: { opacity: 0, y: 80, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const getProgressColor = (percentage) => {
        if (percentage >= 80) return 'from-secondary-500 to-secondary-400';
        if (percentage >= 50) return 'from-accent-500 to-accent-400';
        return 'from-primary-500 to-primary-400';
    };

    const getCategoryColor = (category) => {
        const colors = {
            Education: 'bg-primary-100 text-primary-700',
            Water: 'bg-accent-100 text-accent-700',
            Health: 'bg-secondary-100 text-secondary-700'
        };
        return colors[category] || 'bg-gray-100 text-gray-700';
    };

    const causeImages = [
        'https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1026&q=80',
        'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
        'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ];

    return (
        <section id="causes" className="py-24 md:py-32 bg-white overflow-hidden">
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-primary-500" />
                        <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">Support Our Work</span>
                    </motion.div>

                    <h2 className="section-title mb-4">
                        Help Power <span className="text-gradient">Our Causes</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Your donation can make a real difference. Choose a cause close to your heart and help us create lasting change.
                    </p>
                </motion.div>

                {/* Causes Grid */}
                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {causes.map((cause, index) => {
                        const percentage = Math.round((cause.raised / cause.goal) * 100);

                        return (
                            <motion.div
                                key={cause.id}
                                className="group relative"
                                variants={cardVariants}
                            >
                                <div className="relative h-full rounded-3xl bg-white border border-gray-100 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                                    {/* Image */}
                                    <div className="relative h-56 overflow-hidden">
                                        <motion.img
                                            src={causeImages[index]}
                                            alt={cause.title}
                                            className="w-full h-full object-cover"
                                            whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
                                            transition={{ duration: 0.6 }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-dark-950/20 to-transparent" />

                                        {/* Category Badge */}
                                        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(cause.category)}`}>
                                            {cause.category}
                                        </div>

                                        {/* Donors Badge */}
                                        <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-full bg-white/90 backdrop-blur-sm">
                                            <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                            <span className="text-sm font-medium text-dark-700">{cause.donors.toLocaleString()} donors</span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="text-xl font-display font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                                            {cause.title}
                                        </h3>
                                        <p className="text-dark-500 mb-6 leading-relaxed line-clamp-3">
                                            {cause.description}
                                        </p>

                                        {/* Progress Bar */}
                                        <div className="mb-4">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium text-dark-600">
                                                    Raised: <span className="text-dark-900 font-bold">${cause.raised.toLocaleString()}</span>
                                                </span>
                                                <span className="text-sm font-semibold text-primary-600">{percentage}%</span>
                                            </div>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className={`progress-fill bg-gradient-to-r ${getProgressColor(percentage)}`}
                                                    initial={{ width: 0 }}
                                                    animate={inView ? { width: `${percentage}%` } : { width: 0 }}
                                                    transition={{ delay: 0.5 + index * 0.2, duration: 1.5, ease: 'easeOut' }}
                                                />
                                            </div>
                                            <div className="flex justify-between items-center mt-2">
                                                <span className="text-xs text-dark-400">Goal: ${cause.goal.toLocaleString()}</span>
                                                <span className="text-xs text-dark-400">${(cause.goal - cause.raised).toLocaleString()} left</span>
                                            </div>
                                        </div>

                                        {/* Donate Button */}
                                        <motion.button
                                            className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 hover:from-primary-600 hover:to-primary-700 transition-all duration-300"
                                            whileHover={prefersReducedMotion ? {} : { y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Donate Now
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* View All Link */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 1, duration: 0.6 }}
                >
                    <a
                        href="#all-causes"
                        className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                    >
                        View All Causes
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Causes;
