"use client";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    MapPin,
    ArrowLeft,
    Edit3,
    Leaf,
    Calendar,
    FileText,
    Image as ImageIcon,
    Beaker,
    ChevronRight,
} from "lucide-react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Zone } from "@/types";

interface ZoneShowProps {
    zone: Zone;
}

export default function ZoneShow({ zone }: ZoneShowProps) {
    const plants = zone.plants || [];
    return (
        <AuthenticatedLayout title={`Zone: ${zone.name}`}>
            <Head title={`Zone: ${zone.name}`} />
            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Zones Management",
                                href: route("zones.index"),
                            },
                            {
                                label: zone.name,
                            },
                        ]}
                    />

                    <Header
                        title={zone.name}
                        description="View zone details and manage associated plants"
                        icon={<MapPin className="h-10 w-10 text-white" />}
                        actions={[
                            {
                                label: "Edit Zone",
                                href: route("zones.edit", zone.id),
                                icon: <Edit3 className="w-4 h-4 mr-1" />,
                            },
                            {
                                variant: "secondary",
                                label: "Back to Zones",
                                href: route("zones.index"),
                                icon: <ArrowLeft className="w-4 h-4 mr-1" />,
                            },
                        ]}
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Zone Details Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden sticky top-8">
                                {/* Zone Header */}
                                <div className="bg-blue-50/50 border-b border-blue-100 p-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex-shrink-0 bg-blue-100 rounded-full p-3">
                                            <MapPin className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-semibold text-gray-900">
                                                Zone Information
                                            </h2>
                                            <p className="text-sm text-blue-600">
                                                {zone.slug}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Zone Details */}
                                <div className="p-6 space-y-4">
                                    {/* Description */}
                                    {zone.description && (
                                        <div>
                                            <div className="flex items-center text-gray-700 mb-2">
                                                <FileText className="h-4 w-4 mr-2" />
                                                <span className="text-sm font-medium">
                                                    Description
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                {zone.description}
                                            </p>
                                        </div>
                                    )}

                                    {/* Statistics */}
                                    <div className="pt-4 border-t border-gray-100">
                                        <div className="flex items-center text-gray-700 mb-3">
                                            <Leaf className="h-4 w-4 mr-2" />
                                            <span className="text-sm font-medium">
                                                Statistics
                                            </span>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-600">
                                                    Total Plants
                                                </span>
                                                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                                    {plants.length}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Timestamps */}
                                    <div className="pt-4 border-t border-gray-100">
                                        <div className="flex items-center text-gray-700 mb-3">
                                            <Calendar className="h-4 w-4 mr-2" />
                                            <span className="text-sm font-medium">
                                                Timestamps
                                            </span>
                                        </div>
                                        <div className="space-y-2">
                                            <div>
                                                <span className="text-xs text-gray-500">
                                                    Created
                                                </span>
                                                <p className="text-sm text-gray-800">
                                                    {new Date(
                                                        zone.created_at
                                                    ).toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            year: "numeric",
                                                            month: "long",
                                                            day: "numeric",
                                                            hour: "2-digit",
                                                            minute: "2-digit",
                                                        }
                                                    )}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-xs text-gray-500">
                                                    Last Updated
                                                </span>
                                                <p className="text-sm text-gray-800">
                                                    {new Date(
                                                        zone.updated_at
                                                    ).toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            year: "numeric",
                                                            month: "long",
                                                            day: "numeric",
                                                            hour: "2-digit",
                                                            minute: "2-digit",
                                                        }
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Plants List */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                                {/* Plants Header */}
                                <div className="bg-blue-50/50 border-b border-blue-100 p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex-shrink-0 bg-green-100 rounded-full p-3">
                                                <Leaf className="h-6 w-6 text-green-600" />
                                            </div>
                                            <div>
                                                <h2 className="text-lg font-semibold text-gray-900">
                                                    Plants in this Zone
                                                </h2>
                                                <p className="text-sm text-gray-600">
                                                    {plants.length} plant
                                                    {plants.length !== 1
                                                        ? "s"
                                                        : ""}{" "}
                                                    found
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Plants List Content */}
                                <div className="divide-y divide-gray-100">
                                    {plants.length > 0 ? (
                                        plants.map((plant) => (
                                            <Link
                                                key={plant.id}
                                                href={route(
                                                    "plants.show",
                                                    plant.id
                                                )}
                                                className="block hover:bg-blue-50/30 transition-colors duration-200"
                                            >
                                                <div className="p-6">
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex space-x-4 flex-1">
                                                            {/* Plant Image */}
                                                            <div className="flex-shrink-0">
                                                                {plant.thumbnail ? (
                                                                    <img
                                                                        src={`/storage/${plant.thumbnail}`}
                                                                        alt={
                                                                            plant.name
                                                                        }
                                                                        className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                                                                    />
                                                                ) : (
                                                                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center border border-gray-200">
                                                                        <ImageIcon className="w-8 h-8 text-green-600" />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Plant Info */}
                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex items-start justify-between">
                                                                    <div>
                                                                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                                            {
                                                                                plant.name
                                                                            }
                                                                        </h3>
                                                                        {plant.scientific_name && (
                                                                            <p className="text-sm text-gray-500 italic mb-2">
                                                                                {
                                                                                    plant.scientific_name
                                                                                }
                                                                            </p>
                                                                        )}
                                                                        {plant.description && (
                                                                            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                                                                {
                                                                                    plant.description
                                                                                }
                                                                            </p>
                                                                        )}

                                                                        {/* Chemical Compounds */}
                                                                        {plant.chemical_compounds && (
                                                                            <div className="flex items-center text-xs text-gray-500 mb-2">
                                                                                <Beaker className="w-3 h-3 mr-1" />
                                                                                <span className="truncate">
                                                                                    {
                                                                                        plant.chemical_compounds
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}

                                                                        {/* Species Info */}
                                                                        {plant.species && (
                                                                            <div className="flex items-center">
                                                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                                                    {
                                                                                        plant
                                                                                            .species
                                                                                            .name
                                                                                    }
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Arrow Icon */}
                                                        <div className="flex-shrink-0 ml-4">
                                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="p-12 text-center">
                                            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                                <Leaf className="w-12 h-12 text-gray-400" />
                                            </div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                                No Plants Found
                                            </h3>
                                            <p className="text-gray-500 mb-4">
                                                This zone doesn't have any
                                                plants yet.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
