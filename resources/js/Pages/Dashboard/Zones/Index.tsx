import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { Pagination, PerPageSelector } from "@/Components/Pagination";
import { EmptyState, ErrorState, NoDataState } from "@/Components/State";
import { Zone } from "@/types";
import { Plus, Eye, Edit, Trash2, MapPin } from "lucide-react";
import { PaginationData } from "@/Components/Pagination/types";
import { Header } from "@/Components/Header";
import { TableAction, TableColumn } from "@/Components/Table/types";
import { Table } from "@/Components/Table";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { useState } from "react";
import { Modal } from "@/Components/Modal";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Search from "@/Components/Search/Search";
import Button from "@/Components/Button/Button";

interface ZonesIndexProps {
    zones?: PaginationData<Zone>;
    filters?: {
        search?: string;
        sort_by?: string;
        sort_order?: string;
        per_page?: number;
    };
    searchStats?: {
        total: number;
        current_page: number;
        per_page: number;
        has_filters: boolean;
    };
    filterOptions?: {
        sort_options: Array<{ value: string; label: string }>;
    };
    error?: string;
}

const columns: TableColumn<Zone>[] = [
    {
        key: "name",
        title: "Nama Zone",
        dataIndex: "name",
        width: "30%",
        sortable: true,
        render: (name, record) => (
            <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                    </div>
                </div>
                <div>
                    <div className="font-semibold text-gray-900">
                        {name || "Unnamed Zone"}
                    </div>
                    {record.slug && (
                        <div className="text-sm text-gray-500">
                            Slug: {record.slug}
                        </div>
                    )}
                </div>
            </div>
        ),
    },
    {
        key: "description",
        title: "Deskripsi",
        dataIndex: "description",
        render: (description) => (
            <div className="max-w-md">
                {description ? (
                    <p className="text-gray-700 text-sm line-clamp-2">
                        {description}
                    </p>
                ) : (
                    <span className="text-gray-400 italic text-sm">
                        Tidak ada deskripsi
                    </span>
                )}
            </div>
        ),
        width: "40%",
    },
    {
        key: "created_at",
        title: "Dibuat",
        dataIndex: "created_at",
        width: "15%",
        sortable: true,
        render: (date) => {
            if (!date) return <span className="text-gray-400">-</span>;

            return (
                <div className="text-sm">
                    <div className="text-gray-900">
                        {new Date(date).toLocaleDateString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                    </div>
                    <div className="text-gray-500">
                        {new Date(date).toLocaleTimeString("id-ID", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </div>
                </div>
            );
        },
    },
];

export default function ZonesIndex({
    zones,
    filters = {},
    searchStats,
    filterOptions,
    error,
}: ZonesIndexProps) {
    const zonesData = zones?.data || [];
    const zonesMeta = zones?.meta || {
        total: 0,
        current_page: 1,
        last_page: 1,
        per_page: 10,
        from: 0,
        to: 0,
        path: "",
    };

    const zonesLinks = zones?.links || [];
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Handler ketika tombol delete ditekan
    const handleDeleteClick = (zone: Zone) => {
        setSelectedZone(zone);
        setDeleteModalOpen(true);
    };

    // Handler submit delete
    const handleDeleteZone = () => {
        if (!selectedZone) return;

        setIsDeleting(true);

        router.delete(route("zones.destroy", selectedZone.id), {
            onSuccess: () => {
                setIsDeleting(false);
                setDeleteModalOpen(false);
                setSelectedZone(null);
                toast.success("Zone berhasil dihapus!");
            },
            onError: (errors) => {
                setIsDeleting(false);
                const errorMessage = Object.values(errors).flat().join(", ");
                toast.error(errorMessage || "Gagal menghapus zone!");
            },
        });
    };

    // Search handlers
    const handleSearch = (searchQuery: string) => {
        router.get(
            route("zones.index"),
            {
                ...filters,
                search: searchQuery || undefined,
                page: 1, // Reset to first page when searching
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleClearSearch = () => {
        router.get(
            route("zones.index"),
            {
                ...filters,
                search: undefined,
                page: 1,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleClearAllFilters = () => {
        router.get(
            route("zones.index"),
            {
                per_page: filters.per_page || 15,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    // Error state jika ada error dari server
    if (error) {
        return (
            <AuthenticatedLayout title="Zones">
                <Head title="Zones" />
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Gagal Memuat Data Zones"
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
    if (!zones) {
        return (
            <AuthenticatedLayout title="Zones">
                <Head title="Zones" />
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Data Tidak Tersedia"
                            description="Terjadi kesalahan saat memuat data zones"
                            retryAction={() => window.location.reload()}
                            retryText="Coba Lagi"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    const actions: TableAction<Zone>[] = [
        {
            key: "view",
            label: "Lihat Detail",
            icon: <Eye className="w-4 h-4" />,
            href: (record) => route("zones.show", record.id),
            variant: "primary",
        },
        {
            key: "edit",
            label: "Edit Zone",
            icon: <Edit className="w-4 h-4" />,
            href: (record) => route("zones.edit", record.id),
            variant: "secondary",
        },
        {
            key: "delete",
            label: "Hapus Zone",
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

    const hasActiveFilters = Boolean(filters.search);

    return (
        <AuthenticatedLayout title="Zones">
            <Head title="Zones Management" />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Zones Management",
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
                                title="Zones Management"
                                description="Kelola semua zona taman herbal dengan mudah dan efisien"
                                icon={<MapPin className="w-full h-full" />}
                                actions={[
                                    {
                                        label: "Tambah Zone",
                                        href: route("zones.create"),
                                        icon: <Plus className="w-4 h-4" />,
                                        variant: "primary",
                                    },
                                ]}
                            />
                        </motion.div>

                        {/* Search and Filters */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/60 p-6">
                                <div className="space-y-6">
                                    {/* Search Bar */}
                                    <div className="flex flex-col lg:flex-row gap-4">
                                        <div className="flex-1">
                                            <Search
                                                value={filters.search || ""}
                                                placeholder="Cari zones berdasarkan nama, deskripsi, atau slug..."
                                                onSearch={handleSearch}
                                                onClear={handleClearSearch}
                                                showSuggestions={true}
                                                type="zones"
                                                className="w-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Search Stats and Actions */}
                                    {(searchStats || hasActiveFilters) && (
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                                            <div className="flex items-center gap-4 text-sm">
                                                {searchStats && (
                                                    <span className="text-gray-600">
                                                        Menampilkan{" "}
                                                        <span className="font-semibold text-emerald-600">
                                                            {searchStats.total}
                                                        </span>{" "}
                                                        zones
                                                        {hasActiveFilters && (
                                                            <span className="text-gray-500">
                                                                {" "}
                                                                dari pencarian
                                                            </span>
                                                        )}
                                                    </span>
                                                )}
                                            </div>

                                            {hasActiveFilters && (
                                                <Button
                                                    onClick={
                                                        handleClearAllFilters
                                                    }
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100"
                                                >
                                                    Reset Filter
                                                </Button>
                                            )}
                                        </div>
                                    )}

                                    {/* Per Page Selector */}
                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
                                        <PerPageSelector
                                            currentPerPage={
                                                filters.per_page || 15
                                            }
                                            options={[10, 15, 25, 50]}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Zones Table */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/60 overflow-hidden">
                                {/* Table Content */}
                                {zonesData.length > 0 ? (
                                    <>
                                        <Table
                                            columns={columns}
                                            data={zonesData}
                                            actions={actions}
                                            rowKey="id"
                                            size="md"
                                            hoverable
                                            className="min-h-96"
                                        />

                                        {/* Pagination */}
                                        {zonesData.length > 0 &&
                                            zonesLinks.length > 0 && (
                                                <div className="px-6 pb-6 border-t border-gray-200">
                                                    <Pagination
                                                        links={zonesLinks}
                                                        meta={zonesMeta}
                                                    />
                                                </div>
                                            )}
                                    </>
                                ) : (
                                    // Empty states
                                    <div className="p-8">
                                        {filters.search ? (
                                            <EmptyState
                                                title="Tidak ada hasil pencarian"
                                                description={`Tidak ditemukan zones dengan kata kunci "${filters.search}"`}
                                                icon={
                                                    <MapPin className="w-12 h-12 text-gray-400" />
                                                }
                                                action={
                                                    <Button
                                                        onClick={
                                                            handleClearSearch
                                                        }
                                                        variant="primary"
                                                        size="md"
                                                        className="mt-4"
                                                    >
                                                        Hapus Pencarian
                                                    </Button>
                                                }
                                            />
                                        ) : (
                                            <NoDataState
                                                title="Belum ada zones"
                                                description="Mulai dengan membuat zone pertama untuk mengelola area taman herbal Anda"
                                                icon={
                                                    <MapPin className="w-16 h-16 text-gray-400" />
                                                }
                                                action={
                                                    <Button
                                                        href={route(
                                                            "zones.create"
                                                        )}
                                                        variant="primary"
                                                        size="lg"
                                                        leftIcon={
                                                            <Plus className="w-5 h-5" />
                                                        }
                                                        gradient
                                                        className="mt-6"
                                                    >
                                                        Buat Zone Pertama
                                                    </Button>
                                                }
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
                    setSelectedZone(null);
                }}
                title="Hapus Zone"
                description="Apakah Anda yakin ingin menghapus zone ini? Tindakan ini tidak dapat dibatalkan."
                itemName={selectedZone?.name || ""}
                onSubmit={handleDeleteZone}
                isSubmitting={isDeleting}
            />
        </AuthenticatedLayout>
    );
}
