import { Head, Link, router } from "@inertiajs/react";
import { Zone, User } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import { motion } from "framer-motion";
import {
    MapPin,
    TreePine,
    Leaf,
    ArrowRight,
    Search,
    List,
    Map,
    Navigation,
    Compass,
} from "lucide-react";
import { useState } from "react";

interface ZonesIndexProps {
    zones: Zone[];
    user: User | null;
}

export default function ZonesIndex({ zones, user }: ZonesIndexProps) {
    const [searchTerm, setSearchTerm] = useState("");

    // Filter zones based on search term
    const filteredZones = zones.filter(
        (zone) =>
            zone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            zone.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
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
            transition: { duration: 0.6 },
        },
    };

    const listItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 },
        },
        hover: {
            x: 10,
            transition: { duration: 0.3 },
        },
    };

    const handleZoneClick = (zone: Zone) => {
        router.visit(route("zones.detail", zone.slug));
    };

    return (
        <GuestLayout
            user={user}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title="Zona Tanaman - Taman Husada Graha Famili" />

            <motion.div
                className="min-h-screen py-16 bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Hero Section */}
                <motion.section
                    variants={itemVariants}
                    className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700"
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20">
                            <TreePine className="w-32 h-32 text-white" />
                        </div>
                        <div className="absolute top-40 right-32">
                            <Leaf className="w-24 h-24 text-white" />
                        </div>
                        <div className="absolute bottom-20 left-1/3">
                            <MapPin className="w-28 h-28 text-white" />
                        </div>
                    </div>

                    <div className="relative container mx-auto px-4 py-20">
                        <div className="text-center text-white">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="mb-6"
                            >
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <motion.div
                                        animate={{ rotate: [0, 360] }}
                                        transition={{
                                            duration: 8,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                    >
                                        <Compass className="w-12 h-12" />
                                    </motion.div>
                                    <h1 className="text-5xl lg:text-6xl font-bold">
                                        Zona Tanaman
                                    </h1>
                                </div>
                                <p className="text-xl lg:text-2xl text-emerald-100 max-w-3xl mx-auto">
                                    Jelajahi berbagai zona tanaman di Taman
                                    Husada Graha Famili. Setiap zona memiliki
                                    koleksi tanaman yang unik dan menarik.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-wrap items-center justify-center gap-6 text-emerald-100"
                            >
                                <div className="flex items-center gap-2">
                                    <List className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        {zones.length} Zona Tersedia
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <TreePine className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        Beragam Koleksi Tanaman
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Map className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        Mudah Dijelajahi
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Decorative Wave */}
                    <div className="absolute bottom-0 left-0 right-0">
                        <svg
                            viewBox="0 0 1440 120"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-20"
                        >
                            <path
                                d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96V120H1392C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120H0V64Z"
                                fill="white"
                            />
                        </svg>
                    </div>
                </motion.section>

                {/* Main Content */}
                <div className="container mx-auto px-4 py-16">
                    {/* Search Section */}
                    <motion.div
                        variants={itemVariants}
                        className="max-w-2xl mx-auto mb-12"
                    >
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                            <input
                                type="text"
                                placeholder="Cari zona tanaman..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-emerald-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-lg shadow-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Zones List */}
                    <motion.div
                        variants={itemVariants}
                        className="max-w-4xl mx-auto"
                    >
                        {filteredZones.length > 0 ? (
                            <div className="space-y-6">
                                {filteredZones.map((zone, index) => (
                                    <Link
                                        key={zone.id}
                                        href={route("zones.detail", zone.slug)}
                                    >
                                        <motion.div
                                            key={zone.id}
                                            variants={listItemVariants}
                                            whileHover="hover"
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ delay: index * 0.1 }}
                                            className="group cursor-pointer"
                                            onClick={() =>
                                                handleZoneClick(zone)
                                            }
                                        >
                                            <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-100 overflow-hidden hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
                                                <div className="flex items-center p-6">
                                                    {/* Zone Content */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex-1">
                                                                {/* Zone Number Badge */}
                                                                <div className="flex items-center gap-3 mb-2">
                                                                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                                        Zona{" "}
                                                                        {index +
                                                                            1}
                                                                    </span>
                                                                </div>

                                                                {/* Zone Name */}
                                                                <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-emerald-700 transition-colors">
                                                                    {zone.name}
                                                                </h3>

                                                                {/* Zone Description */}
                                                                {zone.description && (
                                                                    <p className="text-gray-600 text-lg leading-relaxed mb-4 line-clamp-2">
                                                                        {
                                                                            zone.description
                                                                        }
                                                                    </p>
                                                                )}

                                                                {/* Zone Stats */}
                                                                <div className="flex items-center gap-6">
                                                                    <div className="flex items-center gap-2 text-emerald-600">
                                                                        <MapPin className="w-5 h-5" />
                                                                        <span className="text-sm font-medium">
                                                                            Lokasi
                                                                            Zona
                                                                        </span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2 text-gray-500">
                                                                        <Leaf className="w-5 h-5" />
                                                                        <span className="text-sm font-medium">
                                                                            {zone
                                                                                .plants
                                                                                ?.length ||
                                                                                0}{" "}
                                                                            Tanaman
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Action Arrow */}
                                                            <div className="flex-shrink-0 ml-4">
                                                                <motion.div
                                                                    className="bg-emerald-100 p-3 rounded-full group-hover:bg-emerald-200 transition-colors"
                                                                    whileHover={{
                                                                        x: 5,
                                                                    }}
                                                                >
                                                                    <ArrowRight className="w-6 h-6 text-emerald-600" />
                                                                </motion.div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Hover Effect Border */}
                                                <div className="h-1 bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                                            </div>
                                        </motion.div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <motion.div
                                variants={itemVariants}
                                className="text-center py-16"
                            >
                                <div className="max-w-md mx-auto">
                                    <motion.div
                                        animate={{
                                            y: [0, -10, 0],
                                            rotate: [0, 5, -5, 0],
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                    >
                                        <Search className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-gray-600 mb-4">
                                        Zona Tidak Ditemukan
                                    </h3>
                                    <p className="text-gray-500 text-lg mb-6">
                                        Tidak ada zona yang sesuai dengan
                                        pencarian "{searchTerm}".
                                    </p>
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors"
                                    >
                                        Tampilkan Semua Zona
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
