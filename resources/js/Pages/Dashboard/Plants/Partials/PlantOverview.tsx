import { MapPin, Beaker, Tag, Info } from "lucide-react";
import { Plant } from "@/types";

interface PlantOverviewProps {
    plant: Plant;
}
export default function PlantOverview({ plant }: PlantOverviewProps) {
    return (
        <div className="p-2 sm:p-4">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Image Section */}
                <div className="lg:col-span-1">
                    <div className="relative group w-full h-full">
                        <div className="absolute -inset-2 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition duration-500"></div>
                        <img
                            src={
                                plant.thumbnail
                                    ? `/storage/images/plants/${plant.thumbnail}`
                                    : "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=600&h=600&fit=crop&crop=center"
                            }
                            alt={plant.name}
                            className="relative w-full h-full min-h-[250px] object-cover rounded-xl shadow-lg border-2 border-white transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-2 flex flex-col justify-center space-y-5">
                    {/* Title & Scientific Name */}
                    <div className="space-y-2 lg:space-y-3">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-emerald-800 via-teal-700 to-green-600 bg-clip-text text-transparent leading-tight">
                            {plant.name}
                        </h1>
                        <p className="text-lg sm:text-xl italic text-emerald-700 font-medium">
                            {plant.scientific_name}
                        </p>

                        {plant.zone && (
                            <div className="flex items-center space-x-2 text-emerald-600">
                                <MapPin className="w-4 h-4 flex-shrink-0" />
                                <span className="font-medium text-sm sm:text-base">
                                    Zona:
                                </span>
                                <span className="text-gray-700 text-sm sm:text-base">
                                    {plant.zone.name}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {plant.tags?.map((tag) => (
                            <span
                                key={tag.id}
                                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 text-xs sm:text-sm font-semibold rounded-full border border-emerald-200 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-default"
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                {/* Description Card */}
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-emerald-100/50 hover:shadow-xl hover:bg-white/80 transition-all duration-300 group">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-2 sm:p-3 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                            <Info className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                            Deskripsi
                        </h3>
                    </div>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-justify">
                        {plant.description}
                    </p>
                </div>

                {/* Chemical Compounds Card */}
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-emerald-100/50 hover:shadow-xl hover:bg-white/80 transition-all duration-300 group">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-2 sm:p-3 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                            <Beaker className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                            Senyawa Kimia
                        </h3>
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            {plant.chemical_compounds}
                        </p>
                        <div className="p-3 sm:p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl border-l-4 border-teal-400">
                            <p className="text-xs sm:text-sm text-teal-700 font-medium">
                                💡 Senyawa-senyawa ini memberikan berbagai
                                manfaat terapeutik pada tanaman ini.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Enhanced decorative elements */}
            <div className="absolute -top-4 -right-4 opacity-5">
                <div className="w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-br from-emerald-300 to-teal-400 rounded-full blur-2xl animate-pulse"></div>
            </div>
            <div className="absolute -bottom-4 -left-4 opacity-5">
                <div
                    className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-teal-300 to-emerald-400 rounded-full blur-xl animate-pulse"
                    style={{ animationDelay: "2s" }}
                ></div>
            </div>
        </div>
    );
}
