import { useState, useCallback, useMemo } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { Pagination, PerPageSelector } from "@/Components/Pagination";
import { NoDataState, EmptyState, ErrorState } from "@/Components/State";
import { Plant, Tag } from "@/types";
import {
    Leaf,
    Plus,
    Eye,
    Edit,
    Trash2,
    Search as SearchIcon,
    X,
    Filter as FilterIcon,
} from "lucide-react";
import { PaginationData } from "@/Components/Pagination/types";
import Header from "@/Components/Header/Header";
import { TableAction, TableColumn } from "@/Components/Table/types";
import { Table } from "@/Components/Table";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Modal } from "@/Components/Modal";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/Components/Button";
import { Search } from "@/Components/Search";
import { Filter } from "@/Components/Filter";
import { FilterGroup } from "@/Components/Filter/types";

interface PlantsIndexProps {
    plants?: PaginationData<Plant>;
    filters?: {
        search?: string;
        per_page?: number;
        tags?: string[];
        species?: string;
        kingdom?: string;
        family?: string;
        genus?: string;
        zone?: string;
        status?: string;
    };
    filterOptions?: {
        species: Array<{ id: number; name: string; count?: number }>;
        kingdoms: Array<{ id: number; name: string; count?: number }>;
        families: Array<{ id: number; name: string; count?: number }>;
        genera: Array<{ id: number; name: string; count?: number }>;
        zones: Array<{ id: number; name: string; count?: number }>;
        tags: Array<{ id: number; name: string; count?: number }>;
        statuses: Array<{ value: string; label: string; count?: number }>;
    };
    searchStats?: {
        total: number;
        current_page: number;
        per_page: number;
        has_filters: boolean;
    };
    error?: string;
}

// Enhanced columns with consistent styling
const columns: TableColumn<Plant>[] = [
    {
        key: "name",
        title: "Tanaman",
        dataIndex: "name",
        width: "30%",
        render: (name, record) => (
            <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-white" />
                    </div>
                </div>
                <div>
                    <div className="font-semibold text-gray-900">
                        {name || "Unnamed Plant"}
                    </div>
                    {record.scientific_name && (
                        <div className="text-sm text-gray-500 italic">
                            {record.scientific_name}
                        </div>
                    )}
                </div>
            </div>
        ),
    },
    {
        key: "species",
        title: "Spesies",
        dataIndex: "species",
        width: "20%",
        render: (species) => (
            <div className="text-gray-900">
                {species?.name || (
                    <span className="text-gray-400 italic">
                        Tidak ada spesies
                    </span>
                )}
            </div>
        ),
    },
    {
        key: "zone",
        title: "Zona",
        dataIndex: "zone",
        width: "15%",
        render: (zone) =>
            zone ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {zone.name}
                </span>
            ) : (
                <span className="text-gray-400 text-sm">No zone</span>
            ),
    },
    {
        key: "tags",
        title: "Tags",
        dataIndex: "tags",
        width: "35%",
        render: (tags) => (
            <div className="flex flex-wrap gap-2">
                {tags && tags.length > 0 ? (
                    tags.slice(0, 3).map((tag: Tag) => (
                        <span
                            key={tag.id}
                            className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200"
                        >
                            {tag.name}
                        </span>
                    ))
                ) : (
                    <span className="text-gray-400 italic">Tidak ada tags</span>
                )}
                {tags && tags.length > 3 && (
                    <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full border border-gray-200">
                        +{tags.length - 3} lainnya
                    </span>
                )}
            </div>
        ),
    },
];

