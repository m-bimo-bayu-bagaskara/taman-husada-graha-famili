import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@inertiajs/react";
import {
    Calendar,
    Clock,
    ArrowRight,
    Users,
    ChevronLeft,
    ChevronRight,
    Eye,
    TrendingUp,
    Star,
} from "lucide-react";
import { Event } from "@/types";
import { formatDate, formatTime, getDaysUntil } from "@/lib/utils";

interface UpcomingEventsProps {
    events: Event[];
}

export default function UpcomingEvents({ events }: UpcomingEventsProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Responsive items per view
    const [itemsPerView, setItemsPerView] = useState(3);

    useEffect(() => {
        const updateItemsPerView = () => {
            if (window.innerWidth < 640) {
                setItemsPerView(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerView(2);
            } else {
                setItemsPerView(3);
            }
        };

        updateItemsPerView();
        window.addEventListener("resize", updateItemsPerView);
        return () => window.removeEventListener("resize", updateItemsPerView);
    }, []);

    // Auto-play functionality
    useEffect(() => {
        if (isAutoPlaying && events.length > itemsPerView) {
            intervalRef.current = setInterval(() => {
                setCurrentIndex(
                    (prev) =>
                        (prev + 1) %
                        Math.max(1, events.length - itemsPerView + 1)
                );
            }, 5000);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoPlaying, events.length, itemsPerView]);

    const getUrgencyColor = (date: string) => {
        const eventDate = new Date(date);
        const now = new Date();
        const diffTime = eventDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return "bg-gray-500";
        if (diffDays <= 3) return "bg-red-500";
        if (diffDays <= 7) return "bg-orange-500";
        return "bg-emerald-500";
    };

    const maxIndex = Math.max(0, events.length - itemsPerView);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
        setIsAutoPlaying(false);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
        setIsAutoPlaying(false);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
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
            id="upcoming-events"
            className="py-20 bg-gradient-to-b from-white via-emerald-50/30 to-green-50/20 relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute top-10 right-10 w-32 h-32 bg-emerald-200/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-20 left-10 w-24 h-24 bg-green-200/25 rounded-full blur-2xl"
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.25, 0.5, 0.25],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />

                {/* Floating icons */}
                <motion.div
                    className="absolute top-20 left-16"
                    animate={{
                        y: [0, -15, 0],
                        rotate: [0, 10, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Calendar className="w-12 h-12 text-emerald-300/30" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 right-20"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Clock className="w-10 h-10 text-green-300/40" />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Enhanced Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-green-100/80 backdrop-blur-sm text-emerald-800 font-semibold px-6 py-3 rounded-full mb-6 shadow-lg border border-emerald-200/50"
                        whileHover={{ scale: 1.05, y: -2 }}
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 180, 360],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <TrendingUp className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span>Event Mendatang</span>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                            }}
                        >
                            <Star className="w-4 h-4 text-emerald-600" />
                        </motion.div>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h2
                        className="text-5xl md:text-6xl font-serif font-bold text-emerald-900 mb-4"
                        variants={itemVariants}
                    >
                        Event{" "}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                                Mendatang
                            </span>
                            <motion.div
                                className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/60 to-green-400/60 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        variants={itemVariants}
                    >
                        Jangan lewatkan kesempatan untuk mengikuti event-event
                        menarik yang akan datang untuk pengalaman belajar yang
                        tak terlupakan
                    </motion.p>
                </motion.div>

                {events.length > 0 ? (
                    <motion.div className="relative" variants={itemVariants}>
                        {/* Navigation Controls */}
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-4">
                                <motion.button
                                    onClick={goToPrevious}
                                    disabled={events.length <= itemsPerView}
                                    className="group w-14 h-14 bg-white/90 backdrop-blur-sm border-2 border-emerald-200/50 rounded-full flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onMouseEnter={() => setIsAutoPlaying(false)}
                                >
                                    <ChevronLeft className="w-6 h-6 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
                                </motion.button>

                                <motion.button
                                    onClick={goToNext}
                                    disabled={events.length <= itemsPerView}
                                    className="group w-14 h-14 bg-white/90 backdrop-blur-sm border-2 border-emerald-200/50 rounded-full flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onMouseEnter={() => setIsAutoPlaying(false)}
                                >
                                    <ChevronRight className="w-6 h-6 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
                                </motion.button>
                            </div>

                            {/* Auto-play Toggle */}
                            <motion.button
                                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                    isAutoPlaying
                                        ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                                        : "bg-gray-100 text-gray-600 border border-gray-200"
                                }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <motion.div
                                    className={`w-2 h-2 rounded-full ${
                                        isAutoPlaying
                                            ? "bg-emerald-500"
                                            : "bg-gray-400"
                                    }`}
                                    animate={
                                        isAutoPlaying
                                            ? { scale: [1, 1.2, 1] }
                                            : {}
                                    }
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                    }}
                                />
                                {isAutoPlaying ? "Auto Play" : "Manual"}
                            </motion.button>
                        </div>

                        {/* Enhanced Carousel */}
                        <div className="overflow-hidden rounded-3xl">
                            <motion.div
                                className="flex transition-transform duration-700 ease-out"
                                style={{
                                    transform: `translateX(-${
                                        currentIndex * (100 / itemsPerView)
                                    }%)`,
                                }}
                                onMouseEnter={() => setIsAutoPlaying(false)}
                                onMouseLeave={() => setIsAutoPlaying(true)}
                            >
                                {events.map((event, index) => (
                                    <motion.div
                                        key={event.id}
                                        className="flex-shrink-0 px-4"
                                        style={{
                                            width: `${100 / itemsPerView}%`,
                                        }}
                                        onMouseEnter={() =>
                                            setHoveredCard(event.id)
                                        }
                                        onMouseLeave={() =>
                                            setHoveredCard(null)
                                        }
                                    >
                                        <Link href={`/events/${event.slug}`}>
                                            <motion.div
                                                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-100/50"
                                                whileHover={{
                                                    y: -12,
                                                    scale: 1.02,
                                                }}
                                                transition={{ duration: 0.4 }}
                                            >
                                                {/* Image Container */}
                                                <div className="relative aspect-[16/10] overflow-hidden">
                                                    {/* Countdown Badge */}
                                                    <div className="absolute top-4 left-4 z-20">
                                                        <motion.span
                                                            className={`${getUrgencyColor(
                                                                event.date
                                                            )} text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg`}
                                                            whileHover={{
                                                                scale: 1.05,
                                                            }}
                                                            animate={{
                                                                boxShadow: [
                                                                    "0 0 0 0px rgba(16, 185, 129, 0.4)",
                                                                    "0 0 0 10px rgba(16, 185, 129, 0)",
                                                                ],
                                                            }}
                                                            transition={{
                                                                duration: 2,
                                                                repeat: Infinity,
                                                            }}
                                                        >
                                                            {getDaysUntil(
                                                                event.date
                                                            )}
                                                        </motion.span>
                                                    </div>

                                                    {/* Trending Badge */}
                                                    <motion.div
                                                        className="absolute top-4 right-4 z-20"
                                                        animate={{
                                                            rotate: [
                                                                0, 5, -5, 0,
                                                            ],
                                                        }}
                                                        transition={{
                                                            duration: 3,
                                                            repeat: Infinity,
                                                        }}
                                                    >
                                                        <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                                            <TrendingUp className="w-3 h-3" />
                                                            Hot
                                                        </div>
                                                    </motion.div>

                                                    {/* Image */}
                                                    <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-green-100 relative">
                                                        {event.thumbnail ? (
                                                            <img
                                                                src={`/storage/images/events/${event.thumbnail}`}
                                                                alt={
                                                                    event.title
                                                                }
                                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center">
                                                                <Calendar className="w-16 h-16 text-emerald-400" />
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Gradient Overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                                    {/* Hover Content Overlay */}
                                                    <motion.div
                                                        className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                        initial={{ y: 20 }}
                                                        whileHover={{ y: 0 }}
                                                    >
                                                        <div className="text-white">
                                                            <div className="flex items-center gap-2 text-sm mb-2">
                                                                <Eye className="w-4 h-4" />
                                                                <span>
                                                                    Lihat Detail
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                </div>

                                                {/* Content */}
                                                <div className="p-6">
                                                    {/* Categories */}
                                                    {event.event_categories &&
                                                        event.event_categories
                                                            .length > 0 && (
                                                            <div className="flex flex-wrap gap-2 mb-3">
                                                                {event.event_categories
                                                                    .slice(0, 2)
                                                                    .map(
                                                                        (
                                                                            eventCat,
                                                                            catIndex
                                                                        ) => (
                                                                            <motion.span
                                                                                key={
                                                                                    catIndex
                                                                                }
                                                                                className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium border border-emerald-200/50"
                                                                                whileHover={{
                                                                                    scale: 1.05,
                                                                                }}
                                                                            >
                                                                                {
                                                                                    eventCat
                                                                                        .category
                                                                                        .name
                                                                                }
                                                                            </motion.span>
                                                                        )
                                                                    )}
                                                                {event
                                                                    .event_categories
                                                                    .length >
                                                                    2 && (
                                                                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                                                                        +
                                                                        {event
                                                                            .event_categories
                                                                            .length -
                                                                            2}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}

                                                    {/* Title */}
                                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors duration-300">
                                                        {event.title}
                                                    </h3>

                                                    {/* Date & Time */}
                                                    <div className="space-y-2 mb-4">
                                                        <div className="flex items-center gap-2 text-gray-600">
                                                            <Calendar className="w-4 h-4 text-emerald-500" />
                                                            <span className="text-sm font-medium">
                                                                {formatDate(
                                                                    event.date
                                                                )}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-gray-600">
                                                            <Clock className="w-4 h-4 text-emerald-500" />
                                                            <span className="text-sm font-medium">
                                                                {formatTime(
                                                                    event.time
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Excerpt */}
                                                    {event.excerpt && (
                                                        <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                                                            {event.excerpt}
                                                        </p>
                                                    )}

                                                    {/* Action Footer */}
                                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                        <motion.div
                                                            className="flex items-center gap-2 text-emerald-600 font-medium text-sm"
                                                            whileHover={{
                                                                x: 5,
                                                            }}
                                                        >
                                                            <span>
                                                                Lihat Detail
                                                            </span>
                                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                        </motion.div>

                                                        {/* Comments count */}
                                                        {event.comments &&
                                                            event.comments
                                                                .length > 0 && (
                                                                <div className="flex items-center gap-1 text-gray-500 text-sm">
                                                                    <Users className="w-4 h-4" />
                                                                    <span>
                                                                        {
                                                                            event
                                                                                .comments
                                                                                .length
                                                                        }
                                                                    </span>
                                                                </div>
                                                            )}
                                                    </div>
                                                </div>

                                                {/* Hover Effect Overlay */}
                                                <AnimatePresence>
                                                    {hoveredCard ===
                                                        event.id && (
                                                        <motion.div
                                                            className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 pointer-events-none"
                                                            initial={{
                                                                opacity: 0,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                            }}
                                                            exit={{
                                                                opacity: 0,
                                                            }}
                                                            transition={{
                                                                duration: 0.3,
                                                            }}
                                                        />
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Enhanced Dots Indicator */}
                        {events.length > itemsPerView && (
                            <div className="flex justify-center mt-8 gap-2">
                                {Array.from({ length: maxIndex + 1 }).map(
                                    (_, index) => (
                                        <motion.button
                                            key={index}
                                            onClick={() => goToSlide(index)}
                                            className={`h-2 rounded-full transition-all duration-300 ${
                                                index === currentIndex
                                                    ? "bg-emerald-500 w-8"
                                                    : "bg-emerald-200 hover:bg-emerald-300 w-2"
                                            }`}
                                            whileHover={{ scale: 1.2 }}
                                            whileTap={{ scale: 0.9 }}
                                        />
                                    )
                                )}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center py-20"
                    >
                        <div className="max-w-md mx-auto">
                            <Calendar className="w-24 h-24 text-emerald-300 mx-auto mb-6" />
                            <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                                Belum Ada Event Mendatang
                            </h3>
                            <p className="text-gray-500">
                                Pantau terus halaman ini untuk update event
                                terbaru!
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.section>
    );
}
