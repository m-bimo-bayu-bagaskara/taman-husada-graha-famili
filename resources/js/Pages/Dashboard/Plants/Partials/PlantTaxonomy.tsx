import { useState, useMemo, useRef } from "react";
import {
    TreePine,
    BookOpenCheck,
    ChevronRight,
    Info,
    Leaf,
} from "lucide-react";
import { Plant } from "@/types";
import { cn } from "@/lib/utils";

interface PlantTaxonomyProps {
    plant: Plant;
}

export default function PlantTaxonomy({ plant }: PlantTaxonomyProps) {
    const taxonomyLevels = useMemo(() => {
        const levels = [];
        let current = plant.species;
        if (current)
            levels.unshift({
                level: "Species",
                data: current,
                icon: Leaf,
                color: "emerald",
            });
        current = current?.genus;
        if (current)
            levels.unshift({
                level: "Genus",
                data: current,
                icon: TreePine,
                color: "green",
            });
        current = current?.family;
        if (current)
            levels.unshift({
                level: "Family",
                data: current,
                icon: TreePine,
                color: "teal",
            });
        current = current?.order;
        if (current)
            levels.unshift({
                level: "Order",
                data: current,
                icon: TreePine,
                color: "yellow",
            });
        current = current?.class;
        if (current)
            levels.unshift({
                level: "Class",
                data: current,
                icon: TreePine,
                color: "blue",
            });
        current = current?.phylum;
        if (current)
            levels.unshift({
                level: "Phylum",
                data: current,
                icon: TreePine,
                color: "indigo",
            });
        current = current?.kingdom;
        if (current)
            levels.unshift({
                level: "Kingdom",
                data: current,
                icon: TreePine,
                color: "purple",
            });
        return levels;
    }, [plant]);

    const [selectedLevel, setSelectedLevel] = useState(
        taxonomyLevels[taxonomyLevels.length - 1] || null
    );

    const detailPanelRef = useRef<HTMLDivElement>(null);

    const handleLevelSelect = (item: any) => {
        setSelectedLevel(item);
        if (detailPanelRef.current) {
            detailPanelRef.current.scrollTop = 0;
        }
    };

    if (!selectedLevel) {
        return (
            <div className="p-6 text-gray-500 text-center">
                <TreePine className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Data taksonomi tidak tersedia.</p>
            </div>
        );
    }
    type ColorKey =
        | "emerald"
        | "green"
        | "teal"
        | "yellow"
        | "blue"
        | "indigo"
        | "purple";
    const getColorClasses = (color: ColorKey, isSelected = false) => {
        const colorMap: Record<
            ColorKey,
            {
                bg: string;
                text: string;
                border: string;
                hover: string;
                ring: string;
                accent: string;
            }
        > = {
            emerald: {
                bg: isSelected ? "bg-emerald-500" : "bg-emerald-100",
                text: isSelected ? "text-white" : "text-emerald-700",
                border: "border-emerald-200",
                hover: "hover:bg-emerald-200",
                ring: "ring-emerald-500",
                accent: "bg-emerald-50",
            },
            green: {
                bg: isSelected ? "bg-green-500" : "bg-green-100",
                text: isSelected ? "text-white" : "text-green-700",
                border: "border-green-200",
                hover: "hover:bg-green-200",
                ring: "ring-green-500",
                accent: "bg-green-50",
            },
            teal: {
                bg: isSelected ? "bg-teal-500" : "bg-teal-100",
                text: isSelected ? "text-white" : "text-teal-700",
                border: "border-teal-200",
                hover: "hover:bg-teal-200",
                ring: "ring-teal-500",
                accent: "bg-teal-50",
            },
            yellow: {
                bg: isSelected ? "bg-yellow-500" : "bg-yellow-100",
                text: isSelected ? "text-white" : "text-yellow-700",
                border: "border-yellow-200",
                hover: "hover:bg-yellow-200",
                ring: "ring-yellow-500",
                accent: "bg-yellow-50",
            },
            blue: {
                bg: isSelected ? "bg-blue-500" : "bg-blue-100",
                text: isSelected ? "text-white" : "text-blue-700",
                border: "border-blue-200",
                hover: "hover:bg-blue-200",
                ring: "ring-blue-500",
                accent: "bg-blue-50",
            },
            indigo: {
                bg: isSelected ? "bg-indigo-500" : "bg-indigo-100",
                text: isSelected ? "text-white" : "text-indigo-700",
                border: "border-indigo-200",
                hover: "hover:bg-indigo-200",
                ring: "ring-indigo-500",
                accent: "bg-indigo-50",
            },
            purple: {
                bg: isSelected ? "bg-purple-500" : "bg-purple-100",
                text: isSelected ? "text-white" : "text-purple-700",
                border: "border-purple-200",
                hover: "hover:bg-purple-200",
                ring: "ring-purple-500",
                accent: "bg-purple-50",
            },
        };
        return colorMap[color] ?? colorMap.emerald;
    };

    return (
        <div className="flex flex-col lg:flex-row lg:gap-8 space-y-8 lg:space-y-0">
            {/* Sidebar Navigasi */}
            <div className="lg:w-2/5 xl:w-1/3">
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl h-full flex flex-col">
                    <div className="p-6">
                        <h3 className="font-bold text-xl text-gray-800 flex items-center gap-3">
                            <div className="w-2 h-8 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                            Hierarki Taksonomi
                        </h3>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-2 ]">
                        {taxonomyLevels.map((item) => {
                            const IconComponent = item.icon;
                            const isSelected =
                                selectedLevel.level === item.level;
                            const colors = getColorClasses(
                                item.color as ColorKey,
                                isSelected
                            );

                            return (
                                <button
                                    key={item.level}
                                    onClick={() => handleLevelSelect(item)}
                                    className={cn(
                                        "relative w-full text-left p-4 rounded-xl transition-all duration-300 group",
                                        "transform hover:scale-[1.02] hover:shadow-md",
                                        isSelected
                                            ? `${colors.bg} ${colors.text} shadow-lg scale-[1.02]`
                                            : `bg-white/50 ${colors.hover} ${colors.text}`
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={cn(
                                                "p-2 rounded-lg transition-all duration-300",
                                                isSelected
                                                    ? "bg-white/20"
                                                    : `${colors.accent}`
                                            )}
                                        >
                                            <IconComponent className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-sm tracking-wide uppercase">
                                                    {" "}
                                                    {item.level}{" "}
                                                </span>
                                                <ChevronRight
                                                    className={cn(
                                                        "w-4 h-4 transition-all duration-300",
                                                        isSelected
                                                            ? "rotate-90"
                                                            : "group-hover:translate-x-1"
                                                    )}
                                                />
                                            </div>
                                            <p
                                                className={cn(
                                                    "text-lg font-bold mt-1 truncate",
                                                    isSelected
                                                        ? "text-white/90"
                                                        : "text-gray-800"
                                                )}
                                            >
                                                {item.data.name}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Detail Panel */}
            <div className="lg:w-3/5 xl:w-2/3">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 shadow-2xl h-full flex flex-col">
                    <div
                        className={cn(
                            "p-6 bg-gradient-to-r text-white relative overflow-hidden rounded-t-2xl",
                            `from-${selectedLevel.color}-500 to-${selectedLevel.color}-600`
                        )}
                    >
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                    <selectedLevel.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-white/80 font-semibold tracking-wide uppercase text-sm">
                                        {selectedLevel.level}
                                    </p>
                                    <h2 className="text-3xl font-bold">
                                        {selectedLevel.data.name}
                                    </h2>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
                    </div>

                    <div
                        ref={detailPanelRef}
                        className="flex-1 p-6 overflow-y-auto"
                    >
                        {selectedLevel.data.description && (
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                                    <Info className="w-5 h-5 text-emerald-600" />{" "}
                                    Deskripsi
                                </h3>
                                <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-emerald-400">
                                    <p className="text-gray-700 leading-relaxed text-justify">
                                        {" "}
                                        {selectedLevel.data.description}{" "}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Info Panel */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200/50">
                            <div className="flex items-start gap-3">
                                <div className="bg-blue-500 p-2 rounded-lg">
                                    <BookOpenCheck className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-blue-800 mb-1">
                                        Informasi Taksonomi
                                    </h4>
                                    <p className="text-sm text-blue-700">
                                        Setiap tingkatan taksonomi memberikan
                                        informasi yang lebih spesifik tentang
                                        hubungan evolusioner dan karakteristik
                                        tanaman. Klasifikasi ini membantu dalam
                                        memahami kekerabatan dan sifat-sifat
                                        biologis.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Breadcrumb */}
                        <div className="mt-6 pt-4 border-t border-gray-200">
                            <h4 className="text-sm font-semibold text-gray-600 mb-2">
                                Jalur Taksonomi:
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 text-sm">
                                {taxonomyLevels.map((level, index) => (
                                    <div
                                        key={level.level}
                                        className="flex items-center gap-2"
                                    >
                                        <button
                                            onClick={() =>
                                                handleLevelSelect(level)
                                            }
                                            className={cn(
                                                "px-2 py-1 rounded-md transition-colors duration-200",
                                                selectedLevel.level ===
                                                    level.level
                                                    ? "bg-emerald-100 text-emerald-700 font-semibold"
                                                    : "text-gray-600 hover:bg-gray-100"
                                            )}
                                        >
                                            {level.data.name}
                                        </button>
                                        {index < taxonomyLevels.length - 1 && (
                                            <ChevronRight className="w-3 h-3 text-gray-400" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
