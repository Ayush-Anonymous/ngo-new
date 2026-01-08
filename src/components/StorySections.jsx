import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePrefersReducedMotion } from '../hooks/useAnimations';

const StorySections = () => {
    const prefersReducedMotion = usePrefersReducedMotion();

    const stories = [
        {
            id: 1,
            title: "Education Changes Lives",
            subtitle: "Building Schools, Building Futures",
            description: "Every child deserves access to quality education. We've built over 200 schools in remote villages, bringing learning opportunities to children who previously had to walk miles for basic education. Our schools are equipped with modern facilities, trained teachers, and comprehensive curricula that prepare students for a brighter future.",
            stats: [
                { value: "200+", label: "Schools Built" },
                { value: "15,000+", label: "Students Enrolled" },
                { value: "95%", label: "Graduation Rate" }
            ],
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1122&q=80",
            color: "primary",
            reverse: false
        },
        {
            id: 2,
            title: "Healthcare for All",
            subtitle: "Saving Lives, One Patient at a Time",
            description: "Access to healthcare should not be a privilege. Our mobile medical units travel to the most remote communities, providing essential healthcare services to those who need it most. From maternal care to disease prevention, we're committed to ensuring everyone has access to quality medical treatment.",
            stats: [
                { value: "100K+", label: "Patients Treated" },
                { value: "50+", label: "Medical Camps" },
                { value: "24/7", label: "Emergency Care" }
            ],
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            color: "secondary",
            reverse: true
        },
        {
            id: 3,
            title: "Clean Water Initiative",
            subtitle: "Every Drop Counts",
            description: "Clean water is the foundation of life. We've installed over 500 water wells in communities suffering from water scarcity and waterborne diseases. Each well serves hundreds of families, providing them with safe drinking water and improving their overall health and quality of life.",
            stats: [
                { value: "500+", label: "Wells Built" },
                { value: "250K+", label: "Lives Impacted" },
                { value: "99%", label: "Water Purity" }
            ],
            image: "https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            color: "accent",
            reverse: false
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            primary: {
                badge: 'bg-primary-50 border-primary-100 text-primary-600',
                dot: 'bg-primary-500',
                stat: 'text-primary-600',
                gradient: 'from-primary-500 to-primary-600'
            },
            secondary: {
                badge: 'bg-secondary-50 border-secondary-100 text-secondary-600',
                dot: 'bg-secondary-500',
                stat: 'text-secondary-600',
                gradient: 'from-secondary-500 to-secondary-600'
            },
            accent: {
                badge: 'bg-accent-50 border-accent-100 text-accent-700',
                dot: 'bg-accent-500',
                stat: 'text-accent-600',
                gradient: 'from-accent-500 to-accent-600'
            }
        };
        return colors[color] || colors.primary;
    };

    return (
        <section className="py-24 md:py-32 bg-white overflow-hidden">
            <div className="section-container">
                {stories.map((story, index) => {
                    const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
                    const colorClasses = getColorClasses(story.color);

                    const textVariants = {
                        hidden: { opacity: 0, x: story.reverse ? 80 : -80 },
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
                        hidden: { opacity: 0, x: story.reverse ? -80 : 80, scale: 0.95 },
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

                    return (
                        <div
                            key={story.id}
                            ref={ref}
                            className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index !== stories.length - 1 ? 'mb-32' : ''
                                }`}
                        >
                            {/* Text Content */}
                            <motion.div
                                className={story.reverse ? 'lg:order-2' : 'lg:order-1'}
                                variants={prefersReducedMotion ? {} : textVariants}
                                initial="hidden"
                                animate={inView ? 'visible' : 'hidden'}
                            >
                                {/* Badge */}
                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6 ${colorClasses.badge}`}>
                                    <span className={`w-2 h-2 rounded-full ${colorClasses.dot}`} />
                                    <span className="text-sm font-semibold uppercase tracking-wider">{story.subtitle}</span>
                                </div>

                                {/* Title */}
                                <h2 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6 leading-tight">
                                    {story.title}
                                </h2>

                                {/* Description */}
                                <p className="text-lg text-dark-500 leading-relaxed mb-8">
                                    {story.description}
                                </p>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-6 mb-8">
                                    {story.stats.map((stat, statIndex) => (
                                        <motion.div
                                            key={statIndex}
                                            className="text-center p-4 rounded-2xl bg-gray-50"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                            transition={{ delay: 0.4 + statIndex * 0.1, duration: 0.5 }}
                                        >
                                            <div className={`text-2xl md:text-3xl font-display font-bold ${colorClasses.stat} mb-1`}>
                                                {stat.value}
                                            </div>
                                            <div className="text-sm text-dark-400">{stat.label}</div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <motion.a
                                    href="#donate"
                                    className={`inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r ${colorClasses.gradient} text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Support This Cause
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </motion.a>
                            </motion.div>

                            {/* Image */}
                            <motion.div
                                className={`relative ${story.reverse ? 'lg:order-1' : 'lg:order-2'}`}
                                variants={prefersReducedMotion ? {} : imageVariants}
                                initial="hidden"
                                animate={inView ? 'visible' : 'hidden'}
                            >
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src={story.image}
                                        alt={story.title}
                                        className="w-full h-[400px] md:h-[500px] object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 via-transparent to-transparent" />
                                </div>

                                {/* Floating Element */}
                                <motion.div
                                    className={`absolute ${story.reverse ? '-bottom-6 -right-6 md:right-8' : '-bottom-6 -left-6 md:left-8'} p-4 md:p-6 rounded-2xl bg-white shadow-2xl border border-gray-100`}
                                    initial={{ opacity: 0, scale: 0.8, y: 40 }}
                                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 40 }}
                                    transition={{ delay: 0.6, duration: 0.6, type: 'spring' }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses.gradient} flex items-center justify-center shadow-lg`}>
                                            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-display font-bold text-dark-900">100%</div>
                                            <div className="text-sm text-dark-500">Verified Impact</div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Decorative Blurs */}
                                <div className={`absolute -z-10 ${story.reverse ? '-bottom-16 -left-16' : '-bottom-16 -right-16'} w-64 h-64 bg-${story.color}-100 rounded-full blur-3xl opacity-60`} />
                            </motion.div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default StorySections;
