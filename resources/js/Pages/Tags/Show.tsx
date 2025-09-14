import { Head, Link, router } from "@inertiajs/react";
import { Tag, Plant, User, Zone } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Tag as TagIcon,
    TreePine,
    Search,
    Hash,
    MapPin,
    Leaf,
    Eye,
    Calendar,
    Grid3X3,
    List,
    BookOpen,
} from "lucide-react";
import { useState } from "react";

interface TagShowProps {
    tag: Tag;
    plants: Plant[];
    user: User | null;
    zones: Zone[];
}

export default function TagShow({ tag, plants, user, zones }: TagShowProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    // Filter plants based on search term
    const filteredPlants = plants.filter(
        (plant) =>
            plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            plant.scientific_name
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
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

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4 },
        },
        hover: {
            scale: 1.05,
            y: -5,
            transition: { duration: 0.2 },
        },
    };

    const handlePlantClick = (plant: Plant) => {
        router.visit(route("plants.detail", plant.qr_uuid));
    };

    return (
        <GuestLayout
            user={user}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title={`Tag: ${tag.name} - Taman Husada Graha Famili`} />

            <motion.div
                className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Header Section */}
                <motion.section
                    variants={itemVariants}
                    className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700"
                >
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 left-20">
                            <TagIcon className="w-32 h-32 text-white" />
                        </div>
                        <div className="absolute bottom-20 right-32">
                            <Hash className="w-28 h-28 text-white" />
                        </div>
                    </div>

                    <div className="relative container mx-auto px-4 py-16">
                        {/* Back Button */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-8"
                        >
                            <Link
                                href={route("tags")}
                                className="inline-flex items-center gap-2 text-white hover:text-emerald-200 transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span className="font-medium">
                                    Kembali ke Daftar Tag
                                </span>
                            </Link>
                        </motion.div>

                        <div className="text-center text-white">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <motion.div
                                        animate={{
                                            rotate: [0, 360],
                                            scale: [1, 1.1, 1],
                                        }}
                                        transition={{
                                            duration: 8,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                    >
                                        <TagIcon className="w-12 h-12" />
                                    </motion.div>
                                    <h1 className="text-4xl lg:text-5xl font-bold">
                                        {tag.name}
                                    </h1>
                                </div>

                                {tag.description && (
                                    <p className="text-xl lg:text-2xl text-emerald-100 max-w-3xl mx-auto mb-6">
                                        {tag.description}
                                    </p>
                                )}

                                <div className="flex flex-wrap items-center justify-center gap-6 text-emerald-100">
                                    <div className="flex items-center gap-2">
                                        <TreePine className="w-5 h-5" />
                                        <span className="text-lg font-medium">
                                            {plants.length} Tanaman
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-5 h-5" />
                                        <span className="text-lg font-medium">
                                            Dibuat{" "}
                                            {new Date(
                                                tag.created_at
                                            ).toLocaleDateString("id-ID")}
                                        </span>
                                    </div>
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
                    {/* Controls Section */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-12"
                    >
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Cari tanaman..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
                            />
                        </div>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-2 bg-white rounded-xl p-1 border-2 border-emerald-200">
                            <button
                                onClick={() => setViewMode("grid")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                                    viewMode === "grid"
                                        ? "bg-emerald-600 text-white"
                                        : "text-gray-600 hover:bg-emerald-50"
                                }`}
                            >
                                <Grid3X3 className="w-4 h-4" />
                                <span className="font-medium">Grid</span>
                            </button>
                            <button
                                onClick={() => setViewMode("list")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                                    viewMode === "list"
                                        ? "bg-emerald-600 text-white"
                                        : "text-gray-600 hover:bg-emerald-50"
                                }`}
                            >
                                <List className="w-4 h-4" />
                                <span className="font-medium">List</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Plants Display */}
                    <motion.div variants={itemVariants}>
                        {filteredPlants.length > 0 ? (
                            <div
                                className={
                                    viewMode === "grid"
                                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                        : "space-y-4"
                                }
                            >
                                {filteredPlants.map((plant, index) => (
                                    <motion.div
                                        key={plant.id}
                                        variants={cardVariants}
                                        whileHover="hover"
                                        initial="hidden"
                                        animate="visible"
                                        transition={{ delay: index * 0.1 }}
                                        className="group cursor-pointer"
                                        onClick={() => handlePlantClick(plant)}
                                    >
                                        {viewMode === "grid" ? (
                                            // Grid View
                                            <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 overflow-hidden">
                                                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-emerald-100 to-green-100">
                                                    <img
                                                        src={`/storage/images/plants/${plant.thumbnail}`}
                                                        alt={plant.name}
                                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                    />
                                                </div>
                                                <div className="p-6">
                                                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors mb-2">
                                                        {plant.name}
                                                    </h3>
                                                    <p className="text-gray-500 italic text-sm mb-3">
                                                        {plant.scientific_name}
                                                    </p>
                                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                                        <div className="flex items-center gap-1">
                                                            <MapPin className="w-4 h-4" />
                                                            <span>
                                                                {
                                                                    plant.zone
                                                                        .name
                                                                }
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Eye className="w-4 h-4" />
                                                            <span>Detail</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            // List View
                                            <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 p-6">
                                                <div className="flex items-center gap-6">
                                                    <div className="flex-shrink-0">
                                                        <img
                                                            src={`/storage/images/plants/${plant.thumbnail}`}
                                                            alt={plant.name}
                                                            className="w-20 h-20 rounded-xl object-cover group-hover:scale-105 transition-transform duration-300"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors mb-1">
                                                            {plant.name}
                                                        </h3>
                                                        <p className="text-gray-500 italic text-sm mb-2">
                                                            {
                                                                plant.scientific_name
                                                            }
                                                        </p>
                                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                                            <div className="flex items-center gap-1">
                                                                <MapPin className="w-4 h-4" />
                                                                <span>
                                                                    {
                                                                        plant
                                                                            .zone
                                                                            .name
                                                                    }
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Leaf className="w-4 h-4" />
                                                                <span>
                                                                    {
                                                                        plant
                                                                            .species
                                                                            .name
                                                                    }
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-emerald-600">
                                                        <span className="font-medium">
                                                            Lihat Detail
                                                        </span>
                                                        <Eye className="w-5 h-5" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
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
                                        Tanaman Tidak Ditemukan
                                    </h3>
                                    <p className="text-gray-500 text-lg mb-6">
                                        {searchTerm
                                            ? `Tidak ada tanaman yang sesuai dengan pencarian "${searchTerm}".`
                                            : "Belum ada tanaman yang terkait dengan tag ini."}
                                    </p>
                                    {searchTerm && (
                                        <button
                                            onClick={() => setSearchTerm("")}
                                            className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors"
                                        >
                                            Tampilkan Semua Tanaman
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
