import React from "react";
import { MaintenanceStateProps } from "./types";
import { Settings, Clock } from "lucide-react";

const MaintenanceState: React.FC<MaintenanceStateProps> = ({
    title = "Under Maintenance",
    description = "We're currently performing scheduled maintenance. Please check back shortly.",
    icon,
    estimatedTime,
    contactInfo,
    size = "md",
    className = "",
    containerClassName = "",
    children,
}) => {
    const sizeClasses = {
        sm: {
            container: "py-8 px-4",
            icon: "w-12 h-12",
            title: "text-lg font-medium",
            description: "text-sm",
        },
        md: {
            container: "py-12 px-6",
            icon: "w-16 h-16",
            title: "text-xl font-semibold",
            description: "text-base",
        },
        lg: {
            container: "py-16 px-8",
            icon: "w-20 h-20",
            title: "text-2xl font-bold",
            description: "text-lg",
        },
    };

    const defaultIcon = (
        <Settings
            className={`${sizeClasses[size].icon} text-orange-400 animate-spin`}
        />
    );

    return (
        <div
            className={`flex flex-col items-center justify-center text-center ${sizeClasses[size].container} ${containerClassName}`}
        >
            <div className={`space-y-4 ${className}`}>
                {/* Icon */}
                <div className="flex justify-center">{icon || defaultIcon}</div>

                {/* Title */}
                <h3 className={`${sizeClasses[size].title} text-gray-900`}>
                    {title}
                </h3>

                {/* Description */}
                {description && (
                    <div
                        className={`${sizeClasses[size].description} text-gray-500 max-w-sm mx-auto`}
                    >
                        {description}
                    </div>
                )}

                {/* Estimated Time */}
                {estimatedTime && (
                    <div className="flex items-center justify-center gap-2 text-sm text-orange-600 bg-orange-50 px-3 py-2 rounded-md mx-auto max-w-fit">
                        <Clock className="w-4 h-4" />
                        <span>Estimated time: {estimatedTime}</span>
                    </div>
                )}

                {/* Contact Info */}
                {contactInfo && (
                    <div className="mt-6 text-sm text-gray-600">
                        {contactInfo}
                    </div>
                )}

                {/* Custom children */}
                {children}
            </div>
        </div>
    );
};

export default MaintenanceState;
