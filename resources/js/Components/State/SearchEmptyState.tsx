import React from "react";
import { SearchEmptyStateProps } from "./types";
import { Search } from "lucide-react";

const SearchEmptyState: React.FC<SearchEmptyStateProps> = ({
    title = "No results found",
    description,
    searchTerm,
    icon,
    clearAction,
    clearText = "Clear search",
    suggestions = [],
    onSuggestionClick,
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
        <Search className={`${sizeClasses[size].icon} text-gray-400`} />
    );

    const defaultDescription = searchTerm
        ? `We couldn't find any results for "${searchTerm}". Try adjusting your search.`
        : "Try searching for something else.";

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
                <div
                    className={`${sizeClasses[size].description} text-gray-500 max-w-sm mx-auto`}
                >
                    {description || defaultDescription}
                </div>

                {/* Clear Action */}
                {clearAction && (
                    <div className="mt-6">
                        <button
                            onClick={clearAction}
                            className={`${sizeClasses[size].button} bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors`}
                        >
                            {clearText}
                        </button>
                    </div>
                )}

                {/* Suggestions */}
                {suggestions.length > 0 && onSuggestionClick && (
                    <div className="mt-6">
                        <p className="text-sm text-gray-600 mb-3">
                            Try searching for:
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {suggestions.map((suggestion, index) => (
                                <button
                                    key={index}
                                    onClick={() =>
                                        onSuggestionClick(suggestion)
                                    }
                                    className="px-3 py-1 text-sm bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors"
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Custom children */}
                {children}
            </div>
        </div>
    );
};

export default SearchEmptyState;
