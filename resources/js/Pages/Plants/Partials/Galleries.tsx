import { useState } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import type { Plant } from "@/types";

interface GalleriesProps {
    plant: Plant;
}

export default function Galleries({ plant }: GalleriesProps) {
    const [searchTerm, setSearchTerm] = useState("");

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

    const images = plant.galleries || [];
    const filteredImages = images.filter((image) =>
        image.image_url.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <motion.div
            className="p-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-7xl mx-auto">
                   {/* Statistics */}
                <motion.div
                    className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 mb-8"
                    variants={itemVariants}
                >
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                        <div className="text-white">
                            <h3 className="text-2xl font-bold mb-2">
                                {images.length} Foto Tersedia
                            </h3>
                            <p className="text-purple-100">
                                Dokumentasi visual {plant.name}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Gallery Content */}
                {filteredImages.length > 0 ? (
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                        variants={itemVariants}
                    >
                        {filteredImages.map((image, index) => (
                            <motion.div
                                key={image.id}
                                className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                                whileHover={{ scale: 1.02 }}
                                variants={itemVariants}
                            >
                                <div className="aspect-square overflow-hidden">
                                    <img
                                        src={`/storage/images/plants/galleries/${image.image_url}`}
                                        alt={`${plant.name} - Foto ${
                                            index + 1
                                        }`}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Image Number */}
                                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                    #{index + 1}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    /* Empty State */
                    <motion.div
                        className="text-center py-16"
                        variants={itemVariants}
                    >
                        <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                            <Camera className="w-12 h-12 text-gray-400" />
                        </div>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                            {searchTerm ? "Tidak Ada Hasil" : "Belum Ada Foto"}
                        </h3>
                        <p className="text-gray-600 max-w-md mx-auto">
                            {searchTerm
                                ? `Tidak ditemukan foto yang sesuai dengan "${searchTerm}"`
                                : `Galeri foto untuk ${plant.name} belum tersedia saat ini.`}
                        </p>
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                Hapus Filter
                            </button>
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
