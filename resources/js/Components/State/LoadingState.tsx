import React from "react";
import { LoadingStateProps } from "./types";
import { Loader2 } from "lucide-react";

const LoadingState: React.FC<LoadingStateProps> = ({
    title = "Loading...",
    description,
    type = "spinner",
    size = "md",
    color = "primary",
    className = "",
    containerClassName = "",
    children,
}) => {
    const sizeClasses = {
        sm: {
            container: "py-8 px-4",
            spinner: "w-8 h-8",
            title: "text-base font-medium",
            description: "text-sm",
        },
        md: {
            container: "py-12 px-6",
            spinner: "w-12 h-12",
            title: "text-lg font-semibold",
            description: "text-base",
        },
        lg: {
            container: "py-16 px-8",
            spinner: "w-16 h-16",
            title: "text-xl font-bold",
            description: "text-lg",
        },
    };

    const colorClasses = {
        primary: "text-blue-600",
        secondary: "text-gray-600",
        gray: "text-gray-400",
    };

    const renderLoader = () => {
        const baseClass = `${sizeClasses[size].spinner} ${colorClasses[color]}`;

        switch (type) {
            case "spinner":
                return <Loader2 className={`${baseClass} animate-spin`} />;

            case "dots":
                return (
                    <div className="flex space-x-1">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className={`w-2 h-2 ${colorClasses[color]} bg-current rounded-full animate-pulse`}
                                style={{ animationDelay: `${i * 0.2}s` }}
                            />
                        ))}
                    </div>
                );

            case "bars":
                return (
                    <div className="flex space-x-1 items-end">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <div
                                key={i}
                                className={`w-1 ${colorClasses[color]} bg-current animate-pulse`}
                                style={{
                                    height: `${20 + (i % 3) * 10}px`,
                                    animationDelay: `${i * 0.1}s`,
                                }}
                            />
                        ))}
                    </div>
                );

            case "pulse":
                return (
                    <div
                        className={`${baseClass} bg-current rounded-full animate-pulse opacity-75`}
                    />
                );

            default:
                return <Loader2 className={`${baseClass} animate-spin`} />;
        }
    };

    return (
        <div
            className={`flex flex-col items-center justify-center text-center ${sizeClasses[size].container} ${containerClassName}`}
        >
            <div className={`space-y-4 ${className}`}>
                {/* Loader */}
                <div className="flex justify-center">{renderLoader()}</div>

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

                {/* Custom children */}
                {children}
            </div>
        </div>
    );
};

export default LoadingState;
