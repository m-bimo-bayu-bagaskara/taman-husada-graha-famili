"use client";

import { useState } from "react";
import {
    Camera,
    Check,
    X,
    Eye,
    Plus,
    ImageIcon,
    Trash2,
    Sparkles,
    Upload,
    FolderOpen,
    Leaf,
    TreePine,
    Flower,
} from "lucide-react";
import { router } from "@inertiajs/react";
import type { Plant, Gallery } from "@/types";
import { cn } from "@/lib/utils";
import Lightbox from "./Lightbox";
import FileInput from "@/Components/Input/File";
import Modal from "@/Components/Modal/Modal";

interface PlantGalleryProps {
    plant: Plant;
    galleries?: Gallery[];
}

export default function PlantGalleries({
    plant,
    galleries = [],
}: PlantGalleryProps) {
    const [isUploaderVisible, setIsUploaderVisible] = useState(
        galleries.length === 0
    );
    const [isSelectionMode, setIsSelectionMode] = useState(false);
    const [selectedImages, setSelectedImages] = useState<Set<number>>(
        new Set()
    );
    const [isUploading, setIsUploading] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // Prepare images for lightbox
    const lightboxImages = galleries.map((gallery, index) => ({
        id: gallery.id,
        url: `/storage/images/plants/galleries/${gallery.image_url}`,
        alt: `${plant.name} - Image ${index + 1}`,
        title: `${plant.name} - Gambar ${index + 1}`,
        description: `Dokumentasi visual tanaman ${plant.name}`,
    }));

    const toggleSelectionMode = () => {
        setIsSelectionMode(!isSelectionMode);
        setSelectedImages(new Set());
    };

    const toggleImageSelection = (galleryId: number) => {
        const newSelected = new Set(selectedImages);
        newSelected.has(galleryId)
            ? newSelected.delete(galleryId)
            : newSelected.add(galleryId);
        setSelectedImages(newSelected);
    };

    const selectAllImages = () => {
        if (selectedImages.size === galleries.length) {
            setSelectedImages(new Set());
        } else {
            setSelectedImages(new Set(galleries.map((img) => img.id)));
        }
    };

    const handleImageClick = (index: number) => {
        if (!isSelectionMode) {
            setCurrentImageIndex(index);
            setLightboxOpen(true);
        }
    };

    const handleFileChange = (files: FileList | null) => {
        setSelectedFiles(files);
    };

    const handleUpload = () => {
        if (!selectedFiles || selectedFiles.length === 0) return;

        setIsUploading(true);
        const formData = new FormData();

        Array.from(selectedFiles).forEach((file) => {
            formData.append(`images[]`, file);
        });

        router.post(route("plants.images.store", plant.id), formData, {
            onSuccess: () => {
                setSelectedFiles(null);
                // Hide uploader after successful upload
                setIsUploaderVisible(false);
            },
            onFinish: () => setIsUploading(false),
            preserveScroll: true,
        });
    };

    const handleDeleteSelected = () => {
        if (selectedImages.size === 0) return;
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        setIsDeleting(true);

        router.delete(route("plants.images.destroy-bulk", plant.id), {
            data: { gallery_ids: Array.from(selectedImages) },
            onSuccess: () => {
                setSelectedImages(new Set());
                setIsSelectionMode(false);
                setDeleteModalOpen(false);
            },
            onFinish: () => setIsDeleting(false),
            preserveScroll: true,
        });
    };

    const getDeleteModalDescription = () => {
        const count = selectedImages.size;
        return `${count} gambar yang dipilih akan dihapus secara permanen dari galeri tanaman ${plant.name}.`;
    };

    return (
        <div className="relative">
            {/* Nature Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-8 right-12 w-24 h-24 bg-gradient-to-br from-emerald-100/40 to-green-200/30 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-16 left-16 w-20 h-20 bg-gradient-to-br from-teal-100/50 to-emerald-200/40 rounded-full blur-lg animate-pulse delay-1000"></div>
                <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-br from-lime-100/60 to-green-100/50 rounded-full blur-md animate-pulse delay-500"></div>
            </div>

            <div className="relative p-6 lg:p-8 space-y-8">
                {/* Enhanced Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl flex items-center justify-center shadow-xl">
                                <Camera className="w-8 h-8 text-white" />
                            </div>
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                <Sparkles className="w-3 h-3 text-white" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-700 via-green-600 to-teal-600 bg-clip-text text-transparent">
                                Galeri Tanaman
                            </h3>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-200 shadow-sm">
                                    <ImageIcon className="w-4 h-4 text-emerald-600" />
                                    <span className="text-emerald-700 font-medium">
                                        {galleries.length} Gambar
                                    </span>
                                </div>
                                {isSelectionMode && (
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full border border-blue-200 shadow-sm animate-in slide-in-from-left duration-300">
                                        <Check className="w-4 h-4 text-blue-600" />
                                        <span className="text-blue-700 font-medium">
                                            {selectedImages.size} Dipilih
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Action Buttons */}
                    {galleries.length > 0 && (
                        <div className="flex flex-wrap gap-3">
                            {!isSelectionMode ? (
                                <>
                                    <button
                                        onClick={() =>
                                            setIsUploaderVisible(true)
                                        }
                                        className="group relative overflow-hidden px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <div className="relative flex items-center gap-2">
                                            <Plus className="w-5 h-5" />
                                            <span>Tambah Gambar</span>
                                        </div>
                                    </button>
                                    <button
                                        onClick={toggleSelectionMode}
                                        className="group px-6 py-3 bg-white/80 backdrop-blur-sm text-emerald-700 font-semibold rounded-2xl border-2 border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Check className="w-5 h-5" />
                                            <span>Kelola</span>
                                        </div>
                                    </button>
                                </>
                            ) : (
                                <div className="flex items-center gap-3 animate-in slide-in-from-right duration-300">
                                    <button
                                        onClick={selectAllImages}
                                        className="px-5 py-2.5 bg-blue-100 text-blue-700 font-semibold rounded-xl hover:bg-blue-200 transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                        {selectedImages.size ===
                                        galleries.length
                                            ? "Batal Pilih Semua"
                                            : "Pilih Semua"}
                                    </button>
                                    {selectedImages.size > 0 && (
                                        <button
                                            onClick={handleDeleteSelected}
                                            className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                        >
                                            <div className="flex items-center gap-2">
                                                <Trash2 className="w-4 h-4" />
                                                <span>
                                                    Hapus ({selectedImages.size}
                                                    )
                                                </span>
                                            </div>
                                        </button>
                                    )}
                                    <button
                                        onClick={toggleSelectionMode}
                                        className="p-3 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Enhanced Upload Area using FileInput Component */}
                {isUploaderVisible && (
                    <div className="animate-in slide-in-from-top duration-500">
                        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50/80 to-green-50/60 backdrop-blur-sm rounded-3xl border-2 border-emerald-200/50 shadow-xl">
                            {/* Nature Pattern Background */}
                            <div className="absolute inset-0 opacity-5">
                                <div className="absolute top-6 left-8">
                                    <Leaf className="w-16 h-16 text-emerald-600 transform rotate-12" />
                                </div>
                                <div className="absolute top-8 right-12">
                                    <TreePine className="w-12 h-12 text-green-600 transform -rotate-12" />
                                </div>
                                <div className="absolute bottom-8 left-1/4">
                                    <Flower className="w-10 h-10 text-emerald-600 transform rotate-45" />
                                </div>
                                <div className="absolute bottom-6 right-8">
                                    <Leaf className="w-14 h-14 text-green-600 transform -rotate-45" />
                                </div>
                            </div>

                            <div className="relative z-10 p-8">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                                            <Upload className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-emerald-800">
                                                Tambah Gambar Baru
                                            </h4>
                                            <p className="text-emerald-600 text-sm">
                                                Unggah gambar untuk melengkapi
                                                galeri tanaman {plant.name}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setIsUploaderVisible(false);
                                            setSelectedFiles(null);
                                        }}
                                        className="p-3 text-gray-500 rounded-full hover:bg-white/50 transition-all duration-200 shadow-sm hover:shadow-md"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                {/* File Input Component */}
                                <div className="space-y-6">
                                    <FileInput
                                        name="gallery_images"
                                        accept="image/*"
                                        multiple={true}
                                        maxFiles={10}
                                        maxSize={5 * 1024 * 1024} // 5MB
                                        onChange={handleFileChange}
                                        preview={true}
                                        dragDrop={true}
                                        size="lg"
                                        dropzoneText="Seret & Lepas Gambar Galeri"
                                        buttonText="Pilih Gambar"
                                        hint="Format: JPG, PNG, GIF • Maksimal 5MB per file • Hingga 10 gambar"
                                        className="gallery-file-input"
                                        validateFile={(file) => {
                                            // Custom validation untuk gambar galeri
                                            if (
                                                !file.type.startsWith("image/")
                                            ) {
                                                return "Hanya file gambar yang diperbolehkan";
                                            }

                                            if (file.size > 5 * 1024 * 1024) {
                                                return "Ukuran file terlalu besar (maksimal 5MB)";
                                            }

                                            return true;
                                        }}
                                    />

                                    {/* Upload Actions */}
                                    {selectedFiles &&
                                        selectedFiles.length > 0 && (
                                            <div className="flex justify-end gap-4 pt-4 border-t border-emerald-200/50">
                                                <button
                                                    onClick={() =>
                                                        setSelectedFiles(null)
                                                    }
                                                    className="px-6 py-3 text-gray-700 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
                                                >
                                                    Batal
                                                </button>
                                                <button
                                                    onClick={handleUpload}
                                                    disabled={isUploading}
                                                    className="group relative overflow-hidden px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                    <div className="relative flex items-center gap-2">
                                                        {isUploading ? (
                                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        ) : (
                                                            <Upload className="w-5 h-5" />
                                                        )}
                                                        <span>
                                                            {isUploading
                                                                ? "Mengunggah..."
                                                                : `Unggah ${selectedFiles.length} Gambar`}
                                                        </span>
                                                    </div>
                                                </button>
                                            </div>
                                        )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Enhanced Image Grid */}
                {galleries.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {galleries.map((image, index) => (
                            <div
                                key={image.id}
                                onClick={() =>
                                    isSelectionMode
                                        ? toggleImageSelection(image.id)
                                        : handleImageClick(index)
                                }
                                className={cn(
                                    "group relative cursor-pointer transition-all duration-300 animate-in zoom-in",
                                    isSelectionMode
                                        ? "hover:scale-105"
                                        : "hover:scale-110 hover:z-10",
                                    selectedImages.has(image.id) && "scale-95"
                                )}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div
                                    className={cn(
                                        "aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 border-3 transition-all duration-300 shadow-lg group-hover:shadow-xl",
                                        selectedImages.has(image.id)
                                            ? "border-emerald-400 ring-4 ring-emerald-200/50 shadow-emerald-200"
                                            : "border-transparent group-hover:border-emerald-300"
                                    )}
                                >
                                    <img
                                        src={`/storage/images/plants/galleries/${image.image_url}`}
                                        alt={`${plant.name} - Image ${image.id}`}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Enhanced Selection Overlay */}
                                {isSelectionMode ? (
                                    <div
                                        className={cn(
                                            "absolute inset-0 flex items-center justify-center transition-all duration-300 rounded-2xl",
                                            selectedImages.has(image.id)
                                                ? "bg-emerald-500/30 backdrop-blur-sm"
                                                : "bg-black/20 opacity-0 group-hover:opacity-100"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "w-8 h-8 rounded-full border-3 flex items-center justify-center transition-all duration-300 shadow-lg",
                                                selectedImages.has(image.id)
                                                    ? "bg-emerald-500 border-emerald-500 scale-110"
                                                    : "bg-white/90 border-white group-hover:scale-110"
                                            )}
                                        >
                                            {selectedImages.has(image.id) && (
                                                <Check className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-2xl">
                                        <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                                            <Eye className="w-6 h-6 text-gray-700" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    !isUploaderVisible && (
                        <div className="text-center py-20">
                            <div className="relative mb-8">
                                <div className="w-40 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto shadow-lg">
                                    <FolderOpen className="w-20 h-20 text-gray-400" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                                    <Camera className="w-8 h-8 text-white" />
                                </div>
                            </div>
                            <div className="space-y-4 mb-8">
                                <h4 className="text-3xl font-bold text-gray-800">
                                    Galeri Masih Kosong
                                </h4>
                                <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
                                    Jadilah yang pertama menambahkan dokumentasi
                                    visual untuk tanaman{" "}
                                    <span className="font-semibold text-emerald-700">
                                        {plant.name}
                                    </span>
                                </p>
                            </div>
                            <button
                                onClick={() => setIsUploaderVisible(true)}
                                className="group relative overflow-hidden px-10 py-5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative flex items-center gap-3">
                                    <Plus className="w-6 h-6" />
                                    <span className="text-lg">
                                        Tambah Gambar Pertama
                                    </span>
                                </div>
                            </button>
                        </div>
                    )
                )}

                {/* Lightbox Component */}
                <Lightbox
                    images={lightboxImages}
                    currentIndex={currentImageIndex}
                    isOpen={lightboxOpen}
                    onClose={() => setLightboxOpen(false)}
                    onNavigate={setCurrentImageIndex}
                    showNavigation={galleries.length > 1}
                    showInfo={true}
                    showDownload={true}
                    showShare={false}
                />

                {/* Delete Confirmation Modal */}
                <Modal
                    isOpen={deleteModalOpen}
                    onClose={() => setDeleteModalOpen(false)}
                    type="delete"
                    title="Hapus Gambar Galeri"
                    description={getDeleteModalDescription()}
                    onSubmit={confirmDelete}
                    isSubmitting={isDeleting}
                    itemName={`${selectedImages.size} gambar`}
                />
            </div>
        </div>
    );
}
