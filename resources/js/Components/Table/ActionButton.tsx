import { Link } from "@inertiajs/react";
import { ActionButtonProps } from "./types";

const ActionButton = <T,>({ action, record }: ActionButtonProps<T>) => {
    const getVariantClasses = () => {
        const variants = {
            default: "text-gray-400 hover:text-gray-600 hover:bg-gray-50",
            primary: "text-blue-400 hover:text-blue-600 hover:bg-blue-50",
            secondary: "text-green-400 hover:text-green-600 hover:bg-green-50",
            danger: "text-red-400 hover:text-red-600 hover:bg-red-50",
        };
        return variants[action.variant || "default"];
    };

    // Get dynamic label
    const getLabel = () => {
        return typeof action.label === "function"
            ? action.label(record)
            : action.label;
    };

    // Get dynamic href
    const getHref = () => {
        return typeof action.href === "function"
            ? action.href(record)
            : action.href;
    };

    const baseClasses = `inline-flex items-center p-2 rounded-lg transition-colors duration-200 ${getVariantClasses()}`;
    const label = getLabel();

    const content = (
        <>
            {action.icon && <span className="w-4 h-4">{action.icon}</span>}
            {!action.icon && <span className="text-xs">{label}</span>}
        </>
    );

    const href = getHref();
    if (href) {
        return (
            <Link
                href={href}
                method={action.method}
                as={
                    action.method && action.method !== "get"
                        ? "button"
                        : undefined
                }
                className={baseClasses}
                title={label}
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            onClick={() => action.onClick?.(record)}
            className={baseClasses}
            title={label}
        >
            {content}
        </button>
    );
};

export default ActionButton;
