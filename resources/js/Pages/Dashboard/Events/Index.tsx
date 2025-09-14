import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { Pagination, PerPageSelector } from "@/Components/Pagination";
import { NoDataState, EmptyState, ErrorState } from "@/Components/State";
import { Event } from "@/types";
import {
    Calendar,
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
import {
    renderDate,
    renderStatus,
    renderUser,
} from "@/Components/Table/TableHelpers";
import { Table } from "@/Components/Table";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { useState, useCallback, useMemo } from "react";
import { Modal } from "@/Components/Modal";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/Components/Button";
import { Search } from "@/Components/Search";
import { Filter } from "@/Components/Filter";
import { FilterGroup } from "@/Components/Filter/types";

interface EventsIndexProps {
    events?: PaginationData<Event>;
    filters?: {
        search?: string;
        status?: string;
        category?: string;
        user?: string;
        date_from?: string;
        date_to?: string;
        per_page?: number;
    };
    filterOptions?: {
        categories: Array<{ id: number; name: string; count?: number }>;
        users: Array<{ id: number; name: string; count?: number }>;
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

const columns: TableColumn<Event>[] = [
    {
        key: "title",
        title: "Event",
        dataIndex: "title",
        render: (title, record) => (
            <div className="flex items-center gap-3">
                <div>
                    <div className="font-semibold text-gray-900">
                        {title || "Untitled Event"}
                    </div>
                    {record.excerpt && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                            {record.excerpt}
                        </div>
                    )}
                </div>
            </div>
        ),
        width: "35%",
    },
    {
        key: "user",
        title: "Penyelenggara",
        dataIndex: "user",
        render: (user) => renderUser(user),
        width: "20%",
    },
    {
        key: "category",
        title: "Kategori",
        dataIndex: "category",
        render: (category) =>
            category ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {category.name}
                </span>
            ) : (
                <span className="text-gray-400 text-sm">No category</span>
            ),
        width: "15%",
    },
    {
        key: "date",
        title: "Tanggal",
        dataIndex: "date",
        render: (date, record) => renderDate(date, record.time),
        sortable: true,
        width: "15%",
    },
    {
        key: "status",
        title: "Status",
        dataIndex: "status",
        render: (status) => renderStatus(status || "draft"),
        sortable: true,
        width: "15%",
        align: "center",
    },
];

export default function EventsIndex({
    events,
    filters = {},
    filterOptions = { categories: [], users: [], statuses: [] },
    searchStats,
    error,
}: EventsIndexProps) {
    const eventsData = events?.data || [];
    const eventsMeta = events?.meta || {
        total: 0,
        current_page: 1,
        last_page: 1,
        per_page: 10,
        from: 0,
        to: 0,
        path: "",
    };
    const eventsLinks = events?.links || [];

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    // Current filter state
    const [currentFilters, setCurrentFilters] = useState({
        search: filters.search || "",
        status: filters.status || "",
        category: filters.category || "",
        user: filters.user || "",
        date_from: filters.date_from || "",
        date_to: filters.date_to || "",
    });

    // Filter groups configuration
    const filterGroups: FilterGroup[] = useMemo(
        () => [
            {
                key: "status",
                label: "Status",
                type: "select",
                searchable: false,
                options: [
                    { label: "All Status", value: "" },
                    {
                        label: "Draft",
                        value: "draft",
                        count: filterOptions.statuses.find(
                            (s) => s.value === "draft"
                        )?.count,
                    },
                    {
                        label: "Published",
                        value: "published",
                        count: filterOptions.statuses.find(
                            (s) => s.value === "published"
                        )?.count,
                    },
                    {
                        label: "Scheduled",
                        value: "scheduled",
                        count: filterOptions.statuses.find(
                            (s) => s.value === "scheduled"
                        )?.count,
                    },
                    {
                        label: "Cancelled",
                        value: "cancelled",
                        count: filterOptions.statuses.find(
                            (s) => s.value === "cancelled"
                        )?.count,
                    },
                ].filter(
                    (option) =>
                        option.value === "" ||
                        filterOptions.statuses.some(
                            (s) => s.value === option.value
                        )
                ),
            },
            {
                key: "category",
                label: "Kategori",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Categories", value: "" },
                    ...filterOptions.categories.map((cat) => ({
                        label: cat.name,
                        value: cat.id.toString(),
                        count: cat.count,
                    })),
                ],
            },
            {
                key: "user",
                label: "Penyelenggara",
                type: "select",
                searchable: true,
                options: [
                    { label: "All Users", value: "" },
                    ...filterOptions.users.map((user) => ({
                        label: user.name,
                        value: user.id.toString(),
                        count: user.count,
                    })),
                ],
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
            router.get(route("events.index"), newFilters, {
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

        router.get(route("events.index"), newFilters, {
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
        router.get(route("events.index"), currentFilters, {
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
            status: "",
            category: "",
            user: "",
            date_from: "",
            date_to: "",
        };
        setCurrentFilters(resetFilters);

        router.get(
            route("events.index"),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    }, []);

    // Handler ketika tombol delete ditekan
    const handleDeleteClick = (event: Event) => {
        setSelectedEvent(event);
        setDeleteModalOpen(true);
    };

    // Handler submit delete
    const handleDeleteEvent = () => {
        if (!selectedEvent) return;

        setIsDeleting(true);

        router.delete(route("events.destroy", selectedEvent.id), {
            onSuccess: () => {
                setIsDeleting(false);
                setDeleteModalOpen(false);
                setSelectedEvent(null);
                toast.success("Event berhasil dihapus!");
            },
            onError: (errors) => {
                setIsDeleting(false);
                const errorMessage = Object.values(errors).flat().join(", ");
                toast.error(errorMessage || "Gagal menghapus event!");
            },
            preserveScroll: true,
            preserveState: true,
        });
    };

    // Error state jika ada error dari server
    if (error) {
        return (
            <AuthenticatedLayout title="Events">
                <Head title="Events" />
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Gagal Memuat Data Events"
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
    if (!events) {
        return (
            <AuthenticatedLayout title="Events">
                <Head title="Events" />
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <ErrorState
                            title="Data Tidak Tersedia"
                            description="Terjadi kesalahan saat memuat data events"
                            retryAction={() => window.location.reload()}
                            retryText="Coba Lagi"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    const actions: TableAction<Event>[] = [
        {
            key: "view",
            label: "Lihat Detail",
            icon: <Eye className="w-4 h-4" />,
            href: (record) => route("events.show", record.id),
            variant: "primary",
        },
        {
            key: "edit",
            label: "Edit Event",
            icon: <Edit className="w-4 h-4" />,
            href: (record) => route("events.edit", record.id),
            variant: "secondary",
        },
        {
            key: "delete",
            label: "Hapus Event",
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
        <AuthenticatedLayout title="Events">
            <Head title="Events Management" />

            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Dashboard",
                                href: route("dashboard"),
                            },
                            {
                                label: "Events Management",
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
                                title="Events Management"
                                description="Kelola semua event taman herbal dengan mudah dan efisien"
                                icon={<Calendar className="w-full h-full" />}
                                actions={[
                                    {
                                        label: "Tambah Event",
                                        href: route("events.create"),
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
                                                placeholder="Cari event berdasarkan judul, konten, atau penyelenggara..."
                                                onSearch={handleSearch}
                                                onClear={handleSearchClear}
                                                showSuggestions={true}
                                                type="events"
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
                                                    events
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

                        {/* Events Table */}
                        <motion.div variants={itemVariants}>
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/60 overflow-hidden">
                                {/* Table Content */}
                                {eventsData.length > 0 ? (
                                    <>
                                        <Table
                                            columns={columns}
                                            data={eventsData}
                                            actions={actions}
                                            rowKey="id"
                                            size="md"
                                            hoverable
                                            className="min-h-96"
                                        />

                                        {/* Pagination */}
                                        {eventsData.length > 0 &&
                                            eventsLinks.length > 0 && (
                                                <div className="px-6 pb-6 border-t border-gray-200">
                                                    <Pagination
                                                        links={eventsLinks}
                                                        meta={eventsMeta}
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
                                                                events dengan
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
                                                                "events.create"
                                                            )}
                                                            leftIcon={
                                                                <Plus className="w-4 h-4" />
                                                            }
                                                            variant="primary"
                                                            size="md"
                                                        >
                                                            Tambah Event
                                                        </Button>
                                                    </div>
                                                }
                                                size="lg"
                                            />
                                        ) : (
                                            // No Data State
                                            <NoDataState
                                                title="Belum ada events"
                                                description={
                                                    <div className="space-y-2">
                                                        <p>
                                                            Mulai dengan membuat
                                                            event pertama untuk
                                                            mengelola kegiatan
                                                            taman herbal Anda.
                                                        </p>
                                                        <p className="text-sm">
                                                            Event dapat berupa
                                                            workshop, seminar,
                                                            atau kegiatan
                                                            edukasi lainnya.
                                                        </p>
                                                    </div>
                                                }
                                                icon={
                                                    <Calendar className="w-20 h-20 text-gray-400" />
                                                }
                                                action={
                                                    <Button
                                                        href={route(
                                                            "events.create"
                                                        )}
                                                        leftIcon={
                                                            <Plus className="w-4 h-4" />
                                                        }
                                                        variant="primary"
                                                        size="md"
                                                    >
                                                        Tambah Event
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
                    setSelectedEvent(null);
                }}
                title="Hapus Event"
                description="Apakah Anda yakin ingin menghapus event ini? Tindakan ini tidak dapat dibatalkan."
                itemName={selectedEvent?.title || ""}
                onSubmit={handleDeleteEvent}
                isSubmitting={isDeleting}
            />
        </AuthenticatedLayout>
    );
}
