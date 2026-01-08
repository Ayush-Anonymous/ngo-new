import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import content from '../data/content.json';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const Programs = () => {
    const { programs } = content;
    const prefersReducedMotion = usePrefersReducedMotion();
    const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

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

    const cardVariants = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        }
    };

    const getIcon = (iconType) => {
        const icons = {
            education: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
            ),
            health: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            ),
            water: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
            community: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        };
        return icons[iconType] || icons.education;
    };

    const getColorClasses = (color) => {
        const colors = {
            primary: {
                bg: 'bg-primary-50',
                border: 'border-primary-100',
                icon: 'bg-gradient-to-br from-primary-500 to-primary-600',
                text: 'text-primary-600',
                hover: 'group-hover:from-primary-600 group-hover:to-primary-700'
            },
            secondary: {
                bg: 'bg-secondary-50',
                border: 'border-secondary-100',
                icon: 'bg-gradient-to-br from-secondary-500 to-secondary-600',
                text: 'text-secondary-600',
                hover: 'group-hover:from-secondary-600 group-hover:to-secondary-700'
            },
            accent: {
                bg: 'bg-accent-50',
                border: 'border-accent-100',
                icon: 'bg-gradient-to-br from-accent-500 to-accent-600',
                text: 'text-accent-600',
                hover: 'group-hover:from-accent-600 group-hover:to-accent-700'
            },
            dark: {
                bg: 'bg-dark-50',
                border: 'border-dark-100',
                icon: 'bg-gradient-to-br from-dark-600 to-dark-700',
                text: 'text-dark-600',
                hover: 'group-hover:from-dark-700 group-hover:to-dark-800'
            }
        };
        return colors[color] || colors.primary;
    };

    return (
        <section id="programs" className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-50 border border-secondary-100 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-secondary-500" />
                        <span className="text-secondary-600 text-sm font-semibold uppercase tracking-wider">What We Do</span>
                    </motion.div>

                    <h2 className="section-title mb-4">
                        Our <span className="text-gradient">Programs</span>
                    </h2>
                    <p className="section-subtitle mx-auto">
                        We focus on key areas that create lasting impact and empower communities to build sustainable futures.
                    </p>
                </motion.div>

                {/* Programs Grid */}
                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {programs.map((program, index) => {
                        const colorClasses = getColorClasses(program.color);

                        return (
                            <motion.div
                                key={program.id}
                                className="group relative"
                                variants={cardVariants}
                            >
                                <div className={`relative h-full p-8 rounded-3xl ${colorClasses.bg} border ${colorClasses.border} overflow-hidden transition-all duration-500 hover:shadow-2xl`}>
                                    {/* Background Gradient on Hover */}
                                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${colorClasses.icon} blur-3xl scale-150`} />

                                    {/* Content */}
                                    <div className="relative z-10">
                                        {/* Icon */}
                                        <motion.div
                                            className={`w-16 h-16 rounded-2xl ${colorClasses.icon} ${colorClasses.hover} flex items-center justify-center text-white mb-6 shadow-lg transition-all duration-500`}
                                            whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 5 }}
                                        >
                                            {getIcon(program.icon)}
                                        </motion.div>

                                        {/* Title */}
                                        <h3 className="text-xl font-display font-bold text-dark-900 mb-3 group-hover:text-dark-950 transition-colors">
                                            {program.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-dark-500 mb-6 leading-relaxed group-hover:text-dark-600 transition-colors">
                                            {program.description}
                                        </p>

                                        {/* Stats */}
                                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border ${colorClasses.border}`}>
                                            <span className={`font-bold ${colorClasses.text}`}>{program.stats.value}</span>
                                            <span className="text-dark-400 text-sm">{program.stats.label}</span>
                                        </div>
                                    </div>

                                    {/* Decorative Corner */}
                                    <div className={`absolute -top-10 -right-10 w-32 h-32 ${colorClasses.icon} opacity-5 rounded-full transform group-hover:scale-150 group-hover:opacity-10 transition-all duration-700`} />
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                >
                    <motion.a
                        href="#volunteer"
                        className="btn-accent inline-flex items-center gap-3"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Get Involved
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default Programs;
