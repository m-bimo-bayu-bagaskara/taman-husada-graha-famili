"use client";
import type React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CloudTag {
    id: number;
    name: string;
    count: number;
    x: number;
    y: number;
    size: number;
    color: string;
    rotation: number;
    type: "plant" | "event";
}

interface CloudSectionProps {
    tags: CloudTag[];
    title: string;
    subtitle: string;
    icon: React.ComponentType<any>;
    bgGradient: string;
    type: "plant" | "event";
    hoveredTag: number | null;
    setHoveredTag: (id: number | null) => void;
    onTagClick: (tagName: string, type: "plant" | "event") => void;
    ensureValidNumber: (value: number, fallback?: number) => number;
}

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

const tagVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            stiffness: 100,
        },
    },
};

const CloudSection: React.FC<CloudSectionProps> = ({
    tags,
    title,
    subtitle,
    icon: Icon,
    bgGradient,
    type,
    hoveredTag,
    setHoveredTag,
    onTagClick,
    ensureValidNumber,
}) => {
    return (
        <motion.div className="flex-1 relative" variants={itemVariants}>
            {/* Section Header */}
            <motion.div className="text-center mb-8" variants={itemVariants}>
                <motion.div
                    className={`inline-flex items-center gap-3 ${bgGradient} backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-full mb-4 shadow-lg border border-white/20`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                        }}
                    >
                        <Icon className="w-5 h-5" />
                    </motion.div>
                    <span>{title}</span>
                </motion.div>
                <p className="text-gray-600 text-sm">{subtitle}</p>
            </motion.div>

            {/* Cloud Container */}
            <motion.div
                className={`relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 min-h-[400px] flex items-center justify-center border border-gray-100/50 overflow-hidden`}
                whileHover={{ scale: 1.005 }}
                transition={{ duration: 0.5 }}
                style={{
                    background:
                        type === "plant"
                            ? "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,253,244,0.8) 50%, rgba(236,253,245,0.8) 100%)"
                            : "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(254,242,242,0.8) 50%, rgba(254,226,226,0.8) 100%)",
                }}
            >
                {/* Inner glow effect */}
                <div
                    className={`absolute inset-0 ${
                        type === "plant"
                            ? "bg-gradient-to-br from-emerald-50/60 via-transparent to-green-50/60"
                            : "bg-gradient-to-br from-red-50/60 via-transparent to-orange-50/60"
                    } rounded-3xl`}
                />

                {/* Decorative corner elements */}
                <motion.div
                    className={`absolute top-4 left-4 w-2 h-2 ${
                        type === "plant" ? "bg-green-300/50" : "bg-red-300/50"
                    } rounded-full`}
                    animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                    }}
                />
                <motion.div
                    className={`absolute top-4 right-4 w-1.5 h-1.5 ${
                        type === "plant"
                            ? "bg-emerald-300/60"
                            : "bg-orange-300/60"
                    } rounded-full`}
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: 1,
                    }}
                />

                <div className="relative z-10 w-full h-full">
                    {tags.length > 0 ? (
                        <motion.div
                            className="relative w-full h-full flex items-center justify-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            onMouseLeave={() => {
                                // Reset hover state when leaving container
                                setHoveredTag(null);
                            }}
                        >
                            <svg
                                width="100%"
                                height="100%"
                                viewBox="-200 -150 400 300"
                                className="overflow-visible"
                                style={{ pointerEvents: "auto" }}
                            >
                                <defs>
                                    <filter id={`glow-${type}`}>
                                        <feGaussianBlur
                                            stdDeviation="3"
                                            result="coloredBlur"
                                        />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                <AnimatePresence mode="wait">
                                    {tags.map((tag, index) => {
                                        // Additional validation before rendering
                                        const validSize = ensureValidNumber(
                                            tag.size,
                                            18
                                        );
                                        const validX = ensureValidNumber(
                                            tag.x,
                                            0
                                        );
                                        const validY = ensureValidNumber(
                                            tag.y,
                                            0
                                        );

                                        return (
                                            <motion.g
                                                key={`${tag.id}-${index}`}
                                                variants={tagVariants}
                                                initial="hidden"
                                                animate="visible"
                                                exit="hidden"
                                                transition={{
                                                    delay: index * 0.1,
                                                }}
                                                style={{
                                                    pointerEvents: "auto",
                                                }}
                                            >
                                                {/* Background circle for better hover area */}
                                                <motion.circle
                                                    cx={validX}
                                                    cy={validY}
                                                    r={validSize * 0.8}
                                                    fill="transparent"
                                                    className="cursor-pointer"
                                                    onMouseEnter={(e) => {
                                                        e.stopPropagation();
                                                        setHoveredTag(tag.id);
                                                    }}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onTagClick(
                                                            tag.name,
                                                            tag.type
                                                        );
                                                    }}
                                                />

                                                {/* Main text */}
                                                <motion.text
                                                    x={validX}
                                                    y={validY}
                                                    fontSize={validSize}
                                                    fill={
                                                        tag.color || "#000000"
                                                    }
                                                    textAnchor="middle"
                                                    dominantBaseline="middle"
                                                    fontFamily="serif"
                                                    fontWeight="600"
                                                    className="cursor-pointer select-none"
                                                    style={{
                                                        filter:
                                                            hoveredTag ===
                                                            tag.id
                                                                ? `drop-shadow(0 0 8px ${
                                                                      tag.color ||
                                                                      "#000000"
                                                                  })`
                                                                : "none",
                                                        pointerEvents: "none",
                                                    }}
                                                >
                                                    {tag.name}
                                                </motion.text>

                                                {/* Hover effect overlay */}
                                                <AnimatePresence>
                                                    {hoveredTag === tag.id && (
                                                        <motion.circle
                                                            cx={validX}
                                                            cy={validY}
                                                            r={validSize * 0.9}
                                                            fill={
                                                                tag.color ||
                                                                "#000000"
                                                            }
                                                            fillOpacity={0.1}
                                                            stroke={
                                                                tag.color ||
                                                                "#000000"
                                                            }
                                                            strokeWidth={2}
                                                            strokeOpacity={0.3}
                                                            initial={{
                                                                scale: 0,
                                                                opacity: 0,
                                                            }}
                                                            animate={{
                                                                scale: 1,
                                                                opacity: 1,
                                                            }}
                                                            exit={{
                                                                scale: 0,
                                                                opacity: 0,
                                                            }}
                                                            transition={{
                                                                duration: 0.2,
                                                            }}
                                                            style={{
                                                                pointerEvents:
                                                                    "none",
                                                            }}
                                                        />
                                                    )}
                                                </AnimatePresence>
                                            </motion.g>
                                        );
                                    })}
                                </AnimatePresence>
                            </svg>
                        </motion.div>
                    ) : (
                        <motion.div
                            className="text-gray-500 pt-16 flex flex-col items-center space-y-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Icon className="w-8 h-8 text-gray-400" />
                            <p className="text-sm text-center">
                                Data tag{" "}
                                {type === "plant" ? "tanaman" : "event"} tidak
                                tersedia.
                            </p>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default CloudSection;
export type { CloudTag };
