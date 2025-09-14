import React from "react";
import { motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    MoreHorizontal,
} from "lucide-react";
import PaginationButton from "./PaginationButton";
import { PaginationProps } from "./types";

const Pagination: React.FC<PaginationProps> = ({
    links,
    meta,
    preserveScroll = true,
    preserveState = true,
    className = "",
}) => {
    // Jika hanya ada 1 halaman, jangan tampilkan pagination
    if (meta.last_page <= 1) return null;

    const renderPageNumbers = () => {
        const pages = [];
        const currentPage = meta.current_page;
        const lastPage = meta.last_page;

        // Always show first page
        if (currentPage > 3) {
            pages.push(
                <PaginationButton
                    key="1"
                    href={links.find((link) => link.label === "1")?.url || ""}
                    active={currentPage === 1}
                    preserveScroll={preserveScroll}
                    preserveState={preserveState}
                >
                    1
                </PaginationButton>
            );

            if (currentPage > 4) {
                pages.push(
                    <span key="dots1" className="px-3 py-2 text-gray-500">
                        <MoreHorizontal className="w-4 h-4" />
                    </span>
                );
            }
        }

        // Show pages around current page
        const start = Math.max(1, currentPage - 2);
        const end = Math.min(lastPage, currentPage + 2);

        for (let i = start; i <= end; i++) {
            const pageLink = links.find((link) => link.label === i.toString());
            pages.push(
                <PaginationButton
                    key={i}
                    href={pageLink?.url || ""}
                    active={i === currentPage}
                    preserveScroll={preserveScroll}
                    preserveState={preserveState}
                >
                    {i}
                </PaginationButton>
            );
        }

        // Always show last page
        if (currentPage < lastPage - 2) {
            if (currentPage < lastPage - 3) {
                pages.push(
                    <span key="dots2" className="px-3 py-2 text-gray-500">
                        <MoreHorizontal className="w-4 h-4" />
                    </span>
                );
            }

            pages.push(
                <PaginationButton
                    key={lastPage}
                    href={
                        links.find((link) => link.label === lastPage.toString())
                            ?.url || ""
                    }
                    active={currentPage === lastPage}
                    preserveScroll={preserveScroll}
                    preserveState={preserveState}
                >
                    {lastPage}
                </PaginationButton>
            );
        }

        return pages;
    };

    return (
        <motion.div
            className={`flex items-center justify-between bg-white px-4 py-3 sm:px-6 rounded-lg shadow-sm border border-gray-200 ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Mobile View */}
            <div className="flex flex-1 justify-between sm:hidden">
                <PaginationButton
                    href={
                        links.find((link) => link.label === "&laquo; Previous")
                            ?.url || ""
                    }
                    disabled={
                        !links.find((link) => link.label === "&laquo; Previous")
                            ?.url
                    }
                    preserveScroll={preserveScroll}
                    preserveState={preserveState}
                    className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                </PaginationButton>

                <PaginationButton
                    href={
                        links.find((link) => link.label === "Next &raquo;")
                            ?.url || ""
                    }
                    disabled={
                        !links.find((link) => link.label === "Next &raquo;")
                            ?.url
                    }
                    preserveScroll={preserveScroll}
                    preserveState={preserveState}
                    className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                </PaginationButton>
            </div>

            {/* Desktop View */}
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                {/* Info Text */}
                <div>
                    <p className="text-sm text-gray-700">
                        Showing{" "}
                        <span className="font-medium text-green-600">
                            {meta.from}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium text-green-600">
                            {meta.to}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium text-green-600">
                            {meta.total}
                        </span>{" "}
                        results
                    </p>
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center space-x-1">
                    {/* First Page */}
                    <PaginationButton
                        href={links[0]?.url || ""}
                        disabled={meta.current_page === 1}
                        preserveScroll={preserveScroll}
                        preserveState={preserveState}
                        title="First page"
                    >
                        <ChevronsLeft className="w-4 h-4" />
                    </PaginationButton>

                    {/* Previous Page */}
                    <PaginationButton
                        href={
                            links.find(
                                (link) => link.label === "&laquo; Previous"
                            )?.url || ""
                        }
                        disabled={
                            !links.find(
                                (link) => link.label === "&laquo; Previous"
                            )?.url
                        }
                        preserveScroll={preserveScroll}
                        preserveState={preserveState}
                        title="Previous page"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </PaginationButton>

                    {/* Page Numbers */}
                    {renderPageNumbers()}

                    {/* Next Page */}
                    <PaginationButton
                        href={
                            links.find((link) => link.label === "Next &raquo;")
                                ?.url || ""
                        }
                        disabled={
                            !links.find((link) => link.label === "Next &raquo;")
                                ?.url
                        }
                        preserveScroll={preserveScroll}
                        preserveState={preserveState}
                        title="Next page"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </PaginationButton>

                    {/* Last Page */}
                    <PaginationButton
                        href={links[links.length - 1]?.url || ""}
                        disabled={meta.current_page === meta.last_page}
                        preserveScroll={preserveScroll}
                        preserveState={preserveState}
                        title="Last page"
                    >
                        <ChevronsRight className="w-4 h-4" />
                    </PaginationButton>
                </div>
            </div>
        </motion.div>
    );
};

export default Pagination;
