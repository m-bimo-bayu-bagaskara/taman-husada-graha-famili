"use client";

import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Leaf } from "lucide-react";

const Footer: React.FC = () => {
    const quickLinks = [
        { href: "/", label: "Beranda" },
        { href: "/about", label: "Tentang Kami" },
        { href: "/plants", label: "Tanaman" },
        { href: "/events", label: "Kegiatan" },
    ];

    const services = [
        { href: "/#", label: "Desain Taman" },
        { href: "/#", label: "Perawatan Tanaman" },
        { href: "/#", label: "Konsultasi Taman" },
        { href: "/#", label: "Penjualan Tanaman" },
    ];

    const socialLinks = [
        {
            href: "#",
            icon: Facebook,
            label: "Facebook",
            hoverColor: "hover:text-blue-600",
        },
        {
            href: "#",
            icon: Instagram,
            label: "Instagram",
            hoverColor: "hover:text-pink-600",
        },
        {
            href: "#",
            icon: Twitter,
            label: "Twitter",
            hoverColor: "hover:text-sky-600",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 },
        },
    };

    return (
        <motion.footer
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariants}
            className="bg-gradient-to-b from-green-100 via-green-200 to-green-300 pt-16 pb-8 relative font-serif"
        >
            <div className="container mx-auto px-4">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* About EcoGarden */}
                    <motion.div variants={itemVariants}>
                        <motion.h3
                            className="text-2xl font-serif font-bold text-green-800 mb-4"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                        >
                            EcoGarden
                        </motion.h3>
                        <p className="text-green-700 mb-4">
                            Platform untuk rekomendasi taman Anda yang
                            menyegarkan dan ramah lingkungan.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    className={`text-green-700 ${social.hoverColor} transition-all duration-300`}
                                    whileHover={{
                                        scale: 1.2,
                                        rotate: 5,
                                        y: -2,
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        delay: index * 0.1 + 0.5,
                                        duration: 0.3,
                                    }}
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-6 h-6" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">
                            Tautan Cepat
                        </h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <motion.li
                                    key={link.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        delay: index * 0.1 + 0.3,
                                        duration: 0.3,
                                    }}
                                >
                                    <motion.a
                                        href={link.href}
                                        className="text-green-700 hover:text-green-900 transition-all duration-300 inline-block"
                                        whileHover={{
                                            x: 5,
                                            scale: 1.05,
                                            color: "rgb(20 83 45)", // green-900
                                        }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {link.label}
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Services */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">
                            Layanan Kami
                        </h3>
                        <ul className="space-y-2">
                            {services.map((service, index) => (
                                <motion.li
                                    key={service.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                        delay: index * 0.1 + 0.4,
                                        duration: 0.3,
                                    }}
                                >
                                    <motion.a
                                        href={service.href}
                                        className="text-green-700 hover:text-green-900 transition-all duration-300 inline-block"
                                        whileHover={{
                                            x: 5,
                                            scale: 1.05,
                                            color: "rgb(20 83 45)", // green-900
                                        }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {service.label}
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">
                            Hubungi Kami
                        </h3>
                        <div className="space-y-3 text-green-700">
                            <motion.p
                                whileHover={{ scale: 1.02, x: 5 }}
                                transition={{ duration: 0.2 }}
                                className="hover:text-green-900 transition-colors duration-300"
                            >
                                📧 info@ecogarden.com
                            </motion.p>
                            <motion.p
                                whileHover={{ scale: 1.02, x: 5 }}
                                transition={{ duration: 0.2 }}
                                className="hover:text-green-900 transition-colors duration-300"
                            >
                                📞 +62 123 456 789
                            </motion.p>
                            <motion.p
                                whileHover={{ scale: 1.02, x: 5 }}
                                transition={{ duration: 0.2 }}
                                className="hover:text-green-900 transition-colors duration-300"
                            >
                                📍 Jakarta, Indonesia
                            </motion.p>
                        </div>
                    </motion.div>
                </div>

                {/* Divider */}
                <motion.div
                    className="border-t border-green-300 my-8"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                />

                {/* Bottom Footer */}
                <motion.div
                    className="flex flex-col md:flex-row justify-between items-center"
                    variants={itemVariants}
                >
                    <motion.p
                        className="text-green-700 text-sm mb-4 md:mb-0"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        &copy; 2025 EcoGarden. Hak Cipta Dilindungi.
                    </motion.p>
                    <div className="flex space-x-4">
                        <motion.a
                            href="/welcome"
                            className="text-green-700 hover:text-green-900 text-sm transition-colors duration-300"
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Kebijakan Privasi
                        </motion.a>
                        <motion.a
                            href="/welcome"
                            className="text-green-700 hover:text-green-900 text-sm transition-colors duration-300"
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Syarat dan Ketentuan
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute left-0 bottom-0 w-32 h-32 opacity-20"
                initial={{ opacity: 0, rotate: 0, scale: 0.5 }}
                whileInView={{ opacity: 0.2, rotate: 360, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.8 }}
            >
                <Leaf className="w-full h-full text-green-800" />
            </motion.div>

            <motion.div
                className="absolute right-4 top-4 w-24 h-24 opacity-10"
                initial={{ opacity: 0, rotate: 0, scale: 0.3 }}
                whileInView={{ opacity: 0.1, rotate: -180, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 1 }}
            >
                <Leaf className="w-full h-full text-green-600" />
            </motion.div>

            {/* Floating Animation Background Elements */}
            <motion.div
                className="absolute top-8 left-1/4 w-4 h-4 bg-green-400 rounded-full opacity-20"
                animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute top-16 right-1/3 w-3 h-3 bg-green-500 rounded-full opacity-30"
                animate={{
                    y: [0, -15, 0],
                    scale: [1, 0.8, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />
        </motion.footer>
    );
};

export default Footer;
