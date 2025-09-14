import React, { useState } from "react";
import {
    Heart,
    Plus,
    Edit3,
    Trash2,
    Info,
    AlertTriangle,
    Stethoscope,
    Pill,
    Cross,
} from "lucide-react";
import { Plant, MedicalUse } from "@/types";
import Button from "@/Components/Button/Button";
import Modal from "@/Components/Modal/Modal";
import EmptyState from "@/Components/State/EmptyState";
import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PlantMedicalUsesProps {
    plant: Plant;
    medicalUses?: MedicalUse[];
}

export default function PlantMedicalUses({
    plant,
    medicalUses = [],
}: PlantMedicalUsesProps) {
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(
        null
    );

    const handleDelete = () => {
        if (!showDeleteConfirm) return;

        setDeletingId(showDeleteConfirm);
        router.delete(
            route("plants.medical-uses.destroy", [plant.id, showDeleteConfirm]),
            {
                onSuccess: () => {
                    toast.success("Manfaat medis berhasil dihapus");
                    setShowDeleteConfirm(null);
                },
                onError: () => {
                    toast.error("Gagal menghapus manfaat medis");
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

    // Get the medical use that's being deleted for the modal
    const medicalUseToDelete = medicalUses.find(
        (medicalUse) => medicalUse.id === showDeleteConfirm
    );

    if (medicalUses.length === 0) {
        return (
            <div className="p-2 sm:p-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-red-200 via-pink-100 to-white shadow-lg flex items-center justify-center">
                                <Heart className="w-7 h-7 text-red-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Manfaat Medis
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Khasiat dan manfaat medis tanaman{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="danger"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route(
                                        "plants.medical-uses.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah manfaat medis baru"
                            animateOnHover={true}
                        >
                            Tambah Manfaat Medis
                        </Button>
                    </div>

                    {/* Enhanced Empty State */}
                    <EmptyState
                        variant="danger"
                        size="lg"
                        animated={true}
                        icon={
                            <div className="relative">
                                <Heart className="w-20 h-20 text-red-500" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                                    <Cross className="w-4 h-4 text-red-600" />
                                </div>
                            </div>
                        }
                        title="Belum Ada Manfaat Medis"
                        description={
                            <div className="space-y-3">
                                <p>
                                    Tambahkan informasi khasiat dan manfaat
                                    medis tanaman{" "}
                                    <span className="font-semibold text-red-700">
                                        {plant.name}
                                    </span>
                                </p>
                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                                    <div className="flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-amber-700 leading-relaxed">
                                            Informasi ini bersifat edukatif dan
                                            tidak menggantikan konsultasi medis
                                            profesional. Selalu konsultasikan
                                            dengan ahli kesehatan.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        }
                        action={
                            <Button
                                variant="danger"
                                size="lg"
                                gradient={true}
                                leftIcon={<Plus />}
                                onClick={() =>
                                    router.visit(
                                        route(
                                            "plants.medical-uses.create",
                                            plant.id
                                        )
                                    )
                                }
                                animateOnHover={true}
                                tooltip="Mulai menambahkan manfaat medis"
                            >
                                Tambah Manfaat Medis Pertama
                            </Button>
                        }
                        showBackground={true}
                        className="min-h-[350px]"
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
                            <div className="p-3 rounded-xl bg-gradient-to-br from-red-200 via-pink-100 to-white shadow-lg flex items-center justify-center">
                                <Heart className="w-7 h-7 text-red-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Manfaat Medis
                                    <span className="text-sm bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                                        {medicalUses.length}
                                    </span>
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Khasiat dan manfaat medis tanaman{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="danger"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route(
                                        "plants.medical-uses.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah manfaat medis baru"
                            animateOnHover={true}
                        >
                            Tambah Manfaat Medis
                        </Button>
                    </div>
                </motion.div>

                {/* Enhanced Warning Box */}
                <motion.div variants={itemVariants}>
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 p-4 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                            <div className="flex-shrink-0">
                                <AlertTriangle
                                    className="h-5 w-5 text-amber-600"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-amber-800 mb-1">
                                    Penting untuk Diperhatikan
                                </h4>
                                <p className="text-sm text-amber-700 leading-relaxed">
                                    Informasi manfaat medis ini bersifat
                                    edukatif dan tidak menggantikan konsultasi
                                    medis profesional. Selalu konsultasikan
                                    dengan ahli kesehatan sebelum menggunakan
                                    tanaman untuk tujuan medis.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Info Box */}
                <motion.div variants={itemVariants}>
                    <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-400 p-4 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                            <div className="flex-shrink-0">
                                <Stethoscope
                                    className="h-5 w-5 text-red-600"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-red-800 mb-1">
                                    Informasi Khasiat Medis
                                </h4>
                                <p className="text-sm text-red-700 leading-relaxed">
                                    Khasiat dan manfaat medis yang terbukti dari
                                    tanaman ini. Setiap informasi mencakup nama
                                    penyakit atau kondisi kesehatan yang dapat
                                    diatasi beserta penjelasan manfaatnya.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Medical Uses List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    {medicalUses.map((medicalUse, index) => (
                        <motion.div
                            key={medicalUse.id}
                            variants={itemVariants}
                            className="bg-white rounded-xl border border-red-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-red-200"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                <div className="flex-1">
                                    {/* Medical Use Header */}
                                    <div className="flex items-start space-x-4 mb-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-pink-100 rounded-xl flex items-center justify-center">
                                                <Pill className="w-6 h-6 text-red-600" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {medicalUse.name}
                                                </h3>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    #{index + 1}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600 mb-3">
                                                Manfaat medis dan khasiat
                                                penyembuhan
                                            </p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {medicalUse.description && (
                                        <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 mb-4 border border-red-100">
                                            <h4 className="text-sm font-medium text-red-900 mb-2 flex items-center space-x-2">
                                                <Info className="w-4 h-4 text-red-600" />
                                                <span>Deskripsi Manfaat</span>
                                            </h4>
                                            <p className="text-sm text-red-800 leading-relaxed whitespace-pre-wrap">
                                                {medicalUse.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Enhanced Metadata */}
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                        {medicalUse.created_at && (
                                            <span className="flex items-center gap-1">
                                                <span>Ditambahkan:</span>
                                                <time
                                                    dateTime={
                                                        medicalUse.created_at
                                                    }
                                                >
                                                    {new Date(
                                                        medicalUse.created_at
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
                                        {medicalUse.updated_at &&
                                            medicalUse.updated_at !==
                                                medicalUse.created_at && (
                                                <span className="flex items-center gap-1">
                                                    <span>Diperbarui:</span>
                                                    <time
                                                        dateTime={
                                                            medicalUse.updated_at
                                                        }
                                                    >
                                                        {new Date(
                                                            medicalUse.updated_at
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
                                                    "plants.medical-uses.edit",
                                                    [plant.id, medicalUse.id]
                                                )
                                            )
                                        }
                                        tooltip="Edit manfaat medis"
                                        animateOnHover={true}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        leftIcon={<Trash2 />}
                                        onClick={() =>
                                            setShowDeleteConfirm(medicalUse.id)
                                        }
                                        loading={deletingId === medicalUse.id}
                                        loadingText="Menghapus..."
                                        disabled={deletingId === medicalUse.id}
                                        tooltip="Hapus manfaat medis"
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
                    title="Hapus Manfaat Medis"
                    description="Tindakan ini akan menghapus informasi manfaat medis secara permanen dan tidak dapat dibatalkan."
                    itemName={medicalUseToDelete?.name || "manfaat medis ini"}
                    onSubmit={handleDelete}
                    isSubmitting={!!deletingId}
                />
            </motion.div>
        </div>
    );
}