export default function PlantsIndex({
    plants,
    filters = {},
    filterOptions = {
        species: [],
        kingdoms: [],
        families: [],
        genera: [],
        zones: [],
        tags: [],
        statuses: [],
    },
    searchStats,
    error,
}: PlantsIndexProps) {
    const plantsData = plants?.data || [];
    const plantsMeta = plants?.meta || {
        total: 0,
        current_page: 1,
        last_page: 1,
        per_page: 10,
        from: 0,
        to: 0,
        path: "",
    };
    const plantsLinks = plants?.links || [];

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    // Current filter state
    const [currentFilters, setCurrentFilters] = useState({
        search: filters.search || "",
        species: filters.species || "",
        kingdom: filters.kingdom || "",
        family: filters.family || "",
        genus: filters.genus || "",
        zone: filters.zone || "",
        status: filters.status || "",
        tags: filters.tags || [],
    });

    // Filter groups configuration
    const filterGroups: FilterGroup[] = useMemo(
        () => [
            {
                key: "species",
                label: "Spesies",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Species", value: "" },
                    ...filterOptions.species.map((species) => ({
                        label: species.name,
                        value: species.id.toString(),
                        count: species.count,
                    })),
                ],
            },
            {
                key: "kingdom",
                label: "Kingdom",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Kingdoms", value: "" },
                    ...filterOptions.kingdoms.map((kingdom) => ({
                        label: kingdom.name,
                        value: kingdom.id.toString(),
                        count: kingdom.count,
                    })),
                ],
            },
            {
                key: "family",
                label: "Family",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Families", value: "" },
                    ...filterOptions.families.map((family) => ({
                        label: family.name,
                        value: family.id.toString(),
                        count: family.count,
                    })),
                ],
            },
            {
                key: "genus",
                label: "Genus",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Genera", value: "" },
                    ...filterOptions.genera.map((genus) => ({
                        label: genus.name,
                        value: genus.id.toString(),
                        count: genus.count,
                    })),
                ],
            },
            {
                key: "zone",
                label: "Zona",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Zones", value: "" },
                    ...filterOptions.zones.map((zone) => ({
                        label: zone.name,
                        value: zone.id.toString(),
                        count: zone.count,
                    })),
                ],
            },
            {
                key: "tags",
                label: "Tags",
                type: "multiselect",
                searchable: true,
                options: filterOptions.tags.map((tag) => ({
                    label: tag.name,
                    value: tag.id.toString(),
                    count: tag.count,
                })),
            },
        ],
        [filterOptions]
    );

    // Handle search
    const handleSearch = useCallback(
        (searchValue: string) => {
            const newFilters = { ...currentFilters, search: searchValue };
            setCurrentFilters(newFilters);

            // Update URL with new filters
            router.get(route("plants.index"), newFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [currentFilters]
    );

    // Handle search clear
    const handleSearchClear = useCallback(() => {
        const newFilters = { ...currentFilters, search: "" };
        setCurrentFilters(newFilters);

        router.get(route("plants.index"), newFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [currentFilters]);

    // Handle filter change
    const handleFilterChange = useCallback(
        (key: string, value: any) => {
            const newFilters = { ...currentFilters, [key]: value };
            setCurrentFilters(newFilters);
        },
        [currentFilters]
    );

    // Apply filters
    const handleApplyFilters = useCallback(() => {
        router.get(route("plants.index"), currentFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
        setShowFilters(false);
    }, [currentFilters]);

    // Reset filters
    const handleResetFilters = useCallback(() => {
        const resetFilters = {
            search: "",
            species: "",
            kingdom: "",
            family: "",
            genus: "",
            zone: "",
            status: "",
            tags: [],
        };
        setCurrentFilters(resetFilters);

        router.get(
            route("plants.index"),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    }, []);

    // Handler ketika tombol delete ditekan
    const handleDeleteClick = (plant: Plant) => {
        setSelectedPlant(plant);
        setDeleteModalOpen(true);
    };

    // Handler submit delete
    const handleDeletePlant = () => {
        if (!selectedPlant) return;

        setIsDeleting(true);

        router.delete(route("plants.destroy", selectedPlant.id), {
            onSuccess: () => {
                setIsDeleting(false);
                setDeleteModalOpen(false);
                setSelectedPlant(null);
                toast.success("Tanaman berhasil dihapus!");
            },
            onError: (errors) => {
                setIsDeleting(false);
                const errorMessage = Object.values(errors).flat().join(", ");
                toast.error(errorMessage || "Gagal menghapus tanaman!");
            },
            preserveScroll: true,
            preserveState: true,
        });
    };

    // Error state jika ada error dari server
    if (error) {
        return (
            <AuthenticatedLayout title="Plants">
                <Head title="Plants" />
                <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Gagal Memuat Data Tanaman"
                            description={error}
                            retryAction={() => window.location.reload()}
                            retryText="Coba Lagi"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    // Error state jika data tidak valid
    if (!plants) {
        return (
            <AuthenticatedLayout title="Plants">
                <Head title="Plants" />
                <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Data Tidak Tersedia"
                            description="Terjadi kesalahan saat memuat data tanaman"
                            retryAction={() => window.location.reload()}
                            retryText="Coba Lagi"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    const actions: TableAction<Plant>[] = [
        {
            key: "view",
            label: "Lihat Detail",
            icon: <Eye className="w-4 h-4" />,
            href: (record) => route("plants.show", record.id),
            variant: "primary",
        },
        {
            key: "edit",
            label: "Edit Tanaman",
            icon: <Edit className="w-4 h-4" />,
            href: (record) => route("plants.edit", record.id),
            variant: "secondary",
        },
        {
            key: "delete",
            label: "Hapus Tanaman",
            icon: <Trash2 className="w-4 h-4" />,
            variant: "danger",
            onClick: handleDeleteClick,
        },
    ];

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

    return (
        <AuthenticatedLayout title="Plants">
            <Head title="Plants Management" />

            <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Dashboard",
                                href: route("dashboard"),
                            },
                            {
                                label: "Plants Management",
                            },
                        ]}
                    />

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
                        {/* Page Header */}
                        <motion.div variants={itemVariants}>
                            <Header
                                title="Plants Management"
                                description="Kelola semua data tanaman obat di Taman Husada dengan mudah dan efisien"
                                icon={<Leaf className="w-full h-full" />}
                                actions={[
                                    {
                                        label: "Tambah Tanaman",
                                        href: route("plants.create"),
                                        icon: <Plus className="w-4 h-4" />,
                                        variant: "primary",
                                    },
                                ]}
                            />
                        </motion.div>

                        {/* Search and Filters */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/60 p-6">
                                <div className="space-y-4">
                                    {/* Search Bar */}
                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                        <div className="flex-1 max-w-2xl">
                                            <Search
                                                value={currentFilters.search}
                                                placeholder="Cari tanaman berdasarkan nama, nama ilmiah, manfaat..."
                                                onSearch={handleSearch}
                                                onClear={handleSearchClear}
                                                showSuggestions={false}
                                                type="plants"
                                                className="w-full"
                                            />
                                        </div>

                                        <div className="flex items-center gap-3">
                                            {/* Filter Toggle Button */}
                                            <Button
                                                variant={
                                                    showFilters
                                                        ? "primary"
                                                        : "secondary"
                                                }
                                                size="md"
                                                onClick={() =>
                                                    setShowFilters(!showFilters)
                                                }
                                                leftIcon={
                                                    <FilterIcon className="w-4 h-4" />
                                                }
                                                className="whitespace-nowrap"
                                            >
                                                {showFilters
                                                    ? "Hide Filters"
                                                    : "Show Filters"}
                                                {searchStats?.has_filters && (
                                                    <span className="ml-2 bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                                                        Active
                                                    </span>
                                                )}
                                            </Button>

                                            {/* Per Page Selector */}
                                            <PerPageSelector
                                                currentPerPage={
                                                    filters.per_page || 10
                                                }
                                                options={[10, 25, 50, 100]}
                                            />
                                        </div>
                                    </div>

                                    {/* Search Stats */}
                                    {searchStats && (
                                        <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 rounded-lg px-4 py-2">
                                            <div className="flex items-center gap-4">
                                                <span>
                                                    Showing{" "}
                                                    <span className="font-semibold">
                                                        {searchStats.total}
                                                    </span>{" "}
                                                    plants
                                                </span>
                                                {searchStats.has_filters && (
                                                    <span className="flex items-center gap-1">
                                                        <FilterIcon className="w-4 h-4" />
                                                        Filters applied
                                                    </span>
                                                )}
                                            </div>

                                            {(currentFilters.search ||
                                                searchStats.has_filters) && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={handleResetFilters}
                                                    leftIcon={
                                                        <X className="w-4 h-4" />
                                                    }
                                                    className="text-gray-500 hover:text-gray-700"
                                                >
                                                    Clear all
                                                </Button>
                                            )}
                                        </div>
                                    )}

                                    {/* Advanced Filters */}
                                    {showFilters && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                            }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Filter
                                                groups={filterGroups}
                                                values={currentFilters}
                                                onChange={handleFilterChange}
                                                onReset={handleResetFilters}
                                                onApply={handleApplyFilters}
                                                showApplyButton={true}
                                                showResetButton={true}
                                                showActiveFiltersCount={true}
                                                collapsible={false}
                                                defaultCollapsed={false}
                                            />
                                        </motion.div>
                                    )}
                                </div>
                            </div>
                        </motion.div>

                        {/* Plants Table */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/60 overflow-hidden">
                                {/* Table Content */}
                                {plantsData.length > 0 ? (
                                    <>
                                        <Table
                                            columns={columns}
                                            data={plantsData}
                                            actions={actions}
                                            rowKey="id"
                                            size="md"
                                            hoverable
                                            className="min-h-96"
                                        />

                                        {/* Pagination */}
                                        {plantsData.length > 0 &&
                                            plantsLinks.length > 0 && (
                                                <div className="px-6 pb-6 border-t border-gray-200">
                                                    <Pagination
                                                        links={plantsLinks}
                                                        meta={plantsMeta}
                                                    />
                                                </div>
                                            )}
                                    </>
                                ) : (
                                    // Empty states
                                    <div className="p-8">
                                        {currentFilters.search ||
                                        searchStats?.has_filters ? (
                                            <EmptyState
                                                title="Tidak ada hasil pencarian"
                                                description={
                                                    <div className="space-y-2">
                                                        {currentFilters.search && (
                                                            <p>
                                                                Tidak ditemukan
                                                                tanaman dengan
                                                                kata kunci{" "}
                                                                <span className="font-semibold text-gray-900">
                                                                    "
                                                                    {
                                                                        currentFilters.search
                                                                    }
                                                                    "
                                                                </span>
                                                            </p>
                                                        )}
                                                        <p className="text-sm">
                                                            Coba gunakan kata
                                                            kunci yang berbeda
                                                            atau hapus filter
                                                            pencarian.
                                                        </p>
                                                    </div>
                                                }
                                                icon={
                                                    <SearchIcon className="w-16 h-16 text-gray-400" />
                                                }
                                                action={
                                                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                                        <Button
                                                            onClick={
                                                                handleResetFilters
                                                            }
                                                            leftIcon={
                                                                <X className="w-4 h-4" />
                                                            }
                                                            variant="secondary"
                                                            size="md"
                                                        >
                                                            Hapus Filter
                                                        </Button>
                                                        <Button
                                                            href={route(
                                                                "plants.create"
                                                            )}
                                                            leftIcon={
                                                                <Plus className="w-4 h-4" />
                                                            }
                                                            variant="primary"
                                                            size="md"
                                                        >
                                                            Tambah Tanaman
                                                        </Button>
                                                    </div>
                                                }
                                                size="lg"
                                            />
                                        ) : (
                                            // No Data State
                                            <NoDataState
                                                title="Belum ada tanaman"
                                                description={
                                                    <div className="space-y-2">
                                                        <p>
                                                            Mulai dengan
                                                            menambahkan tanaman
                                                            pertama untuk
                                                            membangun database
                                                            tanaman obat Anda.
                                                        </p>
                                                        <p className="text-sm">
                                                            Setiap tanaman dapat
                                                            dilengkapi dengan
                                                            informasi detail,
                                                            gambar, dan manfaat.
                                                        </p>
                                                    </div>
                                                }
                                                icon={
                                                    <Leaf className="w-20 h-20 text-gray-400" />
                                                }
                                                action={
                                                    <Button
                                                        href={route(
                                                            "plants.create"
                                                        )}
                                                        leftIcon={
                                                            <Plus className="w-4 h-4" />
                                                        }
                                                        variant="primary"
                                                        size="md"
                                                    >
                                                        Tambah Tanaman
                                                    </Button>
                                                }
                                                size="lg"
                                            />
                                        )}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Delete Modal */}
            <Modal
                type="delete"
                isOpen={deleteModalOpen}
                onClose={() => {
                    setDeleteModalOpen(false);
                    setSelectedPlant(null);
                }}
                title="Hapus Tanaman"
                description="Apakah Anda yakin ingin menghapus tanaman ini? Tindakan ini tidak dapat dibatalkan."
                itemName={selectedPlant?.name || ""}
                onSubmit={handleDeletePlant}
                isSubmitting={isDeleting}
            />
        </AuthenticatedLayout>
    );
}
