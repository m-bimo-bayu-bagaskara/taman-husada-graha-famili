"use client";

import { useState } from "react";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Head } from "@inertiajs/react";
import { Header } from "@/Components/Header";
import { Plant } from "@/types";
import {
    ArrowLeft,
    Edit3,
    Leaf,
    TreePine,
    FlaskConical,
    Puzzle,
    Camera,
    MessageSquare,
    Pill,
} from "lucide-react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PlantComments from "./Partials/PlantComments";
import PlantCommonNames from "./Partials/PlantCommonNames";
import PlantHabitats from "./Partials/PlantHabitats";
import PlantGalleries from "./Partials/PlantGalleries";
import PlantMedicalUses from "./Partials/PlantMedicalUses";
import PlantOverview from "./Partials/PlantOverview";
import PlantPartUseds from "./Partials/PlantPartUseds";
import PlantPharmacologies from "./Partials/PlantPharmacologyAspects";
import PlantTaxonomy from "./Partials/PlantTaxonomy";
import TabDropdown from "./Partials/TabDropdown";
import DesktopTabs from "./Partials/DesktopTab";

interface PlantShowProps {
    plant: Plant;
}
export default function PlantsShow({ plant }: PlantShowProps) {
    const [activeTab, setActiveTab] = useState("overview");

    const tabs = [
        {
            id: "overview",
            name: "Overview",
            shortName: "Overview",
            icon: <Leaf className="w-4 h-4" />,
            color: "emerald",
        },
        {
            id: "taxonomy",
            name: "Taksonomi",
            shortName: "Taxonomy",
            icon: <TreePine className="w-4 h-4" />,
            color: "green",
        },
        {
            id: "common_names",
            name: "Nama Umum",
            shortName: "Common Names",
            icon: <Leaf className="w-4 h-4" />,
            color: "lime",
        },
        {
            id: "pharmacology",
            name: "Aspek Farmakologi",
            shortName: "Pharmacology",
            icon: <FlaskConical className="w-4 h-4" />,
            color: "blue",
        },
        {
            id: "parts_used",
            name: "Bagian Dimanfaatkan",
            shortName: "Parts Used",
            icon: <Puzzle className="w-4 h-4" />,
            color: "purple",
        },
        {
            id: "medical_uses",
            name: "Penggunaan Medis",
            shortName: "Medical Uses",
            icon: <Pill className="w-4 h-4" />,
            color: "emerald",
        },
        {
            id: "habitat",
            name: "Habitat",
            shortName: "Habitat",
            icon: <TreePine className="w-4 h-4" />,
            color: "teal",
        },
        {
            id: "galleries",
            name: "Galeri",
            shortName: "Galleries",
            icon: <Camera className="w-4 h-4" />,
            color: "cyan",
        },
        {
            id: "comments",
            name: "Komentar",
            shortName: "Comments",
            icon: <MessageSquare className="w-4 h-4" />,
            color: "indigo",
        },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case "overview":
                return <PlantOverview plant={plant} />;
            case "taxonomy":
                return <PlantTaxonomy plant={plant} />;
            case "common_names":
                return (
                    <PlantCommonNames
                        plant={plant}
                        commonNames={plant.common_names}
                    />
                );
            case "pharmacology":
                return (
                    <PlantPharmacologies
                        plant={plant}
                        pharmacology_aspects={plant.pharmacology_aspects}
                    />
                );
            case "parts_used":
                return (
                    <PlantPartUseds
                        plant={plant}
                        partUseds={plant.part_useds}
                    />
                );
            case "medical_uses":
                return (
                    <PlantMedicalUses
                        plant={plant}
                        medicalUses={plant.medical_uses}
                    />
                );
            case "habitat":
                return (
                    <PlantHabitats plant={plant} habitats={plant.habitats} />
                );
            case "galleries":
                return (
                    <PlantGalleries plant={plant} galleries={plant.galleries} />
                );
            case "comments":
                return (
                    <PlantComments plant={plant} comments={plant.comments} />
                );
            default:
                return <PlantOverview plant={plant} />;
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Detail ${plant.name}`} />

            <div className="min-h-screen bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60">
                {/* Background elements */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-100/30 rounded-full blur-xl"></div>
                    <div className="absolute top-60 left-20 w-24 h-24 bg-teal-100/40 rounded-full blur-lg"></div>
                    <div className="absolute bottom-40 right-32 w-40 h-40 bg-lime-100/20 rounded-full blur-2xl"></div>
                </div>

                <div className="py-8">
                    <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8">
                        <Breadcrumb
                            items={[
                                {
                                    label: "Plants Management",
                                    href: route("plants.index"),
                                },
                                {
                                    label: plant.name,
                                    href: route("plants.show", plant.id),
                                },
                            ]}
                        />
                        <Header
                            title={plant.name}
                            description="View plant details and manage associated information."
                            icon={<Leaf className="w-5 h-5 sm:w-6 sm:h-6" />}
                            actions={[
                                {
                                    label: "Edit Plant",
                                    href: route("plants.edit", plant.id),
                                    icon: <Edit3 className="w-4 h-4 mr-1" />,
                                    variant: "primary",
                                },
                                {
                                    label: "Back to Plants",
                                    href: route("plants.index"),
                                    icon: (
                                        <ArrowLeft className="w-4 h-4 mr-1" />
                                    ),
                                    variant: "secondary",
                                },
                            ]}
                        />
                        {/* Tabs Navigation */}
                        <div className="mt-6 sm:mt-8 mb-4 sm:mb-6">
                            {/* Mobile: Dropdown */}
                            <div className="block md:hidden">
                                <TabDropdown
                                    tabs={tabs}
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                />
                            </div>

                            {/* Desktop: Horizontal Tabs */}
                            <div className="hidden md:block">
                                <DesktopTabs
                                    tabs={tabs}
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                />
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-emerald-200/30 transition-all duration-300 hover:shadow-xl">
                            <div className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
                                {renderTabContent()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
