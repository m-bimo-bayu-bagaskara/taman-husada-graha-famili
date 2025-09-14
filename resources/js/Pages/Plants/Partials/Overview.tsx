import { motion } from "framer-motion";
import {
    Calendar,
    MapPin,
    Tag,
    Leaf,
    BookOpen,
    Camera,
    MessageCircle,
    Microscope,
    QrCode,
    Info,
    Clock,
} from "lucide-react";
import type { Plant } from "@/types";

interface OverviewProps {
    plant: Plant;
}

export default function Overview({ plant }: OverviewProps) {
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
            transition: {
                duration: 0.5,
            },
        },
    };

    const statsData = [
        {
            icon: Leaf,
            label: "Bagian Terpakai",
            value: plant.part_useds?.length || 0,
            color: "emerald",
        },
        {
            icon: MapPin,
            label: "Habitat",
            value: plant.habitats?.length || 0,
            color: "blue",
        },
        {
            icon: Camera,
            label: "Galeri Foto",
            value: plant.galleries?.length || 0,
            color: "purple",
        },
        {
            icon: MessageCircle,
            label: "Komentar",
            value: plant.comments?.length || 0,
            color: "orange",
        },
    ];

    return (
        <motion.div
            className="p-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div className="mb-8" variants={itemVariants}>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-100 rounded-xl">
                            <Info className="w-6 h-6 text-emerald-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Overview Tanaman
                        </h2>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Informasi lengkap mengenai {plant.name} dan berbagai
                        aspek penting yang perlu diketahui.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Left Column - Main Content */}
                    <div className="xl:col-span-2 space-y-8">
                        {/* Plant Description */}
                        <motion.div
                            className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-100"
                            variants={itemVariants}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <BookOpen className="w-5 h-5 text-emerald-600" />
                                <h3 className="text-xl font-semibold text-gray-800">
                                    Deskripsi
                                </h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-justify">
                                {plant.description}
                            </p>
                        </motion.div>

                        {/* Plant Stats */}
                        <motion.div variants={itemVariants}>
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                Statistik Data
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {statsData.map((stat, index) => {
                                    const Icon = stat.icon;
                                    return (
                                        <motion.div
                                            key={index}
                                            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                                            whileHover={{ scale: 1.02 }}
                                            variants={itemVariants}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`p-2 rounded-lg bg-${stat.color}-100`}
                                                >
                                                    <Icon
                                                        className={`w-4 h-4 text-${stat.color}-600`}
                                                    />
                                                </div>
                                                <div>
                                                    <p className="text-2xl font-bold text-gray-800">
                                                        {stat.value}
                                                    </p>
                                                    <p className="text-xs text-gray-600">
                                                        {stat.label}
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Chemical Compounds */}
                        {plant.chemical_compounds && (
                            <motion.div
                                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
                                variants={itemVariants}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <Microscope className="w-5 h-5 text-blue-600" />
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        Kandungan Kimia
                                    </h3>
                                </div>
                                <p className="text-gray-700 leading-relaxed">
                                    {plant.chemical_compounds}
                                </p>
                            </motion.div>
                        )}

                        {/* Tags */}
                        {plant.tags && plant.tags.length > 0 && (
                            <motion.div variants={itemVariants}>
                                <div className="flex items-center gap-3 mb-4">
                                    <Tag className="w-5 h-5 text-gray-600" />
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        Tags
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {plant.tags.map((tag, index) => (
                                        <motion.span
                                            key={index}
                                            className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                                            {tag.name}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6">
                        {/* Plant Info Card */}
                        <motion.div
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                            variants={itemVariants}
                        >
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Informasi Tanaman
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <BookOpen className="w-4 h-4 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Nama Ilmiah
                                        </p>
                                        <p className="font-medium text-gray-800 italic">
                                            {plant.scientific_name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Zona
                                        </p>
                                        <p className="font-medium text-gray-800">
                                            {plant.zone?.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Calendar className="w-4 h-4 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Tanggal Ditambahkan
                                        </p>
                                        <p className="font-medium text-gray-800">
                                            {new Date(
                                                plant.created_at
                                            ).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Clock className="w-4 h-4 text-gray-400 mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Terakhir Diperbarui
                                        </p>
                                        <p className="font-medium text-gray-800">
                                            {new Date(
                                                plant.updated_at
                                            ).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* QR Code */}
                        {plant.qr_image && (
                            <motion.div
                                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
                                variants={itemVariants}
                            >
                                <div className="flex items-center justify-center gap-2 mb-4">
                                    <QrCode className="w-5 h-5 text-emerald-600" />
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        QR Code
                                    </h3>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl inline-block shadow-inner mb-4">
                                    <img
                                        src={`/storage/images/plants/qr_codes/${plant.qr_image}`}
                                        alt={`QR Code ${plant.name}`}
                                        className="w-32 h-32 mx-auto"
                                    />
                                </div>
                                <p className="text-sm text-gray-600">
                                    Scan untuk informasi detail
                                </p>
                                <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                                    <p className="text-xs text-emerald-700 font-medium">
                                        ID: {plant.qr_uuid}
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
