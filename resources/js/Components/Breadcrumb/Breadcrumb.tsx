import { Link } from "@inertiajs/react";
import { Home } from "lucide-react";
import { BreadcrumbProps } from "./types";
import BreadcrumbItem from "./BreadcrumbItem";

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
    return (
        <nav className="mb-4 flex items-center" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-2 ">
                <li className="inline-flex items-center">
                    <Link
                        href={route("dashboard")}
                        className="inline-flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
                    >
                        <Home className="mr-2 h-4 w-4" />
                        Dashboard
                    </Link>
                </li>
                {items.map((item, index) => (
                    <BreadcrumbItem
                        key={index}
                        label={item.label}
                        href={item.href}
                        isLast={index === items.length}
                    />
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
