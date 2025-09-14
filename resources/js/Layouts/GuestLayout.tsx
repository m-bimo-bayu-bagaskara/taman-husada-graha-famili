import { PropsWithChildren } from "react";
import { motion } from "framer-motion";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { User, Zone } from "@/types";

interface GuestLayoutProps extends PropsWithChildren {
    user?: User | null;
    zones?: Zone[] | null;
    title?: string;
    showNavbar?: boolean;
    showFooter?: boolean;
    fullWidth?: boolean;
    showCard?: boolean;
    showHeader?: boolean;
    className?: string;
}

export default function GuestLayout({
    children,
    user = null,
    zones = null,
    title = "Taman Husada Graha Famili",
    showNavbar = true,
    showFooter = true,
    fullWidth = false,
    showCard = true,
    showHeader = true,
    className = "",
}: GuestLayoutProps) {
    if (fullWidth) {
        return (
            <div className={`min-h-screen bg-white ${className}`}>
                {/* Navbar */}
                {showNavbar && <Navbar user={user} zones={zones} />}

                {/* Main Content - Full Width */}
                <motion.main
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    {children}
                </motion.main>

                {/* Footer */}
                {showFooter && <Footer />}
            </div>
        );
    }

    // Layout default untuk auth pages, dll
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-green-200 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute -top-4 -left-4 w-72 h-72 bg-green-200 rounded-full opacity-20 blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute -bottom-8 -right-8 w-96 h-96 bg-green-300 rounded-full opacity-15 blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.15, 0.25, 0.15],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/4 w-64 h-64 bg-green-100 rounded-full opacity-25 blur-2xl"
                    animate={{
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                />
            </div>

            {/* Floating Particles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-green-400 rounded-full opacity-30"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, Math.random() * 20 - 10, 0],
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            {/* Navbar */}
            {showNavbar && <Navbar user={user} zones={zones} />}

            {/* Main Content */}
            <motion.div
                className="flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
                style={{ paddingTop: showNavbar ? "100px" : "0" }}
                initial="hidden"
                animate="visible"
            >
                <div className="w-full max-w-md">
                    {/* Header Section */}
                    {showHeader && (
                        <motion.div
                            className="text-center mb-8"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <motion.h1
                                className="text-3xl font-serif font-bold bg-gradient-to-r from-green-800 to-green-600 bg-clip-text text-transparent mb-2"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.2 }}
                            >
                                {title}
                            </motion.h1>
                            <motion.p
                                className="text-green-700 text-lg"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                            >
                                Taman Tanaman Obat Pertama di Surabaya
                            </motion.p>
                        </motion.div>
                    )}

                    {/* Card Container */}
                    {showCard ? (
                        <motion.div
                            className="relative"
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Card Background with Glass Effect */}
                            <div className="absolute inset-0 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20" />

                            {/* Card Glow Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-green-600/20 rounded-2xl blur-xl"
                                animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                    scale: [0.95, 1.05, 0.95],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />

                            {/* Main Card Content */}
                            <motion.div
                                className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-green-100/50 p-8 sm:p-10"
                                whileHover={{
                                    y: -5,
                                    boxShadow:
                                        "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Decorative Corner Elements */}
                                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-green-300 rounded-tl-lg" />
                                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-green-300 rounded-tr-lg" />
                                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-green-300 rounded-bl-lg" />
                                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-green-300 rounded-br-lg" />

                                {/* Content */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4, duration: 0.5 }}
                                >
                                    {children}
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        >
                            {children}
                        </motion.div>
                    )}

                    {/* Additional Info */}
                    {showHeader && (
                        <motion.div
                            className="text-center mt-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                        >
                            <p className="text-green-600 text-sm">
                                Kolaborasi Universitas Airlangga & Intiland
                                Development
                            </p>
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* Footer */}
            {showFooter && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                >
                    <Footer />
                </motion.div>
            )}

            {/* Additional Decorative Elements */}
            <motion.div
                className="absolute top-20 right-10 w-4 h-4 bg-green-500 rounded-full opacity-40"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute bottom-20 left-10 w-3 h-3 bg-green-400 rounded-full opacity-50"
                animate={{
                    y: [0, -15, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />
        </div>
    );
}
