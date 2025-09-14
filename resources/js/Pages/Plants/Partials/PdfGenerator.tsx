import { useRef, useEffect, useState } from "react";
import { QrCode, Leaf, TreePine, Flower } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import type { Plant } from "@/types";

interface PdfGeneratorProps {
    plant: Plant;
}

export default function PdfGenerator({ plant }: PdfGeneratorProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Build taxonomy path
    const buildTaxonomyPath = () => {
        if (!plant.species?.genus?.family) return "";

        const taxonomy = [];
        if (plant.species.genus.family.order?.class?.phylum?.kingdom) {
            taxonomy.push(
                plant.species.genus.family.order.class.phylum.kingdom.name
            );
        }
        if (plant.species.genus.family.order?.class?.phylum) {
            taxonomy.push(plant.species.genus.family.order.class.phylum.name);
        }
        if (plant.species.genus.family.order?.class) {
            taxonomy.push(plant.species.genus.family.order.class.name);
        }
        if (plant.species.genus.family.order) {
            taxonomy.push(plant.species.genus.family.order.name);
        }
        if (plant.species.genus.family) {
            taxonomy.push(plant.species.genus.family.name);
        }
        if (plant.species.genus) {
            taxonomy.push(plant.species.genus.name);
        }
        if (plant.species) {
            taxonomy.push(plant.species.name);
        }

        return taxonomy.join(" › ");
    };

    const generatePDF = async () => {
        if (!cardRef.current || isGenerating) return;

        setIsGenerating(true);

        try {
            // Show the hidden card temporarily
            const card = cardRef.current;
            card.style.display = "block";
            card.style.position = "fixed";
            card.style.top = "-9999px";
            card.style.left = "-9999px";
            card.style.zIndex = "-1";

            // Wait for images to load
            const images = card.querySelectorAll("img");
            await Promise.all(
                Array.from(images).map((img) => {
                    if (img.complete) return Promise.resolve();
                    return new Promise((resolve) => {
                        img.onload = resolve;
                        img.onerror = resolve;
                    });
                })
            );

            // Generate canvas with high quality
            const canvas = await html2canvas(card, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: "#f0fdf4",
                width: 1122, // A4 landscape width in pixels at 96 DPI
                height: 794, // A4 landscape height in pixels at 96 DPI
            });

            // Hide the card again
            card.style.display = "none";

            // Create PDF
            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4",
            });

            const imgData = canvas.toDataURL("image/png");
            pdf.addImage(imgData, "PNG", 0, 0, 297, 210);

            // Download PDF
            pdf.save(
                `${plant.name.replace(/[^a-zA-Z0-9]/g, "_")}_Plant_Card.pdf`
            );
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Terjadi kesalahan saat membuat PDF. Silakan coba lagi.");
        } finally {
            setIsGenerating(false);
        }
    };

    useEffect(() => {
        const handleGeneratePDF = () => {
            generatePDF();
        };

        window.addEventListener("generatePDF", handleGeneratePDF);
        return () =>
            window.removeEventListener("generatePDF", handleGeneratePDF);
    }, []);

    return (
        <>
            {/* Loading Overlay */}
            {isGenerating && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-xl p-6 text-center">
                        <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-700 font-medium">
                            Generating PDF...
                        </p>
                        <p className="text-gray-500 text-sm mt-1">
                            Please wait
                        </p>
                    </div>
                </div>
            )}

            {/* Hidden PDF Card - A4 Landscape */}
            <div
                ref={cardRef}
                className="hidden"
                style={{
                    width: "297mm",
                    height: "210mm",
                }}
            >
                {/* Plant Card Container */}
                <div className="relative w-full h-full bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
                    {/* Subtle Background Decorations */}
                    <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-200/20 to-transparent rounded-full transform translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-200/20 to-transparent rounded-full transform -translate-x-12 translate-y-12"></div>

                        {/* Decorative icons */}
                        <div className="absolute top-8 left-8 text-emerald-200">
                            <Leaf className="w-12 h-12 transform rotate-12" />
                        </div>
                        <div className="absolute top-20 right-16 text-green-200">
                            <TreePine className="w-10 h-10 transform -rotate-12" />
                        </div>
                        <div className="absolute bottom-16 left-16 text-teal-200">
                            <Flower className="w-10 h-10 transform rotate-45" />
                        </div>
                    </div>

                    {/* Header Section - Fixed Height */}
                    <div
                        className="relative bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-700 overflow-hidden"
                        style={{ height: "50%" }}
                    >
                        {/* Header Background Pattern */}
                        <div className="absolute inset-0">
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full transform translate-x-12 -translate-y-12"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full transform -translate-x-8 translate-y-8"></div>
                        </div>

                        {/* Header Content */}
                        <div className="relative z-10 h-full flex flex-col justify-center px-12 py-8">
                            <div className="max-w-2xl">
                                <h1
                                    className="text-5xl xl:text-6xl font-bold text-white mb-3 leading-tight"
                                    style={{
                                        textShadow:
                                            "2px 2px 4px rgba(0,0,0,0.3)",
                                    }}
                                >
                                    {plant.name}
                                </h1>

                                <div className="text-2xl xl:text-3xl mb-8 text-emerald-100 italic font-light">
                                    {plant.scientific_name}
                                </div>

                                {/* Taxonomy Path */}
                                {buildTaxonomyPath() && (
                                    <div className="bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg text-white/90 text-sm max-w-full">
                                        <div className="font-medium mb-1">
                                            Taxonomy:
                                        </div>
                                        <div className="text-emerald-100 break-words">
                                            {buildTaxonomyPath()}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Smooth Wave Transition */}
                        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
                            <svg
                                viewBox="0 0 1200 120"
                                preserveAspectRatio="none"
                                className="relative block w-full h-12"
                            >
                                <path
                                    d="M0,96L48,85.3C96,75,192,53,288,48C384,43,480,53,576,69.3C672,85,768,107,864,106.7C960,107,1056,85,1152,80C1200,75,1248,85,1296,90.7C1344,96,1392,96,1416,96L1440,96L1440,120L1416,120C1392,120,1344,120,1296,120C1248,120,1200,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                                    fill="rgb(240, 253, 244)"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Content Section - Remaining Height */}
                    <div className="relative" style={{ height: "50%" }}>
                        <div className="h-full flex items-center justify-between px-12 py-8">
                            {/* Left Content Area */}
                            <div className="flex-1 pr-8 max-w-md">
                                <div className="space-y-6">
                                    <div className="text-2xl xl:text-3xl text-emerald-800 leading-relaxed">
                                        To learn more about this plant, scan the
                                        QR code using{" "}
                                        <span className="font-bold text-emerald-900">
                                            MyTamanHusada App
                                        </span>{" "}
                                        or visit{" "}
                                        <span className="font-bold text-emerald-900">
                                            tamanhusadagrahafamili.com
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* QR Code Section */}
                            <div className="flex-shrink-0 ml-8">
                                <div className="text-center bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-xl border border-emerald-200">
                                    <div className="mb-4">
                                        <QrCode className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                                        <div className="text-emerald-800 font-medium text-sm">
                                            Scan untuk info lengkap
                                        </div>
                                    </div>

                                    {plant.qr_image ? (
                                        <div className="bg-white p-3 rounded-2xl shadow-md">
                                            <img
                                                src={`/storage/images/plants/qr_codes/${plant.qr_image}`}
                                                alt="QR Code"
                                                className="w-40 h-40 xl:w-48 xl:h-48 object-contain"
                                                crossOrigin="anonymous"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-40 h-40 xl:w-48 xl:h-48 bg-gray-100 rounded-2xl flex items-center justify-center">
                                            <QrCode className="w-20 h-20 text-gray-400" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="absolute bottom-6 left-0 right-0 px-12">
                            <div className="flex items-end justify-between">
                                {/* Logos */}
                                <div className="flex items-center gap-6 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-lg border border-emerald-100">
                                    <img
                                        src="/assets/images/airlangga.png"
                                        alt="UNAIR Logo"
                                        className="h-10 object-contain"
                                        crossOrigin="anonymous"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />
                                    <img
                                        src="/assets/images/intiland.jpg"
                                        alt="Intiland Logo"
                                        className="h-10 object-contain"
                                        crossOrigin="anonymous"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />
                                    <img
                                        src="/assets/images/taman_husada.jpg"
                                        alt="Taman Husada Logo"
                                        className="h-10 object-contain"
                                        crossOrigin="anonymous"
                                        onError={(e) => {
                                            e.currentTarget.style.display =
                                                "none";
                                        }}
                                    />

                                    {/* Text fallback */}
                                    <div className="text-emerald-700 font-semibold text-xs">
                                        <div>Universitas Airlangga</div>
                                        <div>× Intiland × Taman Husada</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
