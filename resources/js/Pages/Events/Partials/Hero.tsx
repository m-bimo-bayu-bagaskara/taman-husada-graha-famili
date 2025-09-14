import { motion } from "framer-motion";
import {
    Calendar,
    Users,
    Sparkles,
    ArrowRight,
    Clock,
    Zap,
} from "lucide-react";

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    return (
        <motion.section
            className="relative bg-gradient-to-b from-emerald-50 via-green-50/80 to-white py-32 overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 left-16"
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 8, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Calendar className="w-24 h-24 text-emerald-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-32 right-20"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -10, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <Users className="w-20 h-20 text-green-400/25" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 left-1/4"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.35, 0.15],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                >
                    <Clock className="w-28 h-28 text-teal-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-12"
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Zap className="w-16 h-16 text-emerald-400/30" />
                </motion.div>

                {/* Animated blobs */}
                <motion.div
                    className="absolute top-1/4 right-1/3 w-96 h-96 bg-emerald-200/15 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -40, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-green-200/10 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 20, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-5xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-8"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Calendar className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span className="text-emerald-600 font-medium text-lg">
                            Events & Workshop
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-emerald-900 leading-tight mb-8"
                        variants={itemVariants}
                    >
                        Ikuti Kegiatan & <br className="hidden sm:block" />
                        <span className="relative inline-block text-green-700">
                            Workshop Kami
                            <motion.div
                                className="absolute -bottom-3 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>{" "}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        className="text-xl sm:text-2xl text-gray-700 leading-relaxed mb-8"
                        variants={itemVariants}
                    >
                        Bergabunglah dalam berbagai acara edukatif,{" "}
                        <span className="text-emerald-700 font-semibold">
                            workshop interaktif
                        </span>
                        , dan kegiatan community yang menginspirasi untuk hidup
                        yang lebih sehat dan berkelanjutan.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
                        variants={itemVariants}
                    >
                        <motion.button
                            onClick={() => {
                                document
                                    .getElementById("upcoming-events")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                            }}
                            className="group bg-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-2xl"
                            whileHover={{
                                scale: 1.05,
                                y: -2,
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="flex items-center justify-center gap-2">
                                Lihat Event Mendatang
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </motion.button>

                        <motion.button
                            onClick={() => {
                                document
                                    .getElementById("all-events")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                            }}
                            className="group border-2 border-emerald-600 text-emerald-700 px-8 py-4 rounded-2xl font-semibold hover:bg-emerald-600 hover:text-white transition-all duration-300 backdrop-blur-sm"
                            whileHover={{
                                scale: 1.05,
                                y: -2,
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Jelajahi Semua Event
                        </motion.button>
                    </motion.div>

                    {/* Featured Quote */}
                    <motion.div
                        className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-emerald-100 shadow-lg max-w-3xl mx-auto mb-16"
                        variants={itemVariants}
                        whileHover={{
                            y: -5,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            className="flex items-center justify-center mb-4"
                            animate={{
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Sparkles className="w-8 h-8 text-emerald-600" />
                        </motion.div>
                        <blockquote className="text-xl italic text-emerald-800 mb-4">
                            "Learning together, growing together for a
                            sustainable future"
                        </blockquote>
                        <cite className="text-emerald-600 font-medium">
                            — Belajar bersama, tumbuh bersama untuk masa depan
                            berkelanjutan —
                        </cite>
                    </motion.div>
                </div>
            </div>

            {/* Decorative floating elements */}
            <motion.div
                className="absolute top-16 right-12 w-6 h-6 bg-emerald-400 rounded-full opacity-30"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-24 left-16 w-5 h-5 bg-green-400 rounded-full opacity-25"
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            <motion.div
                className="absolute top-1/3 left-8 w-4 h-4 bg-teal-400 rounded-full opacity-40"
                animate={{
                    x: [0, 15, 0],
                    opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />
        </motion.section>
    );
}
