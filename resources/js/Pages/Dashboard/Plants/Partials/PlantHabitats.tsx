import React, { useState } from "react";
import {
    TreePine,
    Plus,
    Edit3,
    Trash2,
    ChevronDown,
    ChevronRight,
    Info,
    MapPin,
    Globe,
    Mountain,
} from "lucide-react";
import { Habitat, Plant } from "@/types";
import { router } from "@inertiajs/react";
import Button from "@/Components/Button/Button";
import Modal from "@/Components/Modal/Modal";
import EmptyState from "@/Components/State/EmptyState";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PlantHabitatsProps {
    plant: Plant;
    habitats?: Habitat[];
}

const PlantHabitats: React.FC<PlantHabitatsProps> = ({
    plant,
    habitats = [],
}) => {
    const [expandedHabitat, setExpandedHabitat] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(
        null
    );

    const handleDelete = () => {
        if (!showDeleteConfirm) return;

        setDeletingId(showDeleteConfirm);
        router.delete(
            route("plants.habitats.destroy", [plant.id, showDeleteConfirm]),
            {
                onSuccess: () => {
                    toast.success("Habitat berhasil dihapus");
                    setShowDeleteConfirm(null);
                },
                onError: () => {
                    toast.error("Gagal menghapus habitat");
                },
                onFinish: () => {
                    setDeletingId(null);
                },
                preserveScroll: true,
            }
        );
    };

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

    // Get the habitat that's being deleted for the modal
    const habitatToDelete = habitats.find(
        (habitat) => habitat.id === showDeleteConfirm
    );

    if (habitats.length === 0) {
        return (
            <div className="p-2 sm:p-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-teal-200 via-emerald-100 to-white shadow-lg flex items-center justify-center">
                                <TreePine className="w-7 h-7 text-teal-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Habitat Tanaman
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Informasi habitat alami untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="info"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route("plants.habitats.create", plant.id)
                                )
                            }
                            tooltip="Tambah habitat baru"
                            animateOnHover={true}
                        >
                            Tambah Habitat
                        </Button>
                    </div>

                    {/* Enhanced Empty State */}
                    <EmptyState
                        size="lg"
                        animated={true}
                        icon={
                            <div className="relative">
                                <TreePine className="w-20 h-20 text-teal-500" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                                    <Globe className="w-4 h-4 text-teal-600" />
                                </div>
                            </div>
                        }
                        title="Belum Ada Data Habitat"
                        description={
                            <div className="space-y-3">
                                <p>
                                    Tambahkan informasi habitat alami tempat
                                    tanaman{" "}
                                    <span className="font-semibold text-teal-700">
                                        {plant.name}
                                    </span>{" "}
                                    biasa ditemukan dan tumbuh
                                </p>
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                    <div className="flex items-start gap-2">
                                        <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-blue-700 leading-relaxed">
                                            Informasi habitat penting untuk
                                            budidaya dan konservasi tanaman,
                                            termasuk kondisi lingkungan yang
                                            dibutuhkan untuk pertumbuhan
                                            optimal.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        }
                        action={
                            <Button
                                variant="info"
                                size="lg"
                                gradient={true}
                                leftIcon={<Plus />}
                                onClick={() =>
                                    router.visit(
                                        route(
                                            "plants.habitats.create",
                                            plant.id
                                        )
                                    )
                                }
                                animateOnHover={true}
                                tooltip="Mulai menambahkan habitat"
                            >
                                Tambah Habitat Pertama
                            </Button>
                        }
                        showBackground={true}
                        className="min-h-[300px]"
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="p-2 sm:p-4">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="space-y-6 relative"
            >
                {/* Header */}
                <motion.div variants={itemVariants}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-teal-200 via-emerald-100 to-white shadow-lg flex items-center justify-center">
                                <TreePine className="w-7 h-7 text-teal-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Habitat Tanaman
                                    <span className="text-sm bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-medium">
                                        {habitats.length}
                                    </span>
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Informasi habitat alami untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="info"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route("plants.habitats.create", plant.id)
                                )
                            }
                            tooltip="Tambah habitat baru"
                            animateOnHover={true}
                        >
                            Tambah Habitat
                        </Button>
                    </div>
                </motion.div>

                {/* Info Box */}
                <motion.div variants={itemVariants}>
                    <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border-l-4 border-teal-400 p-4 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                            <div className="flex-shrink-0">
                                <Info
                                    className="h-5 w-5 text-teal-600"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-teal-800 mb-1">
                                    Informasi Habitat Tanaman
                                </h4>
                                <p className="text-sm text-teal-700 leading-relaxed">
                                    Habitat alami tempat tanaman ini biasa
                                    ditemukan dan tumbuh dengan baik. Informasi
                                    ini penting untuk budidaya dan konservasi
                                    tanaman.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Habitat List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    {habitats.map((habitat, index) => {
                        const isExpanded = expandedHabitat === habitat.id;
                        return (
                            <motion.div
                                key={habitat.id}
                                variants={itemVariants}
                                className="bg-white rounded-xl border border-teal-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-teal-200"
                            >
                                {/* Habitat Card */}
                                <div className="p-6">
                                    {/* Top Row - Main Info */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                            <div className="flex items-center space-x-4">
                                                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-200 via-indigo-100 to-white shadow-lg flex items-center justify-center">
                                                    <Mountain className="w-6 h-6 text-teal-600" />
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-2 mb-1">
                                                    <h3 className="text-lg font-semibold text-gray-900">
                                                        {habitat.name}
                                                    </h3>
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                                                        #{index + 1}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    Lokasi habitat alami tanaman
                                                </p>
                                                {/* Preview description when collapsed */}
                                                {!isExpanded &&
                                                    habitat.description && (
                                                        <p className="text-xs text-gray-500 line-clamp-2">
                                                            {
                                                                habitat.description
                                                            }
                                                        </p>
                                                    )}
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex items-center space-x-2 ml-4">
                                            <Button
                                                variant="warning"
                                                size="sm"
                                                leftIcon={<Edit3 />}
                                                onClick={() =>
                                                    router.visit(
                                                        route(
                                                            "plants.habitats.edit",
                                                            [
                                                                plant.id,
                                                                habitat.id,
                                                            ]
                                                        )
                                                    )
                                                }
                                                tooltip="Edit habitat"
                                                animateOnHover={true}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                leftIcon={<Trash2 />}
                                                onClick={() =>
                                                    setShowDeleteConfirm(
                                                        habitat.id
                                                    )
                                                }
                                                loading={
                                                    deletingId === habitat.id
                                                }
                                                loadingText="Menghapus..."
                                                disabled={
                                                    deletingId === habitat.id
                                                }
                                                tooltip="Hapus habitat"
                                                animateOnHover={true}
                                            >
                                                Hapus
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Bottom Row - Expand Button & Metadata */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center text-xs text-gray-500 space-x-4">
                                            {habitat.created_at && (
                                                <span className="flex items-center gap-1">
                                                    <span>Ditambahkan:</span>
                                                    <time
                                                        dateTime={
                                                            habitat.created_at
                                                        }
                                                    >
                                                        {new Date(
                                                            habitat.created_at
                                                        ).toLocaleDateString(
                                                            "id-ID",
                                                            {
                                                                year: "numeric",
                                                                month: "long",
                                                                day: "numeric",
                                                            }
                                                        )}
                                                    </time>
                                                </span>
                                            )}
                                            {habitat.updated_at &&
                                                habitat.updated_at !==
                                                    habitat.created_at && (
                                                    <span className="flex items-center gap-1">
                                                        <span>Diperbarui:</span>
                                                        <time
                                                            dateTime={
                                                                habitat.updated_at
                                                            }
                                                        >
                                                            {new Date(
                                                                habitat.updated_at
                                                            ).toLocaleDateString(
                                                                "id-ID",
                                                                {
                                                                    year: "numeric",
                                                                    month: "long",
                                                                    day: "numeric",
                                                                }
                                                            )}
                                                        </time>
                                                    </span>
                                                )}
                                        </div>

                                        {/* Expand/Collapse Button */}
                                        {habitat.description && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                    setExpandedHabitat(
                                                        isExpanded
                                                            ? null
                                                            : habitat.id
                                                    )
                                                }
                                                tooltip={
                                                    isExpanded
                                                        ? "Tutup detail"
                                                        : "Lihat detail"
                                                }
                                                animateOnHover={true}
                                            >
                                                {isExpanded ? (
                                                    <div className="flex items-center space-x-1 text-gray-500">
                                                        <ChevronDown className="w-4 h-4" />
                                                        <span className="text-xs">
                                                            Tutup
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center space-x-1 text-gray-500">
                                                        <ChevronRight className="w-4 h-4" />
                                                        <span className="text-xs">
                                                            Detail
                                                        </span>
                                                    </div>
                                                )}
                                            </Button>
                                        )}
                                    </div>

                                    {/* Expandable Content */}
                                    {isExpanded && habitat.description && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                            }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="mt-4 pt-4 border-t border-gray-100"
                                        >
                                            <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg p-4 border border-teal-100">
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0">
                                                        <MapPin className="w-5 h-5 text-teal-600 mt-0.5" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-sm font-medium text-teal-900 mb-2 flex items-center space-x-2">
                                                            <span>
                                                                Deskripsi
                                                                Habitat
                                                            </span>
                                                        </h4>
                                                        <p className="text-sm text-teal-800 leading-relaxed whitespace-pre-wrap">
                                                            {
                                                                habitat.description
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Delete Confirmation Modal */}
                <Modal
                    isOpen={!!showDeleteConfirm}
                    onClose={() => setShowDeleteConfirm(null)}
                    type="delete"
                    title="Hapus Habitat"
                    description="Tindakan ini akan menghapus informasi habitat secara permanen dan tidak dapat dibatalkan."
                    itemName={habitatToDelete?.name || "habitat ini"}
                    onSubmit={handleDelete}
                    isSubmitting={!!deletingId}
                />
            </motion.div>
        </div>
    );
};

export default PlantHabitats;
