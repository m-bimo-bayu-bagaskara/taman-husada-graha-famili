import { Link } from "@inertiajs/react";
import { FlaskConical, FilePlus2, Sparkles } from "lucide-react";

const EmptyState = ({ plantId }: { plantId: number }) => (
    <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-emerald-200/50 p-8 sm:p-12 relative overflow-hidden group">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/30"></div>
        <div className="absolute top-4 right-4 opacity-20">
            <Sparkles className="w-8 h-8 text-emerald-400 animate-pulse" />
        </div>
        <div className="absolute bottom-4 left-4 opacity-20">
            <div
                className="w-12 h-12 bg-emerald-300 rounded-full blur-md animate-pulse"
                style={{ animationDelay: "1s" }}
            ></div>
        </div>

        <div className="relative z-10">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                <FlaskConical className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>

            <h3 className="mt-4 sm:mt-6 text-lg sm:text-xl font-bold text-gray-800">
                Data Farmakologi Kosong
            </h3>

            <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-md mx-auto">
                Belum ada data aspek farmakologi yang ditambahkan untuk tanaman
                ini. Tambahkan informasi penting tentang keamanan penggunaan.
            </p>

            <div className="mt-6 sm:mt-8">
                <Link
                    href={route("plants.pharmacology-aspects.create", plantId)}
                    className="inline-flex items-center justify-center rounded-2xl text-sm sm:text-base font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:scale-105 px-4 sm:px-6 py-2.5 sm:py-3 shadow-md"
                >
                    <FilePlus2 className="w-4 h-4 mr-2" />
                    Tambah Aspek Farmakologi
                </Link>
            </div>
        </div>
    </div>
);

export default EmptyState;
