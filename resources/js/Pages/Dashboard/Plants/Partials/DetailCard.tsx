import React from "react";

interface DetailCardProps {
    icon: React.ElementType;
    title: string;
    content: string;
    color: string;
}

const DetailCard = ({ icon: Icon, title, content, color }: DetailCardProps) => (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-emerald-200/50 p-4 sm:p-5 shadow-lg hover:shadow-xl hover:border-emerald-300/50 hover:bg-white/90 transition-all duration-300 group relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-emerald-50 to-transparent rounded-full -translate-y-10 translate-x-10 opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>

        <div className="relative flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
            <div
                className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${color} shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
            >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1 sm:mb-2 group-hover:text-emerald-800 transition-colors duration-300">
                    {title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {content}
                </p>
            </div>
        </div>
    </div>
);

export default DetailCard;
