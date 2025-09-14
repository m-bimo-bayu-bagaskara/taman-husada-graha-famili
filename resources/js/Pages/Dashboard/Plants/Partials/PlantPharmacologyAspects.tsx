import React, { useState } from "react";
import {
    Info,
    FlaskConical,
    Plus,
    Edit3,
    Trash2,
    AlertTriangle,
    Beaker,
    Atom,
} from "lucide-react";
import { Plant, PharmacologyAspect } from "@/types";
import Button from "@/Components/Button/Button";
import Modal from "@/Components/Modal/Modal";
import EmptyState from "@/Components/State/EmptyState";
import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PlantPharmacologyProps {
    plant: Plant;
    pharmacology_aspects?: PharmacologyAspect[];
}

export default function PlantPharmacology({
    plant,
    pharmacology_aspects = [],
}: PlantPharmacologyProps) {
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(
        null
    );

    const handleDelete = () => {
        if (!showDeleteConfirm) return;

        setDeletingId(showDeleteConfirm);
        router.delete(
            route("plants.pharmacology-aspects.destroy", [
                plant.id,
                showDeleteConfirm,
            ]),
            {
                onSuccess: () => {
                    toast.success("Aspek farmakologi berhasil dihapus");
                    setShowDeleteConfirm(null);
                },
                onError: () => {
                    toast.error("Gagal menghapus aspek farmakologi");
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

    // Get the aspect that's being deleted for the modal
    const aspectToDelete = pharmacology_aspects.find(
        (aspect) => aspect.id === showDeleteConfirm
    );

    if (pharmacology_aspects.length === 0) {
        return (
            <div className="p-2 sm:p-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-200 via-teal-100 to-white shadow-lg flex items-center justify-center">
                                <FlaskConical className="w-7 h-7 text-emerald-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Aspek Farmakologi
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Informasi penting mengenai keamanan dan
                                    penggunaan untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="primary"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route(
                                        "plants.pharmacology-aspects.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah aspek farmakologi baru"
                            animateOnHover={true}
                        >
                            Tambah Aspek Farmakologi
                        </Button>
                    </div>

                    {/* Enhanced Empty State */}
                    <EmptyState
                        variant="primary"
                        size="lg"
                        animated={true}
                        icon={
                            <div className="relative">
                                <FlaskConical className="w-20 h-20 text-emerald-500" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                                    <Atom className="w-4 h-4 text-emerald-600" />
                                </div>
                            </div>
                        }
                        title="Belum Ada Aspek Farmakologi"
                        description={
                            <div className="space-y-3">
                                <p>
                                    Tambahkan informasi farmakologi penting
                                    mengenai keamanan dan penggunaan tanaman{" "}
                                    <span className="font-semibold text-emerald-700">
                                        {plant.name}
                                    </span>
                                </p>
                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                                    <div className="flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-amber-700 leading-relaxed">
                                            Informasi ini bersifat edukatif dan
                                            tidak menggantikan konsultasi medis
                                            profesional.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        }
                        action={
                            <Button
                                variant="primary"
                                size="lg"
                                gradient={true}
                                leftIcon={<Plus />}
                                onClick={() =>
                                    router.visit(
                                        route(
                                            "plants.pharmacology-aspects.create",
                                            plant.id
                                        )
                                    )
                                }
                                animateOnHover={true}
                                tooltip="Mulai menambahkan aspek farmakologi"
                            >
                                Tambah Aspek Farmakologi Pertama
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
                            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-200 via-teal-100 to-white shadow-lg flex items-center justify-center">
                                <FlaskConical className="w-7 h-7 text-emerald-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 flex items-center gap-2">
                                    Aspek Farmakologi
                                    <span className="text-sm bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
                                        {pharmacology_aspects.length}
                                    </span>
                                </h2>
                                <p className="text-sm text-emerald-700 mt-1">
                                    Informasi penting mengenai keamanan dan
                                    penggunaan untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="primary"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route(
                                        "plants.pharmacology-aspects.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah aspek farmakologi baru"
                            animateOnHover={true}
                        >
                            Tambah Aspek Farmakologi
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
                                    Informasi farmakologi ini bersifat edukatif
                                    dan tidak menggantikan konsultasi medis
                                    profesional. Selalu konsultasikan dengan
                                    ahli kesehatan sebelum penggunaan medis atau
                                    terapeutik.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Pharmacology Aspects List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    {pharmacology_aspects.map((aspect, index) => (
                        <motion.div
                            key={aspect.id}
                            variants={itemVariants}
                            className="bg-white rounded-xl border border-emerald-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:border-emerald-200"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                <div className="flex-1">
                                    {/* Pharmacology Type Header */}
                                    <div className="flex items-start space-x-4 mb-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
                                                <Beaker className="w-6 h-6 text-emerald-600" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {aspect.pharmacology_type
                                                        ?.name ||
                                                        "Jenis Tidak Diketahui"}
                                                </h3>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                                    #{index + 1}
                                                </span>
                                            </div>
                                            {aspect.pharmacology_type
                                                ?.description && (
                                                <p className="text-sm text-gray-600 mb-3 italic bg-gray-50 p-2 rounded-lg">
                                                    {
                                                        aspect.pharmacology_type
                                                            .description
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {aspect.description && (
                                        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 mb-4 border border-emerald-100">
                                            <h4 className="text-sm font-medium text-emerald-900 mb-2 flex items-center space-x-2">
                                                <Info className="w-4 h-4 text-emerald-600" />
                                                <span>Deskripsi Detail</span>
                                            </h4>
                                            <p className="text-sm text-emerald-800 leading-relaxed whitespace-pre-wrap">
                                                {aspect.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Enhanced Metadata */}
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                                        {aspect.created_at && (
                                            <span className="flex items-center gap-1">
                                                <span>Ditambahkan:</span>
                                                <time
                                                    dateTime={aspect.created_at}
                                                >
                                                    {new Date(
                                                        aspect.created_at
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
                                        {aspect.updated_at &&
                                            aspect.updated_at !==
                                                aspect.created_at && (
                                                <span className="flex items-center gap-1">
                                                    <span>Diperbarui:</span>
                                                    <time
                                                        dateTime={
                                                            aspect.updated_at
                                                        }
                                                    >
                                                        {new Date(
                                                            aspect.updated_at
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
                                                    "plants.pharmacology-aspects.edit",
                                                    [plant.id, aspect.id]
                                                )
                                            )
                                        }
                                        tooltip="Edit aspek farmakologi"
                                        animateOnHover={true}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        leftIcon={<Trash2 />}
                                        onClick={() =>
                                            setShowDeleteConfirm(aspect.id)
                                        }
                                        loading={deletingId === aspect.id}
                                        loadingText="Menghapus..."
                                        disabled={deletingId === aspect.id}
                                        tooltip="Hapus aspek farmakologi"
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
                    title="Hapus Aspek Farmakologi"
                    description="Tindakan ini akan menghapus aspek farmakologi secara permanen dan tidak dapat dibatalkan."
                    itemName={
                        aspectToDelete?.pharmacology_type?.name ||
                        "aspek farmakologi ini"
                    }
                    onSubmit={handleDelete}
                    isSubmitting={!!deletingId}
                />

                {/* Enhanced Background decorations */}
                <div className="absolute -top-4 -right-4 opacity-5 pointer-events-none">
                    <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-2xl animate-pulse"></div>
                </div>
                <div className="absolute -bottom-8 -left-8 opacity-3 pointer-events-none">
                    <div className="w-24 h-24 bg-gradient-to-br from-teal-300 to-emerald-400 rounded-full blur-xl animate-pulse delay-1000"></div>
                </div>
            </motion.div>
        </div>
    );
}
