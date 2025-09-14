import React, { useState } from "react";
import { ErrorStateProps } from "./types";
import { AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";

const ErrorState: React.FC<ErrorStateProps> = ({
    title = "Something went wrong",
    description = "An unexpected error occurred. Please try again.",
    error,
    icon,
    action,
    retryAction,
    retryText = "Try again",
    showDetails = false,
    size = "md",
    className = "",
    containerClassName = "",
    children,
}) => {
    const [detailsOpen, setDetailsOpen] = useState(false);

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
        <AlertTriangle className={`${sizeClasses[size].icon} text-red-400`} />
    );

    const errorMessage =
        error instanceof Error
            ? error.message
            : typeof error === "string"
            ? error
            : "";
    const errorStack = error instanceof Error ? error.stack : "";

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

                {/* Error Message */}
                {errorMessage && (
                    <div className="text-red-600 text-sm font-mono bg-red-50 px-3 py-2 rounded border max-w-md mx-auto">
                        {errorMessage}
                    </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6">
                    {retryAction && (
                        <button
                            onClick={retryAction}
                            className={`${sizeClasses[size].button} bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors`}
                        >
                            {retryText}
                        </button>
                    )}

                    {action}
                </div>

                {/* Error Details */}
                {showDetails && errorStack && (
                    <div className="mt-4">
                        <button
                            onClick={() => setDetailsOpen(!detailsOpen)}
                            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mx-auto"
                        >
                            {detailsOpen ? "Hide" : "Show"} details
                            {detailsOpen ? (
                                <ChevronUp className="w-4 h-4" />
                            ) : (
                                <ChevronDown className="w-4 h-4" />
                            )}
                        </button>

                        {detailsOpen && (
                            <div className="mt-3 text-left">
                                <pre className="text-xs text-gray-600 bg-gray-50 p-3 rounded border overflow-auto max-h-32 max-w-2xl mx-auto">
                                    {errorStack}
                                </pre>
                            </div>
                        )}
                    </div>
                )}

                {/* Custom children */}
                {children}
            </div>
        </div>
    );
};

export default ErrorState;
