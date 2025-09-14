"use client";

import React, { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import {
    X,
    ZoomIn,
    ZoomOut,
    RotateCw,
    Download,
    ChevronLeft,
    ChevronRight,
    Maximize,
    Minimize,
    Info,
    Share2,
    Copy,
    Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface LightboxProps {
    images: Array<{
        id: number;
        url: string;
        alt?: string;
        title?: string;
        description?: string;
    }>;
    currentIndex: number;
    isOpen: boolean;
    onClose: () => void;
    onNavigate?: (index: number) => void;
    showNavigation?: boolean;
    showInfo?: boolean;
    showDownload?: boolean;
    showShare?: boolean;
    className?: string;
}

const Lightbox: React.FC<LightboxProps> = ({
    images,
    currentIndex,
    isOpen,
    onClose,
    onNavigate,
    showNavigation = true,
    showInfo = true,
    showDownload = true,
    showShare = false,
    className = "",
}) => {
    const [scale, setScale] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const [showImageInfo, setShowImageInfo] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isCopied, setIsCopied] = useState(false);
    const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    const currentImage = images[currentIndex];

    // Reset states when image changes
    useEffect(() => {
        if (isOpen) {
            setScale(1);
            setRotation(0);
            setDragPosition({ x: 0, y: 0 });
            setIsLoading(true);
            setShowControls(true);
        }
    }, [currentIndex, isOpen]);

    // Keyboard controls
    const handleKeyPress = useCallback(
        (event: KeyboardEvent) => {
            if (!isOpen) return;

            switch (event.key) {
                case "Escape":
                    onClose();
                    break;
                case "ArrowLeft":
                    if (showNavigation && onNavigate && currentIndex > 0) {
                        onNavigate(currentIndex - 1);
                    }
                    break;
                case "ArrowRight":
                    if (
                        showNavigation &&
                        onNavigate &&
                        currentIndex < images.length - 1
                    ) {
                        onNavigate(currentIndex + 1);
                    }
                    break;
                case "+":
                case "=":
                    zoomIn();
                    break;
                case "-":
                    zoomOut();
                    break;
                case "r":
                case "R":
                    rotateImage();
                    break;
                case "f":
                case "F":
                    toggleFullscreen();
                    break;
                case "i":
                case "I":
                    if (showInfo) setShowImageInfo(!showImageInfo);
                    break;
                default:
                    break;
            }
        },
        [
            isOpen,
            currentIndex,
            images.length,
            onClose,
            onNavigate,
            showNavigation,
            showInfo,
        ]
    );

    useEffect(() => {
        document.addEventListener("keydown", handleKeyPress);
        return () => document.removeEventListener("keydown", handleKeyPress);
    }, [handleKeyPress]);

    // Prevent body scroll and handle fullscreen
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            // Auto-hide controls after 3 seconds
            const timer = setTimeout(() => setShowControls(false), 3000);
            return () => {
                document.body.style.overflow = "unset";
                clearTimeout(timer);
            };
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen, currentIndex]);

    // Control functions
    const zoomIn = () => setScale((prev) => Math.min(prev + 0.25, 4));
    const zoomOut = () => setScale((prev) => Math.max(prev - 0.25, 0.25));
    const rotateImage = () => setRotation((prev) => (prev + 90) % 360);
    const resetTransform = () => {
        setScale(1);
        setRotation(0);
        setDragPosition({ x: 0, y: 0 });
    };

    const toggleFullscreen = async () => {
        try {
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
                setIsFullscreen(true);
            } else {
                await document.exitFullscreen();
                setIsFullscreen(false);
            }
        } catch (error) {
            console.error("Fullscreen error:", error);
        }
    };

    const handleDownload = async () => {
        try {
            const response = await fetch(currentImage.url);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = currentImage.title || `image-${currentImage.id}`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            toast.success("Gambar berhasil diunduh!");
        } catch (error) {
            toast.error("Gagal mengunduh gambar");
        }
    };

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(currentImage.url);
            setIsCopied(true);
            toast.success("Link gambar disalin!");
            setTimeout(() => setIsCopied(false), 2000);
        } catch (error) {
            toast.error("Gagal menyalin link");
        }
    };

    const handleMouseMove = () => {
        setShowControls(true);
    };

    const handleImageLoad = () => {
        setIsLoading(false);
    };

    const handleNavigation = (direction: "prev" | "next") => {
        if (!onNavigate) return;

        if (direction === "prev" && currentIndex > 0) {
            onNavigate(currentIndex - 1);
        } else if (direction === "next" && currentIndex < images.length - 1) {
            onNavigate(currentIndex + 1);
        }
    };

    // Mouse wheel zoom
    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        if (e.deltaY < 0) {
            zoomIn();
        } else {
            zoomOut();
        }
    };

    if (!isOpen || !currentImage) return null;

    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center ${className}`}
                style={{ zIndex: 9999 }}
                onMouseMove={handleMouseMove}
                onClick={onClose}
            >
                {/* Loading Spinner */}
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Top Controls */}
                <AnimatePresence>
                    {showControls && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20"
                        >
                            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-2xl">
                                {/* Zoom Controls */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        zoomOut();
                                    }}
                                    className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    title="Zoom Out (-)"
                                >
                                    <ZoomOut className="w-4 h-4" />
                                </button>

                                <span className="text-white/80 text-sm font-medium min-w-[50px] text-center">
                                    {Math.round(scale * 100)}%
                                </span>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        zoomIn();
                                    }}
                                    className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    title="Zoom In (+)"
                                >
                                    <ZoomIn className="w-4 h-4" />
                                </button>

                                <div className="w-px h-6 bg-white/20"></div>

                                {/* Transform Controls */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        rotateImage();
                                    }}
                                    className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    title="Rotate (R)"
                                >
                                    <RotateCw className="w-4 h-4" />
                                </button>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        resetTransform();
                                    }}
                                    className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 text-xs px-3"
                                    title="Reset"
                                >
                                    Reset
                                </button>

                                <div className="w-px h-6 bg-white/20"></div>

                                {/* Action Controls */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFullscreen();
                                    }}
                                    className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    title="Fullscreen (F)"
                                >
                                    {isFullscreen ? (
                                        <Minimize className="w-4 h-4" />
                                    ) : (
                                        <Maximize className="w-4 h-4" />
                                    )}
                                </button>

                                {showInfo && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowImageInfo(!showImageInfo);
                                        }}
                                        className={`p-2 hover:bg-white/10 rounded-lg transition-all duration-200 ${
                                            showImageInfo
                                                ? "text-blue-400"
                                                : "text-white/80 hover:text-white"
                                        }`}
                                        title="Info (I)"
                                    >
                                        <Info className="w-4 h-4" />
                                    </button>
                                )}

                                {showShare && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleShare();
                                        }}
                                        className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                        title="Share"
                                    >
                                        {isCopied ? (
                                            <Check className="w-4 h-4 text-green-400" />
                                        ) : (
                                            <Share2 className="w-4 h-4" />
                                        )}
                                    </button>
                                )}

                                {showDownload && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownload();
                                        }}
                                        className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                        title="Download"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Close Button */}
                <AnimatePresence>
                    {showControls && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={onClose}
                            className="absolute top-4 right-4 w-12 h-12 bg-black/80 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/90 transition-all duration-200 shadow-2xl hover:scale-110 z-20"
                            title="Close (ESC)"
                        >
                            <X className="w-6 h-6" />
                        </motion.button>
                    )}
                </AnimatePresence>

                {/* Navigation Arrows */}
                {showNavigation && images.length > 1 && (
                    <>
                        <AnimatePresence>
                            {showControls && currentIndex > 0 && (
                                <motion.button
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleNavigation("prev");
                                    }}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/80 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/90 transition-all duration-200 shadow-2xl hover:scale-110 z-20"
                                    title="Previous (←)"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </motion.button>
                            )}
                        </AnimatePresence>

                        <AnimatePresence>
                            {showControls &&
                                currentIndex < images.length - 1 && (
                                    <motion.button
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleNavigation("next");
                                        }}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/80 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/90 transition-all duration-200 shadow-2xl hover:scale-110 z-20"
                                        title="Next (→)"
                                    >
                                        <ChevronRight className="w-6 h-6" />
                                    </motion.button>
                                )}
                        </AnimatePresence>
                    </>
                )}

                {/* Image Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="relative max-w-full max-h-full"
                    onWheel={handleWheel}
                >
                    <img
                        src={currentImage.url}
                        alt={currentImage.alt || `Image ${currentIndex + 1}`}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-all duration-300 select-none"
                        style={{
                            transform: `scale(${scale}) rotate(${rotation}deg) translate(${dragPosition.x}px, ${dragPosition.y}px)`,
                            maxWidth: "90vw",
                            maxHeight: "90vh",
                            cursor: scale > 1 ? "grab" : "default",
                        }}
                        onClick={(e) => e.stopPropagation()}
                        onLoad={handleImageLoad}
                        draggable={false}
                    />
                </motion.div>

                {/* Image Info Panel */}
                <AnimatePresence>
                    {showImageInfo &&
                        showInfo &&
                        (currentImage.title || currentImage.description) && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="absolute bottom-4 left-4 right-4 max-w-md mx-auto z-20"
                            >
                                <div className="bg-black/80 backdrop-blur-md rounded-2xl p-4 shadow-2xl">
                                    {currentImage.title && (
                                        <h3 className="text-white font-semibold mb-2">
                                            {currentImage.title}
                                        </h3>
                                    )}
                                    {currentImage.description && (
                                        <p className="text-white/80 text-sm">
                                            {currentImage.description}
                                        </p>
                                    )}
                                    <div className="flex items-center justify-between mt-3 text-xs text-white/60">
                                        <span>
                                            {currentIndex + 1} of{" "}
                                            {images.length}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                </AnimatePresence>

                {/* Image Counter */}
                {showNavigation && images.length > 1 && (
                    <AnimatePresence>
                        {showControls && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20"
                            >
                                <div className="bg-black/80 backdrop-blur-md rounded-full px-4 py-2 shadow-2xl">
                                    <span className="text-white/80 text-sm font-medium">
                                        {currentIndex + 1} / {images.length}
                                    </span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}

                {/* Keyboard Shortcuts Help */}
                <AnimatePresence>
                    {showControls && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="absolute bottom-4 right-4 z-20"
                        >
                            <div className="bg-black/60 backdrop-blur-md rounded-xl px-3 py-2 shadow-2xl">
                                <p className="text-white/60 text-xs">
                                    Press{" "}
                                    <kbd className="px-1 py-0.5 bg-white/20 rounded text-xs">
                                        ESC
                                    </kbd>{" "}
                                    to close
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

export default Lightbox;
