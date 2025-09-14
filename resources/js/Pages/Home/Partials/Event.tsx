"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Calendar,
    Clock,
    User,
    ArrowRight,
    Flower2,
    TreePine,
    CalendarDays,
    Users,
    ExternalLink,
} from "lucide-react";
import Button from "@/Components/Button/Button";
import { Event as EventType } from "@/types";
import { formatTime } from "@/lib/utils";

interface EventProps {
    events: EventType[];
}

const Event: React.FC<EventProps> = ({ events }) => {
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

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <motion.section
            className="relative bg-gradient-to-b from-green-100/50 via-emerald-50/30 to-white py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated nature elements */}
                <motion.div
                    className="absolute top-32 right-20"
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 8, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Calendar className="w-24 h-24 text-green-300/20" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-16"
                    animate={{
                        x: [0, 15, 0],
                        y: [0, -20, 0],
                        rotate: [0, -10, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <Flower2 className="w-18 h-18 text-emerald-400/25" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 left-1/4"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <TreePine className="w-16 h-16 text-lime-400/30" />
                </motion.div>

                {/* Animated blob backgrounds */}
                <motion.div
                    className="absolute top-20 right-1/3 w-96 h-96 bg-green-200/10 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -40, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-20 left-1/3 w-80 h-80 bg-emerald-200/15 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, 50, 0],
                        y: [0, -40, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    {/* Section Badge */}
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-6"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <CalendarDays className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span className="text-emerald-600 font-medium text-lg">
                            Acara & Kegiatan
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h2
                        className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-green-900 leading-tight mb-6"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Bergabunglah dalam <br className="hidden sm:block" />
                        <span className="relative inline-block text-emerald-700">
                            Kegiatan Taman
                            <motion.div
                                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto"
                        variants={itemVariants}
                    >
                        Ikuti berbagai workshop, seminar, dan kegiatan edukatif
                        tentang tanaman obat tradisional. Pelajari kearifan
                        lokal langsung dari para ahli dan praktisi.
                    </motion.p>
                </motion.div>

                {/* Events Grid */}
                {events.length > 0 ? (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                        variants={containerVariants}
                    >
                        {events.map((event, index) => (
                            <motion.div
                                key={event.id}
                                className="group relative"
                                variants={cardVariants}
                                whileHover={{
                                    y: -8,
                                    transition: { duration: 0.3 },
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.2,
                                    duration: 0.6,
                                }}
                            >
                                {/* Card Background with Glass Effect */}
                                <div className="absolute inset-0 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 group-hover:shadow-2xl transition-all duration-300" />

                                {/* Card Glow Effect */}
                                <motion.div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Card Content */}
                                <div className="relative p-6 h-full flex flex-col">
                                    {/* Event Image */}
                                    <div className="relative mb-4 overflow-hidden rounded-xl">
                                        <motion.img
                                            src={
                                                `/storage/images/events/${event.thumbnail}` ||
                                                "/assets/images/default-event.jpg"
                                            }
                                            alt={event.title}
                                            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                        />

                                        {/* Image Overlay */}
                                        <motion.div className="absolute inset-0 bg-gradient-to-t from-green-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        {/* Date Badge */}
                                        <motion.div
                                            className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 text-center"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{
                                                opacity: 1,
                                                scale: 1,
                                            }}
                                            transition={{
                                                delay: 0.3 + index * 0.1,
                                            }}
                                        >
                                            <div className="text-xs text-emerald-600 font-medium">
                                                {new Date(event.date)
                                                    .toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            month: "short",
                                                        }
                                                    )
                                                    .toUpperCase()}
                                            </div>
                                            <div className="text-lg font-bold text-green-800">
                                                {new Date(event.date).getDate()}
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Event Content */}
                                    <div className="flex-1 flex flex-col">
                                        {/* Event Title */}
                                        <h3 className="text-xl font-bold text-green-900 mb-3 line-clamp-2 group-hover:text-emerald-700 transition-colors duration-300">
                                            {event.title}
                                        </h3>

                                        {/* Event Description */}
                                        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                                            {event.excerpt ||
                                                "Tidak ada deskripsi"}
                                        </p>

                                        {/* Event Details */}
                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center text-sm text-emerald-600">
                                                <Clock className="w-4 h-4 mr-2" />
                                                <span>
                                                    {formatTime(event.time)}
                                                </span>
                                            </div>

                                            <div className="flex items-center text-sm text-emerald-600">
                                                <User className="w-4 h-4 mr-2" />
                                                <span>
                                                    oleh {event.user.name}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Action Button - Using Custom Button Component */}
                                        <Button
                                            variant="primary"
                                            size="md"
                                            fullWidth
                                            gradient={true}
                                            rightIcon={<ArrowRight />}
                                            animateOnHover={true}
                                            ripple={true}
                                            shape="rounded"
                                            href={route(
                                                "events.detail",
                                                event.slug
                                            )}
                                            className="group-hover:from-emerald-600 group-hover:to-green-700"
                                            tooltip="Lihat detail acara"
                                        >
                                            Lihat Detail
                                        </Button>
                                    </div>
                                </div>

                                {/* Decorative Corner Elements */}
                                <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-emerald-300/50 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-emerald-300/50 rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    /* No Events State */
                    <motion.div
                        className="text-center py-16"
                        variants={itemVariants}
                    >
                        <motion.div
                            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                        >
                            <CalendarDays className="w-12 h-12 text-green-600" />
                        </motion.div>
                        <h3 className="text-2xl font-semibold text-green-800 mb-4">
                            Belum Ada Acara Terjadwal
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Saat ini belum ada acara yang dijadwalkan. Pantau
                            terus halaman ini untuk update acara terbaru.
                        </p>
                    </motion.div>
                )}

                {/* CTA Section */}
                <motion.div className="text-center" variants={itemVariants}>
                    {events.length > 0 && (
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                            variants={itemVariants}
                        >
                            {/* Primary CTA Button */}
                            <Button
                                variant="primary"
                                size="lg"
                                gradient={true}
                                rightIcon={<ExternalLink />}
                                animateOnHover={true}
                                ripple={true}
                                shape="pill"
                                href={route("events")}
                                shadow={true}
                                className="px-8 py-4 font-semibold"
                                tooltip="Lihat semua acara yang tersedia"
                            >
                                Lihat Semua Acara
                            </Button>
                        </motion.div>
                    )}
                </motion.div>
            </div>

            {/* Additional Decorative Elements */}
            <motion.div
                className="absolute top-16 left-20 w-5 h-5 bg-emerald-400 rounded-full opacity-30"
                animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-24 right-16 w-6 h-6 bg-green-400 rounded-full opacity-25"
                animate={{
                    y: [0, -25, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                }}
            />

            <motion.div
                className="absolute top-2/3 right-1/4 w-4 h-4 bg-lime-400 rounded-full opacity-40"
                animate={{
                    x: [0, 15, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
        </motion.section>
    );
};

export default Event;
