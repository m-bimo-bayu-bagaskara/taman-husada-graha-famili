import React, { useState } from "react";
import { Globe, Plus, Edit3, Trash2, Info, MapPin } from "lucide-react";
import { CommonName, Plant } from "@/types";
import { router } from "@inertiajs/react";
import Button from "@/Components/Button/Button";
import Modal from "@/Components/Modal/Modal";
import EmptyState from "@/Components/State/EmptyState";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface PlantCommonNamesProps {
    plant: Plant;
    commonNames?: CommonName[];
}

const PlantCommonNames: React.FC<PlantCommonNamesProps> = ({
    plant,
    commonNames = [],
}) => {
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(
        null
    );

    const handleDelete = () => {
        if (!showDeleteConfirm) return;

        setDeletingId(showDeleteConfirm);
        router.delete(
            route("plants.common-names.destroy", [plant.id, showDeleteConfirm]),
            {
                onSuccess: () => {
                    toast.success("Nama umum berhasil dihapus");
                    setShowDeleteConfirm(null);
                },
                onError: () => {
                    toast.error("Gagal menghapus nama umum");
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

    // Get the common name that's being deleted for the modal
    const nameToDelete = commonNames.find(
        (commonName) => commonName.id === showDeleteConfirm
    );

    if (commonNames.length === 0) {
        return (
            <div className="p-2 sm:p-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-200 via-indigo-100 to-white shadow-lg flex items-center justify-center">
                                <Globe className="w-7 h-7 text-blue-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                                    Nama Umum
                                </h2>
                                <p className="text-sm text-blue-700 mt-1">
                                    Nama lokal dan regional untuk{" "}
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
                                    route(
                                        "plants.common-names.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah nama umum baru"
                            animateOnHover={true}
                        >
                            Tambah Nama Umum
                        </Button>
                    </div>

                    {/*  Empty State */}
                    <EmptyState
                        variant="secondary"
                        size="md"
                        animated={true}
                        icon={<Globe className="w-20 h-20 text-blue-500" />}
                        title="Belum Ada Nama Umum"
                        description={
                            <div className="space-y-2">
                                <p>
                                    Tambahkan nama lokal atau regional yang
                                    digunakan masyarakat untuk menyebut tanaman{" "}
                                    <span className="font-semibold text-blue-700">
                                        {plant.name}
                                    </span>
                                </p>
                                <p className="text-sm">
                                    Setiap daerah mungkin memiliki sebutan yang
                                    berbeda untuk tanaman yang sama.
                                </p>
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
                                            "plants.common-names.create",
                                            plant.id
                                        )
                                    )
                                }
                                animateOnHover={true}
                                tooltip="Mulai menambahkan nama umum"
                            >
                                Tambah Nama Umum Pertama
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
                            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-200 via-indigo-100 to-white shadow-lg flex items-center justify-center">
                                <Globe className="w-7 h-7 text-blue-600 drop-shadow" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                                    Nama Umum
                                    <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                                        {commonNames.length}
                                    </span>
                                </h2>
                                <p className="text-sm text-blue-700 mt-1">
                                    Nama lokal dan regional untuk{" "}
                                    <span className="font-semibold">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="secondary"
                            size="md"
                            leftIcon={<Plus />}
                            onClick={() =>
                                router.visit(
                                    route(
                                        "plants.common-names.create",
                                        plant.id
                                    )
                                )
                            }
                            tooltip="Tambah nama umum baru"
                            animateOnHover={true}
                        >
                            Tambah Nama Umum
                        </Button>
                    </div>
                </motion.div>

                {/* Info Box */}
                <motion.div variants={itemVariants}>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 p-4 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                            <div className="flex-shrink-0">
                                <Info
                                    className="h-5 w-5 text-blue-600"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-blue-800 mb-1">
                                    Informasi Nama Umum
                                </h4>
                                <p className="text-sm text-blue-700 leading-relaxed">
                                    Nama lokal atau regional yang digunakan
                                    masyarakat untuk menyebut tanaman ini.
                                    Setiap daerah mungkin memiliki sebutan yang
                                    berbeda dengan asal usul dan makna
                                    tersendiri.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Common Names List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    {commonNames.map((commonName, index) => (
                        <motion.div
                            key={commonName.id}
                            variants={itemVariants}
                            className="bg-white rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-200"
                        >
                            {/* Common Name Card */}
                            <div className="p-6">
                                {/* Top Row - Main Info */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center space-x-4 flex-1">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                                                <Globe className="w-6 h-6 text-blue-600" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-1">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {commonName.name}
                                                </h3>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    #{index + 1}
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <p className="text-sm text-gray-600">
                                                    Nama umum tanaman
                                                </p>
                                                {commonName.location && (
                                                    <>
                                                        <span className="text-gray-300">
                                                            •
                                                        </span>
                                                        <div className="flex items-center space-x-1">
                                                            <MapPin className="w-3 h-3 text-gray-400" />
                                                            <span className="text-xs text-gray-500">
                                                                {
                                                                    commonName.location
                                                                }
                                                            </span>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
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
                                                        "plants.common-names.edit",
                                                        [
                                                            plant.id,
                                                            commonName.id,
                                                        ]
                                                    )
                                                )
                                            }
                                            tooltip="Edit nama umum"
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
                                                    commonName.id
                                                )
                                            }
                                            loading={
                                                deletingId === commonName.id
                                            }
                                            loadingText="Menghapus..."
                                            disabled={
                                                deletingId === commonName.id
                                            }
                                            tooltip="Hapus nama umum"
                                            animateOnHover={true}
                                        >
                                            Hapus
                                        </Button>
                                    </div>
                                </div>

                                {/* Bottom Row - Metadata */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-xs text-gray-500 space-x-4">
                                        {commonName.created_at && (
                                            <span className="flex items-center gap-1">
                                                <span>Ditambahkan:</span>
                                                <time
                                                    dateTime={
                                                        commonName.created_at
                                                    }
                                                >
                                                    {new Date(
                                                        commonName.created_at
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
                                        {commonName.updated_at &&
                                            commonName.updated_at !==
                                                commonName.created_at && (
                                                <span className="flex items-center gap-1">
                                                    <span>Diperbarui:</span>
                                                    <time
                                                        dateTime={
                                                            commonName.updated_at
                                                        }
                                                    >
                                                        {new Date(
                                                            commonName.updated_at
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

                                    {/* Location info if available */}
                                    {commonName.location && (
                                        <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                                            📍 {commonName.location}
                                        </div>
                                    )}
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
                    title="Hapus Nama Umum"
                    description="Tindakan ini akan menghapus nama umum secara permanen dan tidak dapat dibatalkan."
                    itemName={nameToDelete?.name || "nama umum ini"}
                    onSubmit={handleDelete}
                    isSubmitting={!!deletingId}
                />
            </motion.div>
        </div>
    );
};

export default PlantCommonNames;
