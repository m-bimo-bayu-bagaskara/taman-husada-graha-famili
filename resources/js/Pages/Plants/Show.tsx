"use client";

import type React from "react";
import { useState, useMemo, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    BookOpen,
    Leaf,
    Microscope,
    MapPin,
    Camera,
    MessageCircle,
    Eye,
    Calendar,
    Tag,
    Download,
    ChevronRight,
    Globe,
    Heart,
} from "lucide-react";
import { Button } from "@/Components/Button";
import type { Plant, User, Zone } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import AspectPharmacologies from "./Partials/AspectPharmacologies";
import Comments from "./Partials/Comments";
import CommonNames from "./Partials/CommonNames";
import Galleries from "./Partials/Galleries";
import Habitats from "./Partials/Habitats";
import Overview from "./Partials/Overview";
import PartUseds from "./Partials/PartUseds";
import PdfGenerator from "./Partials/PdfGenerator";
import TableOfContents from "./Partials/TableOfContents";
import Taxonomy from "./Partials/Taxonomy";
import MedicalUses from "./Partials/MedicalUses";

interface ShowProps {
    plant: Plant;
    user?: User | null;
    zones?: Zone[];
}

interface SectionItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
    hasData: boolean;
}

export default function Show({ plant, user, zones }: ShowProps) {
    const [activeSection, setActiveSection] = useState("overview");
    const [scrollProgress, setScrollProgress] = useState(0);

    // Definisikan semua bagian dengan validasi data
    const sections: SectionItem[] = useMemo(() => {
        return [
            {
                id: "overview",
                label: "Overview",
                icon: Eye,
                hasData: true,
            },
            {
                id: "common-names",
                label: "Nama Umum",
                icon: Globe,
                count: plant.common_names?.length || 0,
                hasData: !!(
                    plant.common_names && plant.common_names.length > 0
                ),
            },
            {
                id: "medical-uses",
                label: "Kegunaan Medis",
                icon: Heart,
                count: plant.medical_uses?.length || 0,
                hasData: !!(
                    plant.medical_uses && plant.medical_uses.length > 0
                ),
            },
            {
                id: "taxonomy",
                label: "Taksonomi",
                icon: BookOpen,
                hasData: !!(
                    plant.species?.genus?.family?.order?.class?.phylum
                        ?.kingdom ||
                    plant.species?.genus?.family?.order?.class?.phylum ||
                    plant.species?.genus?.family?.order?.class ||
                    plant.species?.genus?.family?.order ||
                    plant.species?.genus?.family ||
                    plant.species?.genus ||
                    plant.species
                ),
            },
            {
                id: "pharmacology",
                label: "Aspek Farmakologi",
                icon: Microscope,
                count: plant.pharmacology_aspects?.length || 0,
                hasData: !!(
                    plant.pharmacology_aspects &&
                    plant.pharmacology_aspects.length > 0
                ),
            },
            {
                id: "part-useds",
                label: "Bagian yang Digunakan",
                icon: Leaf,
                count: plant.part_useds?.length || 0,
                hasData: !!(plant.part_useds && plant.part_useds.length > 0),
            },
            {
                id: "habitats",
                label: "Habitat",
                icon: MapPin,
                count: plant.habitats?.length || 0,
                hasData: !!(plant.habitats && plant.habitats.length > 0),
            },
            {
                id: "galleries",
                label: "Galeri",
                icon: Camera,
                count: plant.galleries?.length || 0,
                hasData: !!(plant.galleries && plant.galleries.length > 0),
            },
            {
                id: "comments",
                label: "Komentar",
                icon: MessageCircle,
                count: plant.comments?.length || 0,
                hasData: true, // Selalu tampilkan bagian komentar
            },
        ].filter((section) => section.hasData);
    }, [plant]);

    // Handler scroll ke bagian
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(`section-${sectionId}`);
        if (element) {
            // Sesuaikan offsetTop agar TOC tidak menutupi bagian saat di-scroll
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth",
            });
            setActiveSection(sectionId);
        }
    };

    // Tangani progres scroll dan deteksi bagian aktif
    useEffect(() => {
        const handleScroll = () => {
            // Hitung progres scroll (tetap di sini jika Anda ingin menggunakannya di tempat lain)
            const winScroll =
                document.body.scrollTop || document.documentElement.scrollTop;
            const height =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            setScrollProgress(scrolled);

            // Deteksi bagian aktif
            let currentSection = "overview";
            // Iterasi dari bagian terakhir ke pertama
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                const element = document.getElementById(
                    `section-${section.id}`
                );
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // Jika bagian atas berada dalam viewport (atau sedikit di atas)
                    // dan belum sepenuhnya melewati bagian bawah viewport
                    if (rect.top <= 200 && rect.bottom > 0) {
                        // Offset 200px untuk header sticky (jika ada) atau penyesuaian tampilan
                        currentSection = section.id;
                        break; // Ditemukan bagian teratas yang terlihat, berhenti
                    }
                }
            }
            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        // Periksa awal saat mount
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [sections]);

    // Handler Pembuatan PDF
    const handleGeneratePDF = () => {
        window.dispatchEvent(new CustomEvent("generatePDF"));
    };

    // Varian animasi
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
        <GuestLayout
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
            className="bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
        >
            <Head title={`${plant.name} - Detail Tanaman`} />
            <PdfGenerator plant={plant} />
            <motion.div
                className="min-h-screen relative py-16"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Bagian Hero */}
                <motion.section
                    className="relative py-16 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 overflow-hidden"
                    variants={itemVariants}
                >
                    {/* Dekorasi Latar Belakang */}
                    <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                            className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 0.5, 0.3],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                            }}
                        />
                        <motion.div
                            className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl"
                            animate={{
                                scale: [1.2, 1, 1.2],
                                opacity: [0.2, 0.4, 0.2],
                            }}
                            transition={{
                                duration: 10,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                                delay: 2,
                            }}
                        />
                    </div>
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
                            {/* Gambar Tanaman */}
                            <motion.div
                                className="flex-shrink-0 w-full lg:w-auto flex justify-center"
                                initial={{
                                    opacity: 0,
                                    scale: 0.8,
                                    rotateY: -15,
                                }}
                                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <div className="relative group perspective-1000">
                                    {/* Efek Cahaya */}
                                    <div className="absolute -inset-6 bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                                    {/* Gambar Utama */}
                                    <div className="relative transform group-hover:scale-105 transition-transform duration-500">
                                        <img
                                            src={`/storage/images/plants/${plant.thumbnail}`}
                                            alt={plant.name}
                                            className="w-72 h-72 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white/30 backdrop-blur-sm"
                                            loading="eager"
                                        />
                                        {/* Gradien Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 rounded-2xl" />
                                        {/* Badge Kode QR (jika ada) */}
                                        {plant.qr_uuid && (
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-lg">
                                                <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center">
                                                    <span className="text-white text-xs font-bold">
                                                        QR
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                            {/* Informasi Tanaman */}
                            <motion.div
                                className="flex-1 text-white text-center lg:text-left max-w-2xl"
                                variants={itemVariants}
                            >
                                {/* Badge Kategori Tanaman */}
                                <motion.div
                                    className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-6"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                >
                                    <Leaf className="w-4 h-4 text-emerald-200" />
                                    <span className="text-sm font-medium text-emerald-100">
                                        Tanaman Obat Tradisional
                                    </span>
                                </motion.div>
                                {/* Nama Tanaman */}
                                <motion.h1
                                    className="text-4xl lg:text-6xl font-serif font-bold mb-4 leading-tight"
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                >
                                    {plant.name}
                                </motion.h1>
                                {/* Nama Ilmiah */}
                                <motion.div
                                    className="mb-6"
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.5 }}
                                >
                                    <p className="text-xl lg:text-3xl font-light italic text-emerald-100 mb-2">
                                        {plant.scientific_name}
                                    </p>
                                    <div className="w-24 h-1 bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full mx-auto lg:mx-0" />
                                </motion.div>
                                {/* Informasi Meta */}
                                <motion.div
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
                                    variants={itemVariants}
                                >
                                    {/* Info Zona */}
                                    {plant.zone && (
                                        <div className="flex items-center justify-center lg:justify-start gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/20">
                                            <div className="flex items-center justify-center w-8 h-8 bg-emerald-400/20 rounded-lg">
                                                <MapPin className="w-4 h-4 text-emerald-200" />
                                            </div>
                                            <div className="text-left">
                                                <p className="text-xs text-emerald-200 uppercase tracking-wide">
                                                    Zona
                                                </p>
                                                <p className="text-sm font-medium text-white">
                                                    {plant.zone.name}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                    {/* Tanggal Ditambahkan */}
                                    <div className="flex items-center justify-center lg:justify-start gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/20">
                                        <div className="flex items-center justify-center w-8 h-8 bg-teal-400/20 rounded-lg">
                                            <Calendar className="w-4 h-4 text-teal-200" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-xs text-teal-200 uppercase tracking-wide">
                                                Ditambahkan
                                            </p>
                                            <p className="text-sm font-medium text-white">
                                                {new Date(
                                                    plant.created_at
                                                ).toLocaleDateString("id-ID", {
                                                    year: "numeric",
                                                    month: "long",
                                                    day: "numeric",
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                                {/* Tag */}
                                {plant.tags && plant.tags.length > 0 && (
                                    <motion.div
                                        className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8"
                                        variants={itemVariants}
                                    >
                                        {plant.tags
                                            .slice(0, 5)
                                            .map((tag, index) => (
                                                <motion.span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm px-3 py-2 rounded-full text-sm border border-white/20 hover:bg-white/20 transition-colors"
                                                    initial={{
                                                        opacity: 0,
                                                        scale: 0.8,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        scale: 1,
                                                    }}
                                                    transition={{
                                                        duration: 0.3,
                                                        delay:
                                                            0.7 + index * 0.1,
                                                    }}
                                                    whileHover={{ scale: 1.05 }}
                                                >
                                                    <Tag className="w-3 h-3 text-emerald-200" />
                                                    <span className="text-emerald-100">
                                                        {tag.name}
                                                    </span>
                                                </motion.span>
                                            ))}
                                        {plant.tags.length > 5 && (
                                            <motion.span
                                                className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm px-3 py-2 rounded-full text-sm border border-white/20"
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0.8,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                transition={{
                                                    duration: 0.3,
                                                    delay: 1.2,
                                                }}
                                            >
                                                <span className="text-emerald-100">
                                                    +{plant.tags.length - 5}{" "}
                                                    lainnya
                                                </span>
                                            </motion.span>
                                        )}
                                    </motion.div>
                                )}
                                {/* Pratinjau Deskripsi */}
                                {plant.description && (
                                    <motion.p
                                        className="text-lg text-emerald-50 leading-relaxed line-clamp-3 mb-10"
                                        variants={itemVariants}
                                    >
                                        {plant.description}
                                    </motion.p>
                                )}
                                {/* Tombol Aksi */}
                                <motion.div
                                    className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.9 }}
                                >
                                    {/* Tombol Unduh PDF */}
                                    <Button
                                        onClick={handleGeneratePDF}
                                        variant="ghost"
                                        size="xl"
                                        leftIcon={
                                            <Download className="w-5 h-5" />
                                        }
                                        className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white hover:text-emerald-700 px-8 py-4"
                                        animateOnHover
                                        shadow
                                        tooltip="Download informasi lengkap tanaman"
                                        tooltipPosition="top"
                                    >
                                        Download Plant Card
                                    </Button>
                                    {/* Tombol Scroll ke Konten */}
                                    <Button
                                        onClick={() =>
                                            scrollToSection("overview")
                                        }
                                        variant="primary"
                                        size="xl"
                                        leftIcon={<Eye className="w-5 h-5" />}
                                        rightIcon={
                                            <ChevronRight className="w-4 h-4" />
                                        }
                                        className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-8 py-4"
                                        gradient
                                        shadow
                                        animateOnHover
                                    >
                                        Lihat Detail
                                    </Button>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                {/* Render komponen TableOfContents baru di bawah hero */}
                <TableOfContents
                    sections={sections}
                    activeSection={activeSection}
                    scrollToSection={scrollToSection}
                />

                {/* Area Konten Utama */}
                <div className="container mx-auto px-4 py-8 mt-8">
                    <div className="max-w-6xl mx-auto space-y-16">
                        {/* Placeholder untuk bagian */}
                        {sections.map((section) => (
                            <div
                                key={section.id}
                                id={`section-${section.id}`}
                                className="min-h-[600px] bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <section.icon className="w-6 h-6 text-emerald-600" />
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        {section.label}
                                    </h2>
                                    {section.count !== undefined &&
                                        section.count > 0 && (
                                            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                                                {section.count} item
                                            </span>
                                        )}
                                </div>
                                {/* Konten akan dirender berdasarkan section.id */}
                                <div className="prose prose-emerald max-w-none">
                                    <p className="text-gray-600">
                                        Content untuk {section.label} akan
                                        ditampilkan di sini.
                                    </p>
                                    {section.id === "overview" && (
                                        <Overview plant={plant} />
                                    )}
                                    {section.id === "common-names" && (
                                        <CommonNames plant={plant} />
                                    )}
                                    {section.id === "medical-uses" && (
                                        <MedicalUses plant={plant} />
                                    )}
                                    {section.id === "taxonomy" && (
                                        <Taxonomy plant={plant} />
                                    )}
                                    {section.id === "pharmacology" && (
                                        <AspectPharmacologies plant={plant} />
                                    )}
                                    {section.id === "part-useds" && (
                                        <PartUseds plant={plant} />
                                    )}
                                    {section.id === "habitats" && (
                                        <Habitats plant={plant} />
                                    )}
                                    {section.id === "galleries" && (
                                        <Galleries plant={plant} />
                                    )}
                                    {section.id === "comments" && (
                                        <Comments plant={plant} user={user} />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </GuestLayout>
    );
}
