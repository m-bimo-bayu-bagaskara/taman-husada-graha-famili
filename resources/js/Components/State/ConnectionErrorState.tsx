import React from "react";
import { ConnectionErrorStateProps } from "./types";
import { WifiOff, RefreshCw } from "lucide-react";

const ConnectionErrorState: React.FC<ConnectionErrorStateProps> = ({
    title = "Connection Error",
    description = "Unable to connect to the server. Please check your internet connection and try again.",
    icon,
    retryAction,
    retryText = "Retry",
    isRetrying = false,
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
            button: "px-3 py-1.5 text-sm",
        },
        md: {
            container: "py-12 px-6",
            icon: "w-16 h-16",
            title: "text-xl font-semibold",
            description: "text-base",
            button: "px-4 py-2 text-sm",
        },
        lg: {
            container: "py-16 px-8",
            icon: "w-20 h-20",
            title: "text-2xl font-bold",
            description: "text-lg",
            button: "px-6 py-3 text-base",
        },
    };

    const defaultIcon = (
        <WifiOff className={`${sizeClasses[size].icon} text-red-400`} />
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

                {/* Retry Action */}
                {retryAction && (
                    <div className="mt-6">
                        <button
                            onClick={retryAction}
                            disabled={isRetrying}
                            className={`${sizeClasses[size].button} bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto`}
                        >
                            {isRetrying && (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                            )}
                            {retryText}
                        </button>
                    </div>
                )}

                {/* Custom children */}
                {children}
            </div>
        </div>
    );
};

export default ConnectionErrorState;
