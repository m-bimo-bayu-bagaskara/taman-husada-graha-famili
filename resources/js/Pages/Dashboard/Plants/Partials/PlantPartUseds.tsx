"use client";

import { useState } from "react";
import {
    Puzzle,
    Plus,
    Edit3,
    Trash2,
    Info,
    Scissors,
    Leaf,
} from "lucide-react";
import { Plant, PartUsed } from "@/types";
import Button from "@/Components/Button/Button";
import Modal from "@/Components/Modal/Modal";
import EmptyState from "@/Components/State/EmptyState";
import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PlantPartUsedProps {
    plant: Plant;
    partUseds?: PartUsed[];
}

export default function PlantPartUseds({
    plant,
    partUseds = [],
}: PlantPartUsedProps) {
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(
        null
    );

    const handleDelete = () => {
        if (!showDeleteConfirm) return;

        setDeletingId(showDeleteConfirm);
        router.delete(
            route("plants.part-useds.destroy", [plant.id, showDeleteConfirm]),
            {
                onSuccess: () => {
                    toast.success("Bagian yang dimanfaatkan berhasil dihapus");
                    setShowDeleteConfirm(null);
                },
                onError: () => {
                    toast.error("Gagal menghapus bagian yang dimanfaatkan");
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

    // Get the part used that's being deleted for the modal
    const partUsedToDelete = partUseds.find(
        (partUsed) => partUsed.id === showDeleteConfirm
    );

    if (partUseds.length === 0) {
        return (
            <div className="p-2 sm:p-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-lime-200 via-emerald-100 to-white shadow-lg flex items-center justify-center">
                                <Puzzle className="w-7 h-7 text-lime-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Bagian Dimanfaatkan
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Bagian tanaman dan informasi pemanfaatan
                                    untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="success"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route("plants.part-useds.create", plant.id)
                                )
                            }
                            tooltip="Tambah bagian yang dimanfaatkan"
                            animateOnHover={true}
                        >
                            Tambah Bagian Dimanfaatkan
                        </Button>
                    </div>

                    {/* Enhanced Empty State */}
                    <EmptyState
                        variant="success"
                        size="lg"
                        animated={true}
                        icon={
                            <div className="relative">
                                <Puzzle className="w-20 h-20 text-green-500" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <Leaf className="w-4 h-4 text-green-600" />
                                </div>
                            </div>
                        }
                        title="Belum Ada Bagian yang Dimanfaatkan"
                        description={
                            <div className="space-y-3">
                                <p>
                                    Tambahkan informasi bagian tanaman yang
                                    dapat dimanfaatkan untuk{" "}
                                    <span className="font-semibold text-emerald-700">
                                        {plant.name}
                                    </span>
                                </p>
                                <div className="bg-green-50 border border-emerald-300 rounded-lg p-3">
                                    <div className="flex items-start gap-2">
                                        <Info className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-emerald-700 leading-relaxed">
                                            Informasi mencakup bagian seperti
                                            daun, batang, akar, buah, atau
                                            bagian lainnya yang memiliki manfaat
                                            beserta cara penggunaannya.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        }
                        action={
                            <Button
                                variant="success"
                                size="lg"
                                gradient={true}
                                leftIcon={<Plus />}
                                onClick={() =>
                                    router.visit(
                                        route(
                                            "plants.part-useds.create",
                                            plant.id
                                        )
                                    )
                                }
                                animateOnHover={true}
                                tooltip="Mulai menambahkan bagian yang dimanfaatkan"
                            >
                                Tambah Bagian Pertama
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
                            <div className="p-3 rounded-xl bg-gradient-to-br from-lime-200 via-emerald-100 to-white shadow-lg flex items-center justify-center">
                                <Puzzle className="w-7 h-7 text-lime-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Bagian Dimanfaatkan
                                    <span className="text-sm bg-lime-100 text-lime-700 px-2 py-1 rounded-full font-medium">
                                        {partUseds.length}
                                    </span>
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Bagian tanaman dan informasi pemanfaatan
                                    untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="success"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route("plants.part-useds.create", plant.id)
                                )
                            }
                            tooltip="Tambah bagian yang dimanfaatkan"
                            animateOnHover={true}
                        >
                            Tambah Bagian Dimanfaatkan
                        </Button>
                    </div>
                </motion.div>

                {/* Info Box */}
                <motion.div variants={itemVariants}>
                    <div className="bg-gradient-to-r from-lime-50 to-emerald-50 border-l-4 border-lime-400 p-4 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                            <div className="flex-shrink-0">
                                <Info
                                    className="h-5 w-5 text-lime-600"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lime-800 mb-1">
                                    Informasi Pemanfaatan Tanaman
                                </h4>
                                <p className="text-sm text-lime-700 leading-relaxed">
                                    Bagian tanaman yang dapat dimanfaatkan
                                    beserta cara penggunaannya. Informasi ini
                                    mencakup daun, batang, akar, buah, atau
                                    bagian lainnya yang memiliki khasiat.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Part Used List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    {partUseds.map((partUsed, index) => (
                        <motion.div
                            key={partUsed.id}
                            variants={itemVariants}
                            className="bg-white rounded-xl border border-lime-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-lime-200"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                <div className="flex-1">
                                    {/* Part Header */}
                                    <div className="flex items-start space-x-4 mb-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-lime-100 to-emerald-100 rounded-xl flex items-center justify-center">
                                                <Scissors className="w-6 h-6 text-lime-600" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {partUsed.part}
                                                </h3>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-lime-100 text-lime-800">
                                                    #{index + 1}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600 mb-3">
                                                Bagian tanaman yang dapat
                                                dimanfaatkan
                                            </p>
                                        </div>
                                    </div>

                                    {/* Usage Description */}
                                    {partUsed.usage && (
                                        <div className="bg-gradient-to-r from-lime-50 to-emerald-50 rounded-lg p-4 mb-4 border border-lime-100">
                                            <h4 className="text-sm font-medium text-lime-900 mb-2 flex items-center space-x-2">
                                                <Info className="w-4 h-4 text-lime-600" />
                                                <span>Cara Pemanfaatan</span>
                                            </h4>
                                            <p className="text-sm text-lime-800 leading-relaxed whitespace-pre-wrap">
                                                {partUsed.usage}
                                            </p>
                                        </div>
                                    )}

                                    {/* Enhanced Metadata */}
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                        {partUsed.created_at && (
                                            <span className="flex items-center gap-1">
                                                <span>Ditambahkan:</span>
                                                <time
                                                    dateTime={
                                                        partUsed.created_at
                                                    }
                                                >
                                                    {new Date(
                                                        partUsed.created_at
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
                                        {partUsed.updated_at &&
                                            partUsed.updated_at !==
                                                partUsed.created_at && (
                                                <span className="flex items-center gap-1">
                                                    <span>Diperbarui:</span>
                                                    <time
                                                        dateTime={
                                                            partUsed.updated_at
                                                        }
                                                    >
                                                        {new Date(
                                                            partUsed.updated_at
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
                                </div>

                                {/* Enhanced Action Buttons */}
                                <div className="flex flex-row lg:flex-col gap-3 lg:gap-2 lg:ml-4 lg:items-end">
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        leftIcon={<Edit3 />}
                                        onClick={() =>
                                            router.visit(
                                                route(
                                                    "plants.part-useds.edit",
                                                    [plant.id, partUsed.id]
                                                )
                                            )
                                        }
                                        tooltip="Edit bagian yang dimanfaatkan"
                                        animateOnHover={true}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        leftIcon={<Trash2 />}
                                        onClick={() =>
                                            setShowDeleteConfirm(partUsed.id)
                                        }
                                        loading={deletingId === partUsed.id}
                                        loadingText="Menghapus..."
                                        disabled={deletingId === partUsed.id}
                                        tooltip="Hapus bagian yang dimanfaatkan"
                                        animateOnHover={true}
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Delete Confirmation Modal */}
                <Modal
                    isOpen={!!showDeleteConfirm}
                    onClose={() => setShowDeleteConfirm(null)}
                    type="delete"
                    title="Hapus Bagian Dimanfaatkan"
                    description="Tindakan ini akan menghapus informasi bagian yang dimanfaatkan secara permanen dan tidak dapat dibatalkan."
                    itemName={
                        partUsedToDelete?.part || "bagian yang dimanfaatkan ini"
                    }
                    onSubmit={handleDelete}
                    isSubmitting={!!deletingId}
                />
            </motion.div>
        </div>
    );
}
