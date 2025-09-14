"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { Link } from "@inertiajs/react";
import type { Plant } from "@/types";

interface PlantCardProps {
    plant: Plant;
    index?: number;
}

export default function PlantCard({ plant, index = 0 }: PlantCardProps) {
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        setImageError(true);
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.4,
                delay: index * 0.05,
            },
        },
    };

    return (
        <motion.div
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-100/50"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -8, scale: 1.02 }}
        >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-emerald-100 to-green-100">
                {plant.thumbnail && !imageError ? (
                    <img
                        src={`/storage/images/plants/${plant.thumbnail}`}
                        alt={plant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={handleImageError}
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Leaf className="w-12 h-12 text-emerald-400" />
                    </div>
                )}

                {/* Zone Badge */}
                {plant.zone && (
                    <div className="absolute top-3 left-3">
                        <span className="bg-emerald-500/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-medium">
                            {plant.zone.name}
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                <h3
                    className="text-lg font-bold text-gray-800 mb-2 group-hover:text-emerald-700 transition-colors line-clamp-1"
                    title={plant.name}
                >
                    {plant.name}
                </h3>

                {plant.scientific_name && (
                    <p
                        className="text-sm text-gray-500 italic mb-3 line-clamp-1"
                        title={plant.scientific_name}
                    >
                        {plant.scientific_name}
                    </p>
                )}

                {plant.description && (
                    <p
                        className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed"
                        title={plant.description}
                    >
                        {plant.description}
                    </p>
                )}

                {/* Tags */}
                {plant.tags && plant.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                        {plant.tags.slice(0, 2).map((tag) => (
                            <span
                                key={`${plant.id}-tag-${tag.id}`}
                                className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium"
                                title={tag.name || "Tag"}
                            >
                                {tag.name || "Tag"}
                            </span>
                        ))}
                        {plant.tags.length > 2 && (
                            <span
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium"
                                title={`${plant.tags.length - 2} more tags`}
                            >
                                +{plant.tags.length - 2}
                            </span>
                        )}
                    </div>
                )}

                {/* Action Button */}
                <Link
                    href={route("plants.detail", plant.qr_uuid)}
                    className="block w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white text-center py-2.5 rounded-xl font-semibold hover:from-emerald-600 hover:to-green-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                    Lihat Detail
                </Link>
            </div>
        </motion.div>
    );
}
