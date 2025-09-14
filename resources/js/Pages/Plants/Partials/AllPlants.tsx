"use client";

import {
    useState,
    useEffect,
    useCallback,
    useRef,
    useMemo,
    forwardRef,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search as SearchIcon,
    Loader2,
    RefreshCw,
    Leaf,
    TrendingUp,
    Filter as FilterIcon,
    X,
    Settings2,
} from "lucide-react";
import type { Plant, Zone } from "@/types";
import Button from "@/Components/Button/Button";
import Search from "@/Components/Search/Search";
import Filter from "@/Components/Filter/Filter";
import PlantCard from "./PlantCard";

interface AllPlantsProps {
    plants: Plant[];
    zones?: Zone[] | null;
}

interface PaginationData {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    has_more: boolean;
}

interface FilterOptions {
    zones: Array<{ id: number; name: string }>;
    tags: Array<{ id: number; name: string }>;
    kingdoms: Array<{ id: number; name: string }>;
    families: Array<{ id: number; name: string }>;
    genera: Array<{ id: number; name: string }>;
    species: Array<{ id: number; name: string }>;
}

const AllPlants = forwardRef<HTMLElement, AllPlantsProps>(
    ({ plants: initialPlants, zones = [] }, ref) => {
        const [plants, setPlants] = useState<Plant[]>(initialPlants);
        const [loading, setLoading] = useState(false);
        const [loadingMore, setLoadingMore] = useState(false);
        const [error, setError] = useState<string | null>(null);
        const [pagination, setPagination] = useState<PaginationData>({
            current_page: 1,
            last_page: Math.ceil(initialPlants.length / 15),
            per_page: 15,
            total: initialPlants.length,
            has_more: initialPlants.length > 15,
        });

        // Filter and Search States
        const [searchQuery, setSearchQuery] = useState("");
        const [filterValues, setFilterValues] = useState<Record<string, any>>(
            {}
        );
        const [filterOptions, setFilterOptions] =
            useState<FilterOptions | null>(null);
        const [showFilter, setShowFilter] = useState(false);
        const [debouncedSearch, setDebouncedSearch] = useState("");

        const isFilteredRef = useRef(false);
        const searchTimeoutRef = useRef<NodeJS.Timeout>();

        // Memoized values
        const hasActiveFilters = useMemo(() => {
            return Boolean(
                searchQuery ||
                    Object.keys(filterValues).some((key) => {
                        const value = filterValues[key];
                        if (Array.isArray(value)) return value.length > 0;
                        return (
                            value !== undefined &&
                            value !== null &&
                            value !== ""
                        );
                    })
            );
        }, [searchQuery, filterValues]);

        const validPlants = useMemo(() => {
            return plants.filter((plant) => plant && plant.id);
        }, [plants]);

        // Load filter options on mount
        useEffect(() => {
            loadFilterOptions();
        }, []);

        // Debounced search
        useEffect(() => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }

            searchTimeoutRef.current = setTimeout(() => {
                setDebouncedSearch(searchQuery.trim());
            }, 500);

            return () => {
                if (searchTimeoutRef.current) {
                    clearTimeout(searchTimeoutRef.current);
                }
            };
        }, [searchQuery]);

        // Load filter options
        const loadFilterOptions = async () => {
            try {
                const response = await fetch("/api/plants/filter-options", {
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                });

                if (response.ok) {
                    const result = await response.json();
                    if (result.success) {
                        setFilterOptions(result.data);
                    }
                }
            } catch (error) {
                console.error("Failed to load filter options:", error);
            }
        };

        const loadPlants = useCallback(
            async (page = 1, append = false) => {
                setError(null);
                if (append) {
                    setLoadingMore(true);
                } else {
                    setLoading(true);
                }

                try {
                    const params = new URLSearchParams({
                        page: page.toString(),
                        per_page: "15",
                    });

                    if (debouncedSearch) {
                        params.append("search", debouncedSearch);
                    }

                    // Add filter parameters
                    Object.entries(filterValues).forEach(([key, value]) => {
                        if (
                            value !== undefined &&
                            value !== null &&
                            value !== ""
                        ) {
                            if (Array.isArray(value) && value.length > 0) {
                                value.forEach((v) =>
                                    params.append(`${key}[]`, v.toString())
                                );
                            } else if (!Array.isArray(value)) {
                                params.append(key, value.toString());
                            }
                        }
                    });

                    const response = await fetch(`/api/plants?${params}`, {
                        method: "GET",
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                            "X-Requested-With": "XMLHttpRequest",
                        },
                    });

                    if (!response.ok) {
                        throw new Error(
                            `HTTP error! status: ${response.status}`
                        );
                    }

                    const result = await response.json();
                    if (!result.success) {
                        throw new Error(
                            result.message || "Failed to load plants"
                        );
                    }

                    const newPlants = result.data || [];

                    if (append) {
                        setPlants((prev) => [...prev, ...newPlants]);
                    } else {
                        setPlants(newPlants);
                        isFilteredRef.current = Boolean(
                            debouncedSearch || hasActiveFilters
                        );
                    }

                    setPagination({
                        current_page: result.pagination?.current_page || 1,
                        last_page: result.pagination?.last_page || 1,
                        per_page: result.pagination?.per_page || 15,
                        total: result.pagination?.total || 0,
                        has_more: result.pagination?.has_more || false,
                    });
                } catch (error) {
                    console.error("Failed to load plants:", error);
                    const errorMessage =
                        error instanceof Error
                            ? error.message
                            : "Unknown error";
                    setError(`Gagal memuat data: ${errorMessage}`);

                    if (!append) {
                        setPlants([]);
                        setPagination({
                            current_page: 1,
                            last_page: 1,
                            per_page: 15,
                            total: 0,
                            has_more: false,
                        });
                    }
                } finally {
                    setLoading(false);
                    setLoadingMore(false);
                }
            },
            [debouncedSearch, filterValues, hasActiveFilters]
        );

        const resetToInitial = useCallback(() => {
            setPlants(initialPlants);
            setPagination({
                current_page: 1,
                last_page: Math.ceil(initialPlants.length / 15),
                per_page: 15,
                total: initialPlants.length,
                has_more: initialPlants.length > 15,
            });
            isFilteredRef.current = false;
            setError(null);
        }, [initialPlants]);

        const loadMore = useCallback(() => {
            if (pagination.has_more && !loadingMore && !loading) {
                loadPlants(pagination.current_page + 1, true);
            }
        }, [
            pagination.has_more,
            pagination.current_page,
            loadingMore,
            loading,
            loadPlants,
        ]);

        const handleResetFilters = useCallback(() => {
            setSearchQuery("");
            setFilterValues({});
            setDebouncedSearch("");
            setError(null);
            setShowFilter(false);
        }, []);

        const handleSearch = useCallback((query: string) => {
            setSearchQuery(query);
        }, []);

        const handleFilterChange = useCallback((key: string, value: any) => {
            setFilterValues((prev) => ({
                ...prev,
                [key]: value,
            }));
        }, []);

        const handleFilterApply = useCallback(() => {
            loadPlants(1, false);
            setShowFilter(false);
        }, [loadPlants]);

        const handleFilterReset = useCallback(() => {
            setFilterValues({});
        }, []);

        useEffect(() => {
            const hasFilters = debouncedSearch || hasActiveFilters;

            if (hasFilters) {
                loadPlants(1, false);
            } else if (isFilteredRef.current) {
                resetToInitial();
            }
        }, [debouncedSearch, hasActiveFilters, loadPlants, resetToInitial]);

        // Memoized animation variants
        const containerVariants = useMemo(
            () => ({
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        duration: 0.3,
                        staggerChildren: 0.05,
                    },
                },
            }),
            []
        );

        const itemVariants = useMemo(
            () => ({
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.3,
                    },
                },
            }),
            []
        );

        // Prepare filter groups for Filter component
        const filterGroups = useMemo(() => {
            if (!filterOptions) return [];

            return [
                {
                    key: "zone",
                    label: "Zona Taman",
                    type: "multiselect" as const,
                    options: filterOptions.zones.map((zone) => ({
                        value: zone.id,
                        label: zone.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
                {
                    key: "tags",
                    label: "Tags",
                    type: "multiselect" as const,
                    options: filterOptions.tags.map((tag) => ({
                        value: tag.id,
                        label: tag.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
                {
                    key: "kingdom",
                    label: "Kingdom",
                    type: "select" as const,
                    options: filterOptions.kingdoms.map((kingdom) => ({
                        value: kingdom.id,
                        label: kingdom.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
                {
                    key: "family",
                    label: "Family",
                    type: "select" as const,
                    options: filterOptions.families.map((family) => ({
                        value: family.id,
                        label: family.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
                {
                    key: "genus",
                    label: "Genus",
                    type: "select" as const,
                    options: filterOptions.genera.map((genus) => ({
                        value: genus.id,
                        label: genus.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
                {
                    key: "species",
                    label: "Species",
                    type: "multiselect" as const,
                    options: filterOptions.species.map((species) => ({
                        value: species.id,
                        label: species.name,
                    })),
                    searchable: true,
                    collapsible: true,
                },
            ];
        }, [filterOptions]);

        return (
            <motion.section
                ref={ref}
                id="all-plants"
                className="py-20 bg-gradient-to-b from-green-50/20 via-white to-emerald-50/30 min-h-screen"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <motion.div
                        className="text-center mb-16"
                        variants={itemVariants}
                    >
                        <motion.div
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-green-100/80 backdrop-blur-sm text-emerald-800 font-semibold px-6 py-3 rounded-full mb-6 shadow-lg border border-emerald-200/50"
                            whileHover={{ scale: 1.05, y: -2 }}
                        >
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{
                                    duration: 3,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "linear",
                                }}
                            >
                                <Leaf className="w-5 h-5 text-emerald-600" />
                            </motion.div>
                            <span>Koleksi Lengkap</span>
                            <div className="bg-emerald-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                                {pagination.total}+
                            </div>
                        </motion.div>

                        <motion.h2
                            className="text-5xl md:text-6xl font-serif font-bold text-emerald-900 mb-4"
                            variants={itemVariants}
                        >
                            Semua{" "}
                            <span className="relative inline-block">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                                    Tanaman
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

                        <motion.p
                            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            variants={itemVariants}
                        >
                            Jelajahi koleksi lengkap tanaman obat dengan
                            berbagai filter dan pencarian yang mudah
                        </motion.p>
                    </motion.div>

                    {/* Search and Filter Controls */}
                    <motion.div
                        className="mb-12 space-y-6"
                        variants={itemVariants}
                    >
                        {/* Search Bar */}
                        <div className="w-full">
                            <Search
                                value={searchQuery}
                                onSearch={handleSearch}
                                onClear={() => setSearchQuery("")}
                                placeholder="Cari tanaman berdasarkan nama, nama ilmiah, zona, atau deskripsi..."
                                disabled={loading}
                                showSuggestions={true}
                                type="plants"
                                className="w-full"
                            />
                        </div>

                        {/* Filter Toggle and Controls */}
                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Button
                                    onClick={() => setShowFilter(!showFilter)}
                                    variant={showFilter ? "primary" : "ghost"}
                                    size="lg"
                                    leftIcon={
                                        <FilterIcon className="w-5 h-5" />
                                    }
                                    className={`
                                        ${
                                            showFilter
                                                ? "bg-emerald-500 text-white"
                                                : "bg-white/80 border-2 border-emerald-200 hover:border-emerald-300"
                                        }
                                    `}
                                    badge={
                                        hasActiveFilters ? (
                                            <div className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                                                •
                                            </div>
                                        ) : undefined
                                    }
                                    animateOnHover
                                    tooltip="Toggle filters"
                                    tooltipPosition="top"
                                >
                                    {showFilter
                                        ? "Hide Filters"
                                        : "Show Filters"}
                                </Button>

                                {hasActiveFilters && (
                                    <Button
                                        onClick={handleResetFilters}
                                        variant="ghost"
                                        size="md"
                                        leftIcon={
                                            <RefreshCw className="w-4 h-4" />
                                        }
                                        className="text-gray-500 hover:text-emerald-600"
                                        tooltip="Reset all filters"
                                        tooltipPosition="top"
                                    >
                                        Reset All
                                    </Button>
                                )}
                            </div>

                            {/* Results Count */}
                            <div className="text-sm text-gray-600">
                                {loading ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Searching...</span>
                                    </div>
                                ) : (
                                    <span>
                                        Showing <strong>{plants.length}</strong>{" "}
                                        of <strong>{pagination.total}</strong>{" "}
                                        plants
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Filter Panel */}
                        <AnimatePresence>
                            {showFilter && filterOptions && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Filter
                                        groups={filterGroups}
                                        values={filterValues}
                                        onChange={handleFilterChange}
                                        onReset={handleFilterReset}
                                        onApply={handleFilterApply}
                                        showApplyButton={true}
                                        showResetButton={true}
                                        collapsible={false}
                                        className="w-full"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                        <motion.div
                            className="mb-8 p-4 bg-emerald-50 rounded-xl border border-emerald-200"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <Settings2 className="w-5 h-5 text-emerald-600" />
                                <span className="font-semibold text-emerald-800">
                                    Active Filters:
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {searchQuery && (
                                    <div className="bg-white border border-emerald-200 rounded-lg px-3 py-1.5 flex items-center gap-2">
                                        <SearchIcon className="w-4 h-4 text-emerald-600" />
                                        <span className="text-sm text-gray-700">
                                            "{searchQuery}"
                                        </span>
                                        <button
                                            onClick={() => setSearchQuery("")}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                                {/* Add other active filters display here */}
                            </div>
                        </motion.div>
                    )}

                    {/* Error State */}
                    {error && (
                        <motion.div
                            className="mb-8 p-6 bg-red-50 border border-red-200 rounded-xl"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <p className="text-red-600 mb-3">{error}</p>
                            <Button
                                onClick={() => loadPlants(1, false)}
                                variant="danger"
                                size="sm"
                                leftIcon={<RefreshCw className="w-4 h-4" />}
                            >
                                Try Again
                            </Button>
                        </motion.div>
                    )}

                    {/* Loading State */}
                    <AnimatePresence>
                        {loading && (
                            <motion.div
                                className="flex justify-center items-center py-20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="flex items-center gap-3 text-emerald-600">
                                    <Loader2 className="w-8 h-8 animate-spin" />
                                    <span className="text-lg font-medium">
                                        Loading plants...
                                    </span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Plants Grid */}
                    {!loading && validPlants.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {validPlants.map((plant, index) => (
                                <motion.div
                                    key={`${plant.id}-${index}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.3,
                                        delay: index * 0.05,
                                    }}
                                >
                                    <PlantCard plant={plant} index={index} />
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Load More Button */}
                    {!loading && pagination.has_more && plants.length > 0 && (
                        <motion.div
                            className="text-center mt-16"
                            variants={itemVariants}
                        >
                            <Button
                                onClick={loadMore}
                                variant="primary"
                                size="lg"
                                leftIcon={<TrendingUp className="w-5 h-5" />}
                                loading={loadingMore}
                                loadingText="Loading..."
                                gradient
                                shadow
                                animateOnHover
                                className="px-12 py-4"
                                badge={
                                    <div className="bg-white/20 text-xs px-2 py-1 rounded-full">
                                        +
                                        {Math.min(
                                            15,
                                            pagination.total - plants.length
                                        )}
                                    </div>
                                }
                                badgePosition="top-right"
                            >
                                Load More Plants
                            </Button>
                        </motion.div>
                    )}

                    {/* No Results */}
                    {!loading && validPlants.length === 0 && !error && (
                        <motion.div
                            className="text-center py-20"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="w-32 h-32 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <SearchIcon className="w-16 h-16 text-emerald-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                No Plants Found
                            </h3>
                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                {hasActiveFilters
                                    ? "Try adjusting your search criteria or filters"
                                    : "No plant data available at the moment"}
                            </p>
                            {hasActiveFilters && (
                                <Button
                                    onClick={handleResetFilters}
                                    variant="primary"
                                    size="lg"
                                    leftIcon={<RefreshCw className="w-5 h-5" />}
                                    gradient
                                    animateOnHover
                                >
                                    Reset Search
                                </Button>
                            )}
                        </motion.div>
                    )}
                </div>
            </motion.section>
        );
    }
);

AllPlants.displayName = "AllPlants";

export default AllPlants;
