import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@inertiajs/react";
import {
    Search,
    Filter,
    Calendar,
    Clock,
    ArrowRight,
    Users,
    X,
    TrendingUp,
    Sparkles,
    Award,
    Eye,
    Zap,
    Tag as TagIcon,
    Grid3X3,
    CheckCircle,
} from "lucide-react";
import { Category, Event } from "@/types";
import { formatDate, formatTime, getDaysUntil } from "@/lib/utils";

// Import custom components
import TextInput from "@/Components/Input/Text";
import SelectInput from "@/Components/Input/Select";
import Button from "@/Components/Button/Button";

interface AllEventsProps {
    events: Event[];
    categories: Category[];
    filterOptions?: {
        categories: Array<{ id: number; name: string }>;
        tags: Array<{ id: number; name: string }>;
        statuses: Array<{ value: string; label: string }>;
    };
    searchQuery: string;
    selectedCategory: string;
    selectedTags: string[];
    selectedStatus: string;
    searchStats?: {
        total: number;
        has_filters: boolean;
    };
    onSearchChange: (query: string) => void;
    onCategoryChange: (category: string) => void;
    onTagsChange: (tags: string[]) => void;
    onStatusChange: (status: string) => void;
    onClearFilters: () => void;
}

export default function AllEvents({
    events,
    categories,
    filterOptions = { categories: [], tags: [], statuses: [] },
    searchQuery,
    selectedCategory,
    selectedTags,
    selectedStatus,
    searchStats,
    onSearchChange,
    onCategoryChange,
    onTagsChange,
    onStatusChange,
    onClearFilters,
}: AllEventsProps) {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

    const isUpcoming = (date: string) => {
        return new Date(date) >= new Date();
    };

    const getUrgencyColor = (date: string) => {
        const eventDate = new Date(date);
        const now = new Date();
        const diffTime = eventDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return "bg-gray-500";
        if (diffDays <= 3) return "bg-red-500";
        if (diffDays <= 7) return "bg-orange-500";
        return "bg-emerald-500";
    };

    // Handle tag selection
    const handleTagToggle = (tagId: string) => {
        const newTags = selectedTags.includes(tagId)
            ? selectedTags.filter((id) => id !== tagId)
            : [...selectedTags, tagId];
        onTagsChange(newTags);
    };

    // Prepare options for SelectInput
    const categoryOptions = [
        { value: "", label: "Semua Kategori" },
        ...filterOptions.categories.map((category) => ({
            value: category.id.toString(),
            label: category.name,
        })),
    ];

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
            },
        },
    };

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

    const hasActiveFilters =
        searchQuery ||
        selectedCategory ||
        selectedTags.length > 0 ||
        selectedStatus !== "all";

    return (
        <motion.section
            id="all-events"
            className="py-20 bg-gradient-to-b from-green-50/20 via-emerald-50/30 to-white relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute top-20 right-16 w-40 h-40 bg-emerald-200/15 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.15, 0.35, 0.15],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-32 left-12 w-28 h-28 bg-green-200/20 rounded-full blur-2xl"
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />

                {/* Floating icons */}
                <motion.div
                    className="absolute top-32 left-20"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 15, 0],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Search className="w-14 h-14 text-emerald-300/25" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 right-24"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.25, 0.5, 0.25],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <Filter className="w-12 h-12 text-green-300/35" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-8"
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Zap className="w-10 h-10 text-emerald-300/30" />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-green-100/80 backdrop-blur-sm text-emerald-800 font-semibold px-6 py-3 rounded-full mb-6 shadow-lg border border-emerald-200/50"
                        whileHover={{ scale: 1.05, y: -2 }}
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 180, 360],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Award className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span>Koleksi Lengkap</span>
                        <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                        </motion.div>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h2
                        className="text-5xl md:text-6xl font-serif font-bold text-emerald-900 mb-4"
                        variants={itemVariants}
                    >
                        Semua{" "}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                                Event
                            </span>
                            <motion.div
                                className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/60 to-green-400/60 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        variants={itemVariants}
                    >
                        Jelajahi koleksi lengkap event dan workshop yang pernah
                        dan akan diselenggarakan untuk menginspirasi perjalanan
                        Anda
                    </motion.p>
                </motion.div>

                {/* Filters */}
                <motion.div className="mb-12" variants={itemVariants}>
                    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border border-emerald-100/50 p-8">
                        <div className="space-y-6">
                            {/* Basic Filters Row */}
                            <div className="flex flex-col lg:flex-row gap-6">
                                {/* Search Input - Using custom TextInput */}
                                <div className="flex-1">
                                    <TextInput
                                        name="search"
                                        placeholder="Cari event berdasarkan judul atau deskripsi..."
                                        value={searchQuery}
                                        onChange={(e) =>
                                            onSearchChange(e.target.value)
                                        }
                                        icon={<Search className="w-5 h-5" />}
                                        iconPosition="left"
                                        clearable={true}
                                        size="lg"
                                        className="w-full"
                                    />
                                </div>

                                {/* Category Filter - Using custom SelectInput */}
                                <div className="lg:w-80">
                                    <SelectInput
                                        name="category"
                                        value={selectedCategory}
                                        onChange={(value) =>
                                            onCategoryChange(
                                                String(value || "")
                                            )
                                        }
                                        options={categoryOptions}
                                        placeholder="Semua Kategori"
                                        size="lg"
                                        clearable={true}
                                        searchable={false}
                                    />
                                </div>

                                {/* Advanced Filter Button - Using custom Button */}
                                <Button
                                    onClick={() =>
                                        setShowAdvancedFilters(
                                            !showAdvancedFilters
                                        )
                                    }
                                    variant={
                                        showAdvancedFilters ||
                                        selectedTags.length > 0 ||
                                        selectedStatus !== "all"
                                            ? "primary"
                                            : "secondary"
                                    }
                                    size="lg"
                                    leftIcon={<Filter className="w-5 h-5" />}
                                    badge={
                                        selectedTags.length > 0 ||
                                        selectedStatus !== "all" ? (
                                            <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                                                {selectedTags.length +
                                                    (selectedStatus !== "all"
                                                        ? 1
                                                        : 0)}
                                            </span>
                                        ) : undefined
                                    }
                                    className="whitespace-nowrap"
                                    gradient={true}
                                >
                                    Advanced
                                </Button>
                            </div>

                            {/* Advanced Filters */}
                            <AnimatePresence>
                                {showAdvancedFilters && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="border-t border-emerald-100 pt-6 space-y-6 relative z-30"
                                    >
                                        {/* Status Filter */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                                Status Event
                                            </label>
                                            <div className="flex flex-wrap gap-3">
                                                {filterOptions.statuses.map(
                                                    (status) => (
                                                        <Button
                                                            key={status.value}
                                                            onClick={() =>
                                                                onStatusChange(
                                                                    status.value
                                                                )
                                                            }
                                                            variant={
                                                                selectedStatus ===
                                                                status.value
                                                                    ? "primary"
                                                                    : "secondary"
                                                            }
                                                            size="sm"
                                                            rightIcon={
                                                                selectedStatus ===
                                                                status.value ? (
                                                                    <CheckCircle className="w-4 h-4" />
                                                                ) : undefined
                                                            }
                                                            gradient={
                                                                selectedStatus ===
                                                                status.value
                                                            }
                                                        >
                                                            {status.label}
                                                        </Button>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        {/* Tags Filter */}
                                        {filterOptions.tags.length > 0 && (
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                                    Tags ({selectedTags.length}{" "}
                                                    selected)
                                                </label>
                                                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-2">
                                                    {filterOptions.tags.map(
                                                        (tag) => (
                                                            <Button
                                                                key={tag.id}
                                                                onClick={() =>
                                                                    handleTagToggle(
                                                                        tag.id.toString()
                                                                    )
                                                                }
                                                                variant={
                                                                    selectedTags.includes(
                                                                        tag.id.toString()
                                                                    )
                                                                        ? "primary"
                                                                        : "ghost"
                                                                }
                                                                size="xs"
                                                                leftIcon={
                                                                    <TagIcon className="w-4 h-4" />
                                                                }
                                                                rightIcon={
                                                                    selectedTags.includes(
                                                                        tag.id.toString()
                                                                    ) ? (
                                                                        <CheckCircle className="w-4 h-4" />
                                                                    ) : undefined
                                                                }
                                                                className={`
                                                                ${
                                                                    selectedTags.includes(
                                                                        tag.id.toString()
                                                                    )
                                                                        ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md"
                                                                        : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                                                                }
                                                            `}
                                                                gradient={selectedTags.includes(
                                                                    tag.id.toString()
                                                                )}
                                                            >
                                                                {tag.name}
                                                            </Button>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Search Stats & Clear Filters */}
                            {(searchStats || hasActiveFilters) && (
                                <div className="flex items-center justify-between text-sm bg-gray-50 rounded-xl p-4">
                                    <div className="flex items-center gap-4">
                                        {searchStats && (
                                            <span className="text-gray-600">
                                                Showing{" "}
                                                <span className="font-semibold text-emerald-600">
                                                    {searchStats.total}
                                                </span>{" "}
                                                events
                                            </span>
                                        )}
                                        {hasActiveFilters && (
                                            <span className="flex items-center gap-1 text-emerald-600">
                                                <Filter className="w-4 h-4" />
                                                Filters applied
                                            </span>
                                        )}
                                    </div>

                                    {hasActiveFilters && (
                                        <Button
                                            onClick={onClearFilters}
                                            variant="ghost"
                                            size="sm"
                                            leftIcon={<X className="w-4 h-4" />}
                                            className="text-gray-500 hover:text-red-600"
                                        >
                                            Clear all filters
                                        </Button>
                                    )}
                                </div>
                            )}

                            {/* Active Filters Display */}
                            <AnimatePresence>
                                {(searchQuery ||
                                    selectedCategory ||
                                    selectedTags.length > 0 ||
                                    selectedStatus !== "all") && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex flex-wrap gap-3"
                                    >
                                        {searchQuery && (
                                            <motion.span
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium border border-emerald-200/50"
                                            >
                                                <Search className="w-3 h-3" />
                                                Search: "{searchQuery}"
                                                <Button
                                                    onClick={() =>
                                                        onSearchChange("")
                                                    }
                                                    variant="ghost"
                                                    size="xs"
                                                    className="hover:bg-emerald-200/50 rounded-full p-1 ml-1 h-5 w-5 min-w-5"
                                                >
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </motion.span>
                                        )}
                                        {selectedCategory && (
                                            <motion.span
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-200/50"
                                            >
                                                <Grid3X3 className="w-3 h-3" />
                                                Category:{" "}
                                                {
                                                    filterOptions.categories.find(
                                                        (c) =>
                                                            c.id.toString() ===
                                                            selectedCategory
                                                    )?.name
                                                }
                                                <Button
                                                    onClick={() =>
                                                        onCategoryChange("")
                                                    }
                                                    variant="ghost"
                                                    size="xs"
                                                    className="hover:bg-blue-200/50 rounded-full p-1 ml-1 h-5 w-5 min-w-5"
                                                >
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </motion.span>
                                        )}
                                        {selectedStatus !== "all" && (
                                            <motion.span
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium border border-purple-200/50"
                                            >
                                                <Calendar className="w-3 h-3" />
                                                Status:{" "}
                                                {
                                                    filterOptions.statuses.find(
                                                        (s) =>
                                                            s.value ===
                                                            selectedStatus
                                                    )?.label
                                                }
                                                <Button
                                                    onClick={() =>
                                                        onStatusChange("all")
                                                    }
                                                    variant="ghost"
                                                    size="xs"
                                                    className="hover:bg-purple-200/50 rounded-full p-1 ml-1 h-5 w-5 min-w-5"
                                                >
                                                    <X className="w-3 h-3" />
                                                </Button>
                                            </motion.span>
                                        )}
                                        {selectedTags.length > 0 &&
                                            selectedTags.map((tagId) => {
                                                const tag =
                                                    filterOptions.tags.find(
                                                        (t) =>
                                                            t.id.toString() ===
                                                            tagId
                                                    );
                                                return tag ? (
                                                    <motion.span
                                                        key={tagId}
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        exit={{ scale: 0 }}
                                                        className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200/50"
                                                    >
                                                        <TagIcon className="w-3 h-3" />
                                                        {tag.name}
                                                        <Button
                                                            onClick={() =>
                                                                handleTagToggle(
                                                                    tagId
                                                                )
                                                            }
                                                            variant="ghost"
                                                            size="xs"
                                                            className="hover:bg-orange-200/50 rounded-full p-1 ml-1 h-5 w-5 min-w-5"
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </Button>
                                                    </motion.span>
                                                ) : null;
                                            })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>

                {/* Events Display */}
                <AnimatePresence mode="wait">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {events.map((event, index) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.05,
                                }}
                                viewport={{ once: true }}
                                className="group"
                                onMouseEnter={() => setHoveredCard(event.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <Link href={`/events/${event.slug}`}>
                                    <motion.div
                                        className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-100/50 group-hover:border-emerald-300/50"
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        {/* Image Container */}
                                        <div className="relative aspect-[16/10] overflow-hidden">
                                            {/* Status Badge */}
                                            <div className="absolute top-4 left-4 z-20">
                                                <motion.span
                                                    className={`${
                                                        isUpcoming(event.date)
                                                            ? getUrgencyColor(
                                                                  event.date
                                                              )
                                                            : "bg-gray-500"
                                                    } text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg`}
                                                    whileHover={{ scale: 1.05 }}
                                                >
                                                    {isUpcoming(event.date)
                                                        ? getDaysUntil(
                                                              event.date
                                                          )
                                                        : "Berakhir"}
                                                </motion.span>
                                            </div>

                                            {/* Trending Badge */}
                                            {isUpcoming(event.date) && (
                                                <motion.div
                                                    className="absolute top-4 right-4 z-20"
                                                    animate={{
                                                        rotate: [0, 5, -5, 0],
                                                    }}
                                                    transition={{
                                                        duration: 3,
                                                        repeat: Infinity,
                                                    }}
                                                >
                                                    <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                                                        <TrendingUp className="w-3 h-3" />
                                                        Hot
                                                    </div>
                                                </motion.div>
                                            )}

                                            {/* Image */}
                                            <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-green-100 relative">
                                                {event.thumbnail ? (
                                                    <img
                                                        src={`/storage/images/events/${event.thumbnail}`}
                                                        alt={event.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Calendar className="w-16 h-16 text-emerald-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            {/* Hover Content Overlay */}
                                            <motion.div
                                                className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                initial={{ y: 20 }}
                                                whileHover={{ y: 0 }}
                                            >
                                                <div className="text-white">
                                                    <div className="flex items-center gap-2 text-sm mb-2">
                                                        <Eye className="w-4 h-4" />
                                                        <span>
                                                            Lihat Detail
                                                        </span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            {/* Categories */}
                                            {event.tags &&
                                                event.tags.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mb-3">
                                                        {event.tags
                                                            .slice(0, 2)
                                                            .map(
                                                                (
                                                                    tag,
                                                                    index
                                                                ) => (
                                                                    <motion.span
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium border border-emerald-200/50"
                                                                        whileHover={{
                                                                            scale: 1.05,
                                                                        }}
                                                                    >
                                                                        {
                                                                            tag.name
                                                                        }
                                                                    </motion.span>
                                                                )
                                                            )}
                                                        {event.tags.length >
                                                            2 && (
                                                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                                                                +
                                                                {event.tags
                                                                    .length -
                                                                    2}{" "}
                                                                {event.tags
                                                                    .length -
                                                                    2 ===
                                                                1
                                                                    ? "tag"
                                                                    : "tags"}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                            {/* Title */}
                                            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors duration-300">
                                                {event.title}
                                            </h3>

                                            {/* Date & Time */}
                                            <div className="space-y-2 mb-4">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <Calendar className="w-4 h-4 text-emerald-500" />
                                                    <span className="text-sm font-medium">
                                                        {formatDate(event.date)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <Clock className="w-4 h-4 text-emerald-500" />
                                                    <span className="text-sm font-medium">
                                                        {formatTime(event.time)}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Excerpt */}
                                            {event.excerpt && (
                                                <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                                                    {event.excerpt}
                                                </p>
                                            )}

                                            {/* Footer */}
                                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                <motion.div
                                                    className="flex items-center gap-2 text-emerald-600 font-medium text-sm"
                                                    whileHover={{ x: 5 }}
                                                >
                                                    <span>Lihat Detail</span>
                                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </motion.div>

                                                {event.comments &&
                                                    event.comments.length >
                                                        0 && (
                                                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                                                            <Users className="w-4 h-4" />
                                                            <span>
                                                                {
                                                                    event
                                                                        .comments
                                                                        .length
                                                                }
                                                            </span>
                                                        </div>
                                                    )}
                                            </div>
                                        </div>

                                        {/* Hover Effect Overlay */}
                                        <AnimatePresence>
                                            {hoveredCard === event.id && (
                                                <motion.div
                                                    className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 pointer-events-none"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{
                                                        duration: 0.3,
                                                    }}
                                                />
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Empty State */}
                {events.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center py-20"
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
                                className="mb-8"
                            >
                                <div className="relative">
                                    <Calendar className="w-24 h-24 text-emerald-300 mx-auto" />
                                    <motion.div
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                        }}
                                    >
                                        <X className="w-3 h-3 text-white" />
                                    </motion.div>
                                </div>
                            </motion.div>
                            <h3 className="text-3xl font-bold text-gray-600 mb-4">
                                Tidak Ada Event Ditemukan
                            </h3>
                            <p className="text-gray-500 mb-8 leading-relaxed">
                                Coba ubah filter pencarian atau kata kunci Anda
                                untuk menemukan event yang sesuai
                            </p>
                            <Button
                                onClick={onClearFilters}
                                variant="primary"
                                size="lg"
                                rightIcon={
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                    >
                                        <Sparkles className="w-4 h-4" />
                                    </motion.div>
                                }
                                gradient={true}
                                className="shadow-lg hover:shadow-xl"
                            >
                                Reset Semua Filter
                            </Button>
                        </div>
                    </motion.div>
                )}

                {/* Results Count */}
                {events.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-emerald-100/50">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Eye className="w-5 h-5 text-emerald-600" />
                            </motion.div>
                            <p className="text-gray-700 font-medium">
                                Menampilkan{" "}
                                <span className="text-emerald-600 font-bold">
                                    {events.length}
                                </span>{" "}
                                event
                                {hasActiveFilters && (
                                    <span className="text-gray-500">
                                        {" "}
                                        yang sesuai dengan filter
                                    </span>
                                )}
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.section>
    );
}
