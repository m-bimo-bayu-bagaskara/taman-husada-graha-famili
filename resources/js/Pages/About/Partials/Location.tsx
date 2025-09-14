"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    MapPin,
    Clock,
    Phone,
    Mail,
    Navigation,
    Calendar,
    User,
    Building,
    TreePine,
    Car,
} from "lucide-react";

const Location: React.FC = () => {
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

    const locationInfo = [
        {
            icon: MapPin,
            title: "Alamat Lengkap",
            content: "Jalan Simpang Graha Famili III, Wiyung, Surabaya",
            color: "green",
        },
        {
            icon: Building,
            title: "Komplek",
            content: "Perumahan Graha Famili, Surabaya",
            color: "emerald",
        },
        {
            icon: User,
            title: "Kontak Person",
            content: "Dwi Wahyuni",
            color: "teal",
        },
        {
            icon: Phone,
            title: "Nomor Telepon",
            content: "+62 xxx-xxxx-xxxx",
            color: "green",
        },
    ];

    const operationalHours = [
        {
            icon: Calendar,
            day: "Senin - Jumat",
            time: "08.00 - 17.00",
            status: "Buka",
            color: "green",
        },
        {
            icon: Calendar,
            day: "Sabtu - Minggu",
            time: "Tutup",
            status: "Tutup",
            color: "red",
        },
    ];

    return (
        <motion.section
            className="relative bg-gradient-to-b from-white via-green-50/20 to-emerald-50/30 py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-32 right-16"
                    animate={{
                        rotate: [0, 360],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <Navigation className="w-32 h-32 text-green-300/15" />
                </motion.div>

                <motion.div
                    className="absolute bottom-20 left-20"
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <TreePine className="w-24 h-24 text-emerald-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-1/3 left-1/3 w-80 h-80 bg-green-200/8 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 40, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-6"
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8 }}
                        >
                            <MapPin className="w-5 h-5 text-green-600" />
                        </motion.div>
                        <span className="text-green-600 font-medium text-lg">
                            Lokasi & Informasi
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-green-900 leading-tight mb-6">
                        Kunjungi{" "}
                        <span className="text-emerald-700">Taman Husada</span>
                    </h2>
                    <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                        Temukan lokasi kami dan informasi lengkap untuk
                        merencanakan kunjungan Anda ke Taman Husada Graha Famili
                    </p>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
                    {/* Location Information */}
                    <motion.div className="space-y-8" variants={itemVariants}>
                        {/* Address Card */}
                        <motion.div
                            className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden"
                            whileHover={{
                                scale: 1.02,
                                boxShadow:
                                    "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <motion.div
                                    className="absolute top-4 right-4"
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        duration: 20,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                >
                                    <MapPin className="w-24 h-24" />
                                </motion.div>
                            </div>

                            <div className="relative z-10">
                                <motion.div
                                    className="flex items-center mb-6"
                                    animate={{
                                        scale: [1, 1.05, 1],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold">
                                        Lokasi Taman Husada
                                    </h3>
                                </motion.div>

                                <div className="space-y-3">
                                    <p className="text-xl font-semibold">
                                        Graha Famili, Surabaya
                                    </p>
                                    <p className="text-green-100">
                                        Jalan Simpang Graha Famili III, Wiyung
                                        <br />
                                        Surabaya, Jawa Timur
                                    </p>
                                </div>

                                <motion.button
                                    className="mt-6 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-6 py-3 text-white font-medium hover:bg-white/30 transition-all duration-300 flex items-center space-x-2"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Navigation className="w-5 h-5" />
                                    <span>Buka di Maps</span>
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Contact Information */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {locationInfo.map((info, index) => (
                                <motion.div
                                    key={index}
                                    className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300"
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -5,
                                        scale: 1.02,
                                    }}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <motion.div
                                        className={`w-12 h-12 bg-gradient-to-br from-${info.color}-400 to-${info.color}-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.8 }}
                                    >
                                        <info.icon className="w-6 h-6 text-white" />
                                    </motion.div>
                                    <h4
                                        className={`font-semibold text-${info.color}-800 mb-2`}
                                    >
                                        {info.title}
                                    </h4>
                                    <p className="text-gray-700 text-sm">
                                        {info.content}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Map & Operational Hours */}
                    <motion.div className="space-y-8" variants={itemVariants}>
                        {/* Map Placeholder */}
                        <motion.div
                            className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl h-80 flex items-center justify-center relative overflow-hidden"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Map Pattern */}
                            <div className="absolute inset-0 opacity-20">
                                <div className="grid grid-cols-8 grid-rows-8 h-full">
                                    {Array.from({ length: 64 }).map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="border border-gray-300"
                                            animate={{
                                                opacity: [0.3, 0.6, 0.3],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.05,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="relative z-10 text-center">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 360],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-700 mb-2">
                                    Peta Interaktif
                                </h3>
                                <p className="text-gray-600">
                                    Klik untuk membuka peta lengkap
                                </p>
                            </div>

                            {/* Interactive overlay */}
                            <motion.div
                                className="absolute inset-0 bg-green-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                                whileHover={{
                                    background:
                                        "linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))",
                                }}
                            />
                        </motion.div>

                        {/* Operational Hours */}
                        <motion.div
                            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-green-100 shadow-lg"
                            variants={itemVariants}
                            whileHover={{ y: -3 }}
                        >
                            <div className="flex items-center mb-6">
                                <motion.div
                                    className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4"
                                    animate={{
                                        rotate: [0, 360],
                                    }}
                                    transition={{
                                        duration: 10,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                >
                                    <Clock className="w-6 h-6 text-white" />
                                </motion.div>
                                <h3 className="text-xl font-bold text-green-900">
                                    Jam Operasional
                                </h3>
                            </div>

                            <div className="space-y-4">
                                {operationalHours.map((schedule, index) => (
                                    <motion.div
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors duration-300"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2 }}
                                        whileHover={{ x: 5 }}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <schedule.icon
                                                className={`w-5 h-5 text-${schedule.color}-600`}
                                            />
                                            <span className="font-medium text-gray-800">
                                                {schedule.day}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-semibold text-gray-900">
                                                {schedule.time}
                                            </span>
                                            <div
                                                className={`text-xs text-${schedule.color}-600 font-medium`}
                                            >
                                                {schedule.status}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Additional Info */}
                            <motion.div
                                className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                            >
                                <div className="flex items-start space-x-3">
                                    <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                                    <div>
                                        <h4 className="font-medium text-blue-800 mb-1">
                                            Info Layanan & Kunjungan
                                        </h4>
                                        <p className="text-sm text-blue-700">
                                            Untuk kunjungan kelompok atau jadwal
                                            khusus, mohon hubungi kontak person
                                            terlebih dahulu.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Transportation & Access Info */}
                <motion.div
                    className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl p-8 border border-emerald-100"
                    variants={itemVariants}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="text-center mb-8">
                        <motion.div
                            className="flex items-center justify-center mb-4"
                            animate={{
                                y: [0, -5, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
                                <Car className="w-7 h-7 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-2xl font-bold text-green-900 mb-2">
                            Akses & Transportasi
                        </h3>
                        <p className="text-gray-700 max-w-2xl mx-auto">
                            Taman Husada Graha Famili mudah diakses dengan
                            berbagai jenis transportasi. Tersedia area parkir
                            yang memadai untuk kendaraan pribadi.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Car,
                                title: "Kendaraan Pribadi",
                                description:
                                    "Area parkir tersedia, akses mudah dari jalan utama",
                                color: "green",
                            },
                            {
                                icon: Navigation,
                                title: "Transportasi Umum",
                                description:
                                    "Dapat dijangkau dengan angkutan umum menuju Wiyung",
                                color: "emerald",
                            },
                            {
                                icon: MapPin,
                                title: "Lokasi Strategis",
                                description:
                                    "Berada di area perumahan yang mudah ditemukan",
                                color: "teal",
                            },
                        ].map((transport, index) => (
                            <motion.div
                                key={index}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                whileHover={{ y: -5 }}
                            >
                                <motion.div
                                    className={`w-16 h-16 bg-gradient-to-br from-${transport.color}-400 to-${transport.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                                    whileHover={{
                                        scale: 1.1,
                                        rotate: 5,
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <transport.icon className="w-8 h-8 text-white" />
                                </motion.div>
                                <h4
                                    className={`font-bold text-${transport.color}-800 mb-2`}
                                >
                                    {transport.title}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    {transport.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-24 left-8 w-6 h-6 bg-green-400 rounded-full opacity-30"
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
                className="absolute bottom-32 right-12 w-5 h-5 bg-emerald-400 rounded-full opacity-25"
                animate={{
                    y: [0, -25, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
        </motion.section>
    );
};

export default Location;
