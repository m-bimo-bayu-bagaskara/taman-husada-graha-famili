import { Head, router } from "@inertiajs/react";
import { Tag, User, Zone } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import { motion } from "framer-motion";
import {
    Tag as TagIcon,
    TreePine,
    Search,
    Hash,
    Filter,
    Layers,
    ChevronRight,
    FileText,
} from "lucide-react";
import { useState } from "react";

interface TagsIndexProps {
    tags: Tag[];
    user: User | null;
    zones: Zone[];
}

export default function TagsIndex({ tags, user, zones }: TagsIndexProps) {
    const [searchTerm, setSearchTerm] = useState("");

    // Filter tags based on search term
    const filteredTags = tags.filter(
        (tag) =>
            tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tag.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedTags = filteredTags.sort((a, b) => {
        const aCount = a.plant_tags?.length || 0;
        const bCount = b.plant_tags?.length || 0;
        return bCount - aCount;
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.05,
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
            transition: { duration: 0.4 },
        },
        hover: {
            scale: 1.02,
            transition: { duration: 0.2 },
        },
    };

    const handleTagClick = (tag: Tag) => {
        router.visit(route("tags.detail", tag.slug));
    };

    // Get color for tag based on plant count
    const getTagBadgeColor = (plantCount: number) => {
        if (plantCount >= 20)
            return "bg-purple-100 text-purple-700 border-purple-200";
        if (plantCount >= 15)
            return "bg-blue-100 text-blue-700 border-blue-200";
        if (plantCount >= 10)
            return "bg-emerald-100 text-emerald-700 border-emerald-200";
        if (plantCount >= 5)
            return "bg-yellow-100 text-yellow-700 border-yellow-200";
        return "bg-gray-100 text-gray-700 border-gray-200";
    };

    return (
        <GuestLayout
            user={user}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title="Tag Tanaman - Taman Husada Graha Famili" />

            <motion.div
                className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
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
                            <TagIcon className="w-32 h-32 text-white" />
                        </div>
                        <div className="absolute top-40 right-32">
                            <Hash className="w-24 h-24 text-white" />
                        </div>
                        <div className="absolute bottom-20 left-1/3">
                            <FileText className="w-28 h-28 text-white" />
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
                                    <h1 className="text-5xl lg:text-6xl font-bold">
                                        Tag Tanaman
                                    </h1>
                                </div>
                                <p className="text-xl lg:text-2xl text-emerald-100 max-w-3xl mx-auto">
                                    Jelajahi koleksi tanaman berdasarkan
                                    kategori dan tag. Temukan tanaman dengan
                                    karakteristik yang Anda cari.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-wrap items-center justify-center gap-6 text-emerald-100"
                            >
                                <div className="flex items-center gap-2">
                                    <TagIcon className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        {tags.length} Tag Tersedia
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Filter className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        Mudah Difilter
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
                                placeholder="Cari tag tanaman..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-emerald-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-lg shadow-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Tags List */}
                    <motion.div
                        variants={itemVariants}
                        className="max-w-4xl mx-auto"
                    >
                        {sortedTags.length > 0 ? (
                            <div className="space-y-4">
                                {sortedTags.map((tag, index) => {
                                    const plantCount =
                                        tag.plant_tags?.length || 0;
                                    const badgeColorClass =
                                        getTagBadgeColor(plantCount);

                                    return (
                                        <motion.div
                                            key={tag.id}
                                            variants={listItemVariants}
                                            whileHover="hover"
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ delay: index * 0.05 }}
                                            className="group cursor-pointer"
                                            onClick={() => handleTagClick(tag)}
                                        >
                                            <div className="bg-white rounded-2xl shadow-lg border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 p-6">
                                                <div className="flex items-center justify-between">
                                                    {/* Left Content */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-3 mb-3">
                                                            <div className="bg-emerald-100 p-2 rounded-lg group-hover:bg-emerald-200 transition-colors">
                                                                <Hash className="w-5 h-5 text-emerald-600" />
                                                            </div>
                                                            <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-700 transition-colors">
                                                                {tag.name}
                                                            </h3>
                                                            <span
                                                                className={`px-3 py-1 rounded-full text-sm font-semibold border ${badgeColorClass}`}
                                                            >
                                                                {plantCount}{" "}
                                                                tanaman
                                                            </span>
                                                        </div>

                                                        {tag.description && (
                                                            <p className="text-gray-600 text-base leading-relaxed mb-3 pr-4">
                                                                {
                                                                    tag.description
                                                                }
                                                            </p>
                                                        )}

                                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                                            <div className="flex items-center gap-1">
                                                                <Layers className="w-4 h-4" />
                                                                <span>
                                                                    Kategori Tag
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <TreePine className="w-4 h-4" />
                                                                <span>
                                                                    {plantCount}{" "}
                                                                    spesies
                                                                    tanaman
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Right Action */}
                                                    <div className="flex items-center gap-4 ml-4">
                                                        <div className="text-right">
                                                            <div className="text-emerald-600 font-semibold group-hover:text-emerald-700 transition-colors">
                                                                Lihat Detail
                                                            </div>
                                                            <div className="text-gray-500 text-sm">
                                                                Jelajahi tanaman
                                                            </div>
                                                        </div>
                                                        <motion.div
                                                            className="bg-emerald-100 p-3 rounded-full group-hover:bg-emerald-200 transition-colors"
                                                            whileHover={{
                                                                x: 5,
                                                            }}
                                                        >
                                                            <ChevronRight className="w-6 h-6 text-emerald-600" />
                                                        </motion.div>
                                                    </div>
                                                </div>

                                                {/* Progress Bar based on plant count */}
                                                <div className="mt-4">
                                                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                                                        <motion.div
                                                            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                                                            initial={{
                                                                width: 0,
                                                            }}
                                                            animate={{
                                                                width: `${Math.min(
                                                                    (plantCount /
                                                                        30) *
                                                                        100,
                                                                    100
                                                                )}%`,
                                                            }}
                                                            transition={{
                                                                duration: 1,
                                                                delay:
                                                                    index * 0.1,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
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
                                        Tag Tidak Ditemukan
                                    </h3>
                                    <p className="text-gray-500 text-lg mb-6">
                                        Tidak ada tag yang sesuai dengan
                                        pencarian "{searchTerm}".
                                    </p>
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors"
                                    >
                                        Tampilkan Semua Tag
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
