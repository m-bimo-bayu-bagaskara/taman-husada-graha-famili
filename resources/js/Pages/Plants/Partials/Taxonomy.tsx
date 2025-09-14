import { motion } from "framer-motion";
import {
    TreePine,
    ChevronRight,
    BookOpen,
    Layers,
    Crown,
    Zap,
    GitBranch,
    Flower,
    Leaf,
    Info,
    Microscope,
    ArrowDown,
    CheckCircle,
    AlertTriangle,
} from "lucide-react";
import type { Plant } from "@/types";

interface TaxonomyProps {
    plant: Plant;
}

export default function Taxonomy({ plant }: TaxonomyProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.08,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
            },
        },
    };

    const headerVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    // Taxonomic hierarchy data
    const taxonomyLevels = [
        {
            level: "Kingdom",
            name:
                plant.species?.genus?.family?.order?.class?.phylum?.kingdom
                    ?.name || "Belum tersedia",
            description:
                plant.species?.genus?.family?.order?.class?.phylum?.kingdom
                    ?.description ||
                "Tingkat tertinggi dalam klasifikasi makhluk hidup",
            icon: Crown,
            color: "purple",
            bgGradient: "from-purple-500/10 via-purple-400/5 to-violet-500/10",
            borderColor: "border-purple-300/50",
            iconBg: "bg-gradient-to-br from-purple-500 to-violet-600",
            iconColor: "text-white",
            ringColor: "ring-purple-200",
            levelNumber: "01",
        },
        {
            level: "Phylum",
            name:
                plant.species?.genus?.family?.order?.class?.phylum?.name ||
                "Belum tersedia",
            description:
                plant.species?.genus?.family?.order?.class?.phylum
                    ?.description ||
                "Kelompok besar organisme berdasarkan struktur dasar tubuh",
            icon: Layers,
            color: "indigo",
            bgGradient: "from-indigo-500/10 via-indigo-400/5 to-blue-500/10",
            borderColor: "border-indigo-300/50",
            iconBg: "bg-gradient-to-br from-indigo-500 to-blue-600",
            iconColor: "text-white",
            ringColor: "ring-indigo-200",
            levelNumber: "02",
        },
        {
            level: "Class",
            name:
                plant.species?.genus?.family?.order?.class?.name ||
                "Belum tersedia",
            description:
                plant.species?.genus?.family?.order?.class?.description ||
                "Pengelompokan berdasarkan karakteristik morfologi utama",
            icon: Zap,
            color: "blue",
            bgGradient: "from-blue-500/10 via-blue-400/5 to-cyan-500/10",
            borderColor: "border-blue-300/50",
            iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
            iconColor: "text-white",
            ringColor: "ring-blue-200",
            levelNumber: "03",
        },
        {
            level: "Order",
            name: plant.species?.genus?.family?.order?.name || "Belum tersedia",
            description:
                plant.species?.genus?.family?.order?.description ||
                "Kelompok organisme dengan ciri-ciri struktural yang sama",
            icon: GitBranch,
            color: "cyan",
            bgGradient: "from-cyan-500/10 via-cyan-400/5 to-teal-500/10",
            borderColor: "border-cyan-300/50",
            iconBg: "bg-gradient-to-br from-cyan-500 to-teal-600",
            iconColor: "text-white",
            ringColor: "ring-cyan-200",
            levelNumber: "04",
        },
        {
            level: "Family",
            name: plant.species?.genus?.family?.name || "Belum tersedia",
            description:
                plant.species?.genus?.family?.description ||
                "Kelompok genus yang memiliki karakteristik serupa",
            icon: TreePine,
            color: "teal",
            bgGradient: "from-teal-500/10 via-teal-400/5 to-emerald-500/10",
            borderColor: "border-teal-300/50",
            iconBg: "bg-gradient-to-br from-teal-500 to-emerald-600",
            iconColor: "text-white",
            ringColor: "ring-teal-200",
            levelNumber: "05",
        },
        {
            level: "Genus",
            name: plant.species?.genus?.name || "Belum tersedia",
            description:
                plant.species?.genus?.description ||
                "Kelompok spesies yang memiliki hubungan kekerabatan dekat",
            icon: Flower,
            color: "emerald",
            bgGradient: "from-emerald-500/10 via-emerald-400/5 to-green-500/10",
            borderColor: "border-emerald-300/50",
            iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
            iconColor: "text-white",
            ringColor: "ring-emerald-200",
            levelNumber: "06",
        },
        {
            level: "Species",
            name: plant.species?.name || "Belum tersedia",
            description:
                plant.species?.description ||
                "Unit dasar klasifikasi - organisme yang dapat kawin silang",
            icon: Leaf,
            color: "green",
            bgGradient: "from-green-500/10 via-green-400/5 to-lime-500/10",
            borderColor: "border-green-300/50",
            iconBg: "bg-gradient-to-br from-green-500 to-lime-600",
            iconColor: "text-white",
            ringColor: "ring-green-200",
            levelNumber: "07",
        },
    ];

    // Count available data
    const availableData = taxonomyLevels.filter(
        (t) => t.name !== "Belum tersedia"
    ).length;
    const completionPercentage = Math.round(
        (availableData / taxonomyLevels.length) * 100
    );

    return (
        <motion.div
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Header Section with Scientific Name */}
            <motion.div
                className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-3xl p-8 text-white shadow-2xl"
                variants={headerVariants}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-white/10"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/10 rounded-full translate-y-32 -translate-x-32"></div>

                <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl ring-1 ring-white/30">
                                <Microscope className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold mb-1">
                                    Klasifikasi Taksonomi
                                </h2>
                                <p className="text-emerald-100">
                                    Hierarki ilmiah tanaman obat
                                </p>
                            </div>
                        </div>

                        <div className="text-right">
                            <div className="flex items-center gap-2 mb-2">
                                <div
                                    className={`w-3 h-3 rounded-full ${
                                        completionPercentage >= 70
                                            ? "bg-green-400"
                                            : completionPercentage >= 40
                                            ? "bg-yellow-400"
                                            : "bg-red-400"
                                    }`}
                                ></div>
                                <span className="text-sm text-emerald-100">
                                    {completionPercentage}% lengkap
                                </span>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                                <span className="text-white font-semibold">
                                    {availableData}/{taxonomyLevels.length}{" "}
                                    tingkat
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Scientific Name */}
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-white/20 rounded-lg">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-2">
                                    Nama Ilmiah
                                </h3>
                                <p className="text-3xl font-serif italic font-bold mb-2 text-yellow-100">
                                    {plant.scientific_name}
                                </p>
                                <p className="text-emerald-100 text-sm">
                                    Sistem penamaan binomial Linnaeus (Genus +
                                    species)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Info Panel */}
            <motion.div
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50"
                variants={itemVariants}
            >
                <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm text-blue-800 leading-relaxed">
                            Taksonomi adalah sistem klasifikasi ilmiah yang
                            mengelompokkan makhluk hidup berdasarkan
                            karakteristik dan hubungan evolusioner. Hierarki
                            dimulai dari tingkat paling umum (Kingdom) hingga
                            paling spesifik (Species).
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Taxonomy Hierarchy */}
            <motion.div className="space-y-6" variants={itemVariants}>
                {taxonomyLevels.map((taxonomy, index) => {
                    const Icon = taxonomy.icon;
                    const isLast = index === taxonomyLevels.length - 1;
                    const hasData = taxonomy.name !== "Belum tersedia";

                    return (
                        <motion.div
                            key={taxonomy.level}
                            className="relative group"
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, y: -2 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div
                                className={`relative bg-gradient-to-r ${taxonomy.bgGradient} rounded-2xl border ${taxonomy.borderColor} overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300`}
                            >
                                {/* Level indicator line */}
                                <div
                                    className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${taxonomy.iconBg}`}
                                ></div>

                                <div className="p-6">
                                    <div className="flex items-start gap-6">
                                        {/* Level Number & Icon */}
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                                                {taxonomy.levelNumber}
                                            </div>
                                            <div
                                                className={`${taxonomy.iconBg} p-4 rounded-2xl shadow-lg ring-4 ${taxonomy.ringColor} group-hover:scale-110 transition-transform duration-300`}
                                            >
                                                <Icon
                                                    className={`w-6 h-6 ${taxonomy.iconColor}`}
                                                />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-3">
                                                <h4 className="text-xl font-bold text-gray-800">
                                                    {taxonomy.level}
                                                </h4>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-gray-600 font-medium border border-gray-200">
                                                        Tingkat {index + 1}
                                                    </span>
                                                    {hasData ? (
                                                        <div className="flex items-center gap-1">
                                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                                            <span className="text-xs text-green-600 font-medium">
                                                                Tersedia
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-1">
                                                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                                                            <span className="text-xs text-amber-600 font-medium">
                                                                Belum ada data
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div
                                                className={`p-4 rounded-xl border-2 border-dashed transition-all duration-300 ${
                                                    hasData
                                                        ? "bg-white/60 backdrop-blur-sm border-gray-200 hover:bg-white/80"
                                                        : "bg-gray-50/60 border-gray-300"
                                                }`}
                                            >
                                                <p
                                                    className={`text-xl font-semibold mb-3 ${
                                                        hasData
                                                            ? "text-gray-900"
                                                            : "text-gray-500 italic"
                                                    }`}
                                                >
                                                    {taxonomy.name}
                                                </p>

                                                <p
                                                    className={`text-sm leading-relaxed ${
                                                        hasData
                                                            ? "text-gray-700"
                                                            : "text-gray-500"
                                                    }`}
                                                >
                                                    {taxonomy.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Connection arrow */}
                                {!isLast && (
                                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 z-20">
                                        <motion.div
                                            className="bg-white rounded-full p-2 shadow-lg border-2 border-gray-200"
                                            animate={{ y: [0, -2, 0] }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        >
                                            <ArrowDown className="w-4 h-4 text-gray-400" />
                                        </motion.div>
                                    </div>
                                )}

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </motion.div>
    );
}
