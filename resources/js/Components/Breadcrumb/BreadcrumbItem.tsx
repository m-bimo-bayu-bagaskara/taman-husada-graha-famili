import { Link } from "@inertiajs/react";
import { ChevronRight } from "lucide-react";
import { BreadcrumbItemProps } from "./types";

const BreadcrumbItem: React.FC<BreadcrumbItemProps> = ({
    label,
    href,
    isLast,
}) => (
    <li className="flex items-center">
        {!isLast && <ChevronRight className="h-4 w-4 text-emerald-400 mx-1" />}
        {href ? (
            <Link
                href={href}
                className="text-sm font-medium text-emerald-500 hover:text-emerald-700 transition-colors"
            >
                {label}
            </Link>
        ) : (
            <span className="text-sm font-semibold text-emerald-700">
                {label}
            </span>
        )}
    </li>
);

export default BreadcrumbItem;
