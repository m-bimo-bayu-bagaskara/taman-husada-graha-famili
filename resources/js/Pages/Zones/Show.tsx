import { Head, router } from "@inertiajs/react";
import { Zone, Plant, User } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    TreePine,
    Leaf,
    ArrowLeft,
    Eye,
    Calendar,
    Tag,
    Navigation,
    Compass,
} from "lucide-react";
import { useState } from "react";
import { formatDate } from "@/lib/utils";
import Button from "@/Components/Button/Button";
import Search from "@/Components/Search/Search";

interface ZoneDetailProps {
    zone: Zone;
    plants: Plant[];
    user: User | null;
    zones: Zone[];
}

type SortOption = "name" | "created_at" | "species";

export default function ZoneDetail({
    zone,
    plants,
    user,
    zones,
}: ZoneDetailProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("name");
    const [selectedTag, setSelectedTag] = useState<string>("");

    // Get all unique tags from plants
    const allTags = plants
        .flatMap((plant) => plant.tags?.map((tag) => tag) || [])
        .filter(
            (tag, index, self) =>
                tag && self.findIndex((t) => t?.id === tag.id) === index
        );

    // Filter and sort plants
    const filteredPlants = plants
        .filter((plant) => {
            const matchesSearch =
                plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                plant.scientific_name
                    ?.toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                plant.species?.name
                    ?.toLowerCase()
                    .includes(searchTerm.toLowerCase());

            const matchesTag =
                !selectedTag ||
                plant.tags?.some((tag) => tag?.name === selectedTag);

            return matchesSearch && matchesTag;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "name":
                    return a.name.localeCompare(b.name);
                case "created_at":
                    return (
                        new Date(b.created_at || "").getTime() -
                        new Date(a.created_at || "").getTime()
                    );
                case "species":
                    return (a.species?.name || "").localeCompare(
                        b.species?.name || ""
                    );
                default:
                    return 0;
            }
        });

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

    const handlePlantClick = (plant: Plant) => {
        router.visit(route("plants.detail", plant.qr_uuid));
    };

    const handleSearch = (searchValue: string) => {
        setSearchTerm(searchValue);
    };

    const handleClearSearch = () => {
        setSearchTerm("");
    };

    return (
        <GuestLayout
            user={user}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title={`${zone.name} - Zona Tanaman`} />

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
                        <div className="absolute top-16 left-16">
                            <TreePine className="w-24 h-24 text-white" />
                        </div>
                        <div className="absolute top-32 right-24">
                            <Leaf className="w-20 h-20 text-white" />
                        </div>
                        <div className="absolute bottom-16 left-1/3">
                            <MapPin className="w-28 h-28 text-white" />
                        </div>
                    </div>

                    <div className="relative container mx-auto px-4 py-16">
                        {/* Back Button */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-8"
                        >
                            <Button
                                onClick={() => router.visit("/zones")}
                                variant="ghost"
                                size="md"
                                leftIcon={<ArrowLeft className="w-5 h-5" />}
                                className="!text-white hover:!bg-white/10 !border-white/20 backdrop-blur-sm"
                            >
                                Kembali ke Zona
                            </Button>
                        </motion.div>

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
                                        <Compass className="w-10 h-10" />
                                    </motion.div>
                                    <h1 className="text-4xl lg:text-5xl font-bold">
                                        {zone.name}
                                    </h1>
                                </div>
                                {zone.description && (
                                    <p className="text-xl lg:text-2xl text-emerald-100 max-w-3xl mx-auto">
                                        {zone.description}
                                    </p>
                                )}
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex flex-wrap items-center justify-center gap-6 text-emerald-100"
                            >
                                <div className="flex items-center gap-2">
                                    <TreePine className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        {plants.length} Tanaman
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Tag className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        {allTags.length} Kategori
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Navigation className="w-5 h-5" />
                                    <span className="text-lg font-medium">
                                        Zona Khusus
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
                    {/* Search and Filters */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-6 mb-8"
                    >
                        {/* Search Component */}
                        <div className="mb-6">
                            <Search
                                value={searchTerm}
                                onSearch={handleSearch}
                                onClear={handleClearSearch}
                                placeholder="Cari tanaman di zona ini..."
                                type="plants"
                                className="w-full"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                            <div className="flex flex-wrap gap-3 items-center">
                                {/* Tag Filter */}
                                <select
                                    value={selectedTag}
                                    onChange={(e) =>
                                        setSelectedTag(e.target.value)
                                    }
                                    className="px-4 py-3 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white text-sm font-medium"
                                >
                                    <option value="">Semua Kategori</option>
                                    {allTags.map((tag) => (
                                        <option key={tag!.id} value={tag!.name}>
                                            {tag!.name}
                                        </option>
                                    ))}
                                </select>

                                {/* Sort */}
                                <select
                                    value={sortBy}
                                    onChange={(e) =>
                                        setSortBy(e.target.value as SortOption)
                                    }
                                    className="px-4 py-3 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white text-sm font-medium"
                                >
                                    <option value="name">Urutkan: Nama</option>
                                    <option value="created_at">
                                        Urutkan: Terbaru
                                    </option>
                                    <option value="species">
                                        Urutkan: Spesies
                                    </option>
                                </select>
                            </div>

                            {/* Reset Filters */}
                            {(searchTerm || selectedTag) && (
                                <Button
                                    onClick={() => {
                                        setSearchTerm("");
                                        setSelectedTag("");
                                    }}
                                    variant="outline"
                                    size="sm"
                                >
                                    Reset Filter
                                </Button>
                            )}
                        </div>

                        {/* Results Count */}
                        <div className="mt-4 pt-4 border-t border-emerald-100">
                            <p className="text-gray-600">
                                Menampilkan{" "}
                                <span className="font-semibold text-emerald-600">
                                    {filteredPlants.length}
                                </span>{" "}
                                dari{" "}
                                <span className="font-semibold">
                                    {plants.length}
                                </span>{" "}
                                tanaman
                                {searchTerm && (
                                    <span>
                                        {" "}
                                        untuk pencarian "
                                        <span className="font-semibold">
                                            {searchTerm}
                                        </span>
                                        "
                                    </span>
                                )}
                                {selectedTag && (
                                    <span>
                                        {" "}
                                        dalam kategori "
                                        <span className="font-semibold">
                                            {selectedTag}
                                        </span>
                                        "
                                    </span>
                                )}
                            </p>
                        </div>
                    </motion.div>

                    {/* Plants Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key="grid"
                            variants={itemVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                        >
                            {filteredPlants.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredPlants.map((plant, index) => (
                                        <motion.div
                                            key={plant.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                delay: index * 0.1,
                                            }}
                                            className="group cursor-pointer"
                                            onClick={() =>
                                                handlePlantClick(plant)
                                            }
                                        >
                                            <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
                                                {/* Plant Image */}
                                                <div className="relative h-48 bg-gradient-to-br from-emerald-400 to-green-500 overflow-hidden">
                                                    {plant.thumbnail ? (
                                                        <img
                                                            src={`/storage/images/plants/${plant.thumbnail}`}
                                                            alt={plant.name}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <TreePine className="w-16 h-16 text-white/70" />
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                                </div>

                                                {/* Plant Info */}
                                                <div className="p-4">
                                                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-emerald-700 transition-colors">
                                                        {plant.name}
                                                    </h3>

                                                    {plant.species && (
                                                        <p className="text-sm text-gray-600 mb-3 italic">
                                                            {plant.species.name}
                                                        </p>
                                                    )}

                                                    {/* Tags */}
                                                    {plant.tags &&
                                                        plant.tags.length >
                                                            0 && (
                                                            <div className="flex flex-wrap gap-1 mb-3">
                                                                {plant.tags
                                                                    .slice(0, 2)
                                                                    .map(
                                                                        (
                                                                            tag
                                                                        ) => (
                                                                            <span
                                                                                key={
                                                                                    tag.id
                                                                                }
                                                                                className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium"
                                                                            >
                                                                                {
                                                                                    tag.name
                                                                                }
                                                                            </span>
                                                                        )
                                                                    )}
                                                                {plant.tags
                                                                    .length >
                                                                    2 && (
                                                                    <span className="text-xs text-gray-500">
                                                                        +
                                                                        {plant
                                                                            .tags
                                                                            .length -
                                                                            2}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}

                                                    {/* Footer */}
                                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-4 h-4" />
                                                            {formatDate(
                                                                plant.created_at ||
                                                                    ""
                                                            )}
                                                        </span>
                                                        <Eye className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                </div>
                                            </div>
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
                                            <TreePine className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                                        </motion.div>
                                        <h3 className="text-2xl font-bold text-gray-600 mb-4">
                                            Tidak Ada Tanaman
                                        </h3>
                                        <p className="text-gray-500 text-lg mb-6">
                                            {searchTerm || selectedTag
                                                ? "Tidak ada tanaman yang sesuai dengan filter yang dipilih."
                                                : "Belum ada tanaman yang terdaftar di zona ini."}
                                        </p>
                                        {(searchTerm || selectedTag) && (
                                            <Button
                                                onClick={() => {
                                                    setSearchTerm("");
                                                    setSelectedTag("");
                                                }}
                                                variant="primary"
                                                gradient
                                            >
                                                Reset Filter
                                            </Button>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
