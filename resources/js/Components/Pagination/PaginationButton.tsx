import { Link } from "@inertiajs/react";
import { PaginationButtonProps } from "./types";

const PaginationButton: React.FC<PaginationButtonProps> = ({
    href,
    children,
    active = false,
    disabled = false,
    preserveScroll = true,
    preserveState = true,
    className = "",
    title,
}) => {
    const baseClasses =
        "relative inline-flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1";

    if (disabled) {
        return (
            <span
                className={`${baseClasses} cursor-not-allowed text-gray-400 bg-gray-100 border border-gray-200 rounded-md ${className}`}
                title={title}
            >
                {children}
            </span>
        );
    }

    if (active) {
        return (
            <span
                className={`${baseClasses} bg-green-600 text-white border border-green-600 rounded-md shadow-sm z-10 ${className}`}
                title={title}
            >
                {children}
            </span>
        );
    }

    return (
        <Link
            href={href}
            preserveScroll={preserveScroll}
            preserveState={preserveState}
            className={`${baseClasses} text-gray-700 bg-white hover:bg-green-50 hover:text-green-700 border border-gray-300 rounded-md hover:shadow-sm ${className}`}
            title={title}
        >
            {children}
        </Link>
    );
};

export default PaginationButton;
