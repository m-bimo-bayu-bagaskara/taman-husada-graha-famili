import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, FileX, Loader2 } from "lucide-react";
import { TableProps, TableColumn, SortConfig } from "./types";
import ActionButton from "./ActionButton";
import ActionDropdown from "./ActionDropdown";

const Table = <T extends Record<string, any>>({
    columns,
    data,
    loading = false,
    emptyText = "No data available",
    emptyIcon,
    rowKey = "id",
    onRowClick,
    actions = [],
    actionsLabel = "Actions",
    actionsWidth = "120px",
    className = "",
    size = "md",
    striped = false,
    bordered = true,
    hoverable = true,
    sticky = false,
}: TableProps<T>) => {
    const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

    // Get row key with proper type handling
    const getRowKey = (record: T, index: number): string => {
        if (typeof rowKey === "function") {
            const key = rowKey(record);
            return String(key); // Convert to string
        }
        const key = record[rowKey as string];
        return key ? String(key) : String(index); // Convert to string with fallback
    };

    // Handle sorting
    const handleSort = (key: string) => {
        let direction: "asc" | "desc" = "asc";
        if (
            sortConfig &&
            sortConfig.key === key &&
            sortConfig.direction === "asc"
        ) {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    // Sort data
    const sortedData = React.useMemo(() => {
        if (!sortConfig) return data;

        return [...data].sort((a, b) => {
            const aValue = getNestedValue(a, sortConfig.key);
            const bValue = getNestedValue(b, sortConfig.key);

            // Handle different data types for sorting
            if (aValue === null || aValue === undefined) return 1;
            if (bValue === null || bValue === undefined) return -1;

            // Convert to comparable values
            const aComp =
                typeof aValue === "string" ? aValue.toLowerCase() : aValue;
            const bComp =
                typeof bValue === "string" ? bValue.toLowerCase() : bValue;

            if (aComp < bComp) {
                return sortConfig.direction === "asc" ? -1 : 1;
            }
            if (aComp > bComp) {
                return sortConfig.direction === "asc" ? 1 : -1;
            }
            return 0;
        });
    }, [data, sortConfig]);

    // Get nested value from object with proper error handling
    const getNestedValue = (obj: any, path: string): any => {
        if (!path || !obj) return null;

        try {
            return path.split(".").reduce((value, key) => {
                return value && value[key] !== undefined ? value[key] : null;
            }, obj);
        } catch (error) {
            return null;
        }
    };

    // Get size classes
    const getSizeClasses = () => {
        const sizes = {
            sm: "text-xs",
            md: "text-sm",
            lg: "text-base",
        };
        return sizes[size];
    };

    // Get cell padding
    const getCellPadding = () => {
        const paddings = {
            sm: "px-3 py-2",
            md: "px-4 py-3",
            lg: "px-6 py-4",
        };
        return paddings[size];
    };

    // Render cell content
    const renderCell = (column: TableColumn<T>, record: T, index: number) => {
        if (column.render) {
            const value = column.dataIndex
                ? getNestedValue(record, column.dataIndex)
                : record;
            return column.render(value, record, index);
        }

        const value = getNestedValue(record, column.dataIndex || column.key);

        // Handle different value types
        if (value === null || value === undefined) return "-";
        if (typeof value === "boolean") return value ? "Yes" : "No";
        if (typeof value === "object") return JSON.stringify(value);

        return String(value);
    };

    // Render action buttons with proper type handling
    const renderActions = (record: T) => {
        const visibleActions = actions.filter(
            (action) => !action.show || action.show(record)
        );

        if (visibleActions.length === 0) return null;

        if (visibleActions.length <= 3) {
            return (
                <div className="flex items-center justify-end space-x-1">
                    {visibleActions.map((action) => (
                        <ActionButton
                            key={action.key}
                            action={action}
                            record={record}
                        />
                    ))}
                </div>
            );
        }

        return <ActionDropdown actions={visibleActions} record={record} />;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                <span className="ml-2 text-gray-600">Loading...</span>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="w-12 h-12 mx-auto mb-4 text-gray-400">
                    {emptyIcon || <FileX className="w-full h-full" />}
                </div>
                <p className="text-gray-600">{emptyText}</p>
            </div>
        );
    }

    return (
        <div className={`overflow-x-auto ${className}`}>
            <div className="rounded-2xl shadow-lg border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-green-50">
                <table className="min-w-full divide-y divide-emerald-100">
                    {/* Table Header */}
                    <thead
                        className={`bg-gradient-to-r from-emerald-100 via-white to-green-100 ${
                            sticky ? "sticky top-0 z-10" : ""
                        }`}
                    >
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    scope="col"
                                    className={`
                                    ${getCellPadding()} text-left text-xs font-bold text-emerald-700 uppercase tracking-wider
                                    ${
                                        column.sortable
                                            ? "cursor-pointer hover:bg-emerald-50"
                                            : ""
                                    }
                                    ${
                                        column.align === "center"
                                            ? "text-center"
                                            : ""
                                    }
                                    ${
                                        column.align === "right"
                                            ? "text-right"
                                            : ""
                                    }
                                    ${column.headerClassName || ""}
                                    rounded-tl-xl first:pl-6 last:pr-6
                                `}
                                    style={{ width: column.width }}
                                    onClick={() =>
                                        column.sortable &&
                                        handleSort(column.key)
                                    }
                                >
                                    <div className="flex items-center space-x-1">
                                        {/* Nature icon for header */}
                                        <span className="inline-block align-middle">
                                            {column.key === "title" && (
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 20 20"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M10 2C12 7 18 7 18 7C18 7 12 9 10 14C8 9 2 7 2 7C2 7 8 7 10 2Z"
                                                        fill="#34d399"
                                                    />
                                                </svg>
                                            )}
                                        </span>
                                        <span>{column.title}</span>
                                        {column.sortable && (
                                            <div className="flex flex-col">
                                                <ChevronUp
                                                    className={`w-3 h-3 ${
                                                        sortConfig?.key ===
                                                            column.key &&
                                                        sortConfig.direction ===
                                                            "asc"
                                                            ? "text-emerald-700"
                                                            : "text-emerald-300"
                                                    }`}
                                                />
                                                <ChevronDown
                                                    className={`w-3 h-3 -mt-1 ${
                                                        sortConfig?.key ===
                                                            column.key &&
                                                        sortConfig.direction ===
                                                            "desc"
                                                            ? "text-emerald-700"
                                                            : "text-emerald-300"
                                                    }`}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </th>
                            ))}
                            {actions.length > 0 && (
                                <th
                                    scope="col"
                                    className={`${getCellPadding()} text-right text-xs font-bold text-emerald-700 uppercase tracking-wider rounded-tr-xl`}
                                    style={{ width: actionsWidth }}
                                >
                                    {actionsLabel}
                                </th>
                            )}
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody
                        className={`bg-white divide-y divide-emerald-50 ${getSizeClasses()}`}
                    >
                        <AnimatePresence>
                            {sortedData.map((record, index) => (
                                <motion.tr
                                    key={getRowKey(record, index)}
                                    className={`
                                    transition-colors duration-200
                                    ${hoverable ? "hover:bg-emerald-50/60" : ""}
                                    ${
                                        striped && index % 2 === 1
                                            ? "bg-green-50/40"
                                            : ""
                                    }
                                    ${onRowClick ? "cursor-pointer" : ""}
                                    ${
                                        bordered
                                            ? "border-b border-emerald-100"
                                            : ""
                                    }
                                    rounded-xl
                                `}
                                    onClick={() => onRowClick?.(record, index)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{
                                        duration: 0.2,
                                        delay: index * 0.05,
                                    }}
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={column.key}
                                            className={`
                                            ${getCellPadding()}
                                            ${
                                                column.align === "center"
                                                    ? "text-center"
                                                    : ""
                                            }
                                            ${
                                                column.align === "right"
                                                    ? "text-right"
                                                    : ""
                                            }
                                            ${column.className || ""}
                                            rounded-xl
                                        `}
                                        >
                                            {renderCell(column, record, index)}
                                        </td>
                                    ))}
                                    {actions.length > 0 && (
                                        <td
                                            className={`${getCellPadding()} text-right rounded-xl`}
                                        >
                                            {renderActions(record)}
                                        </td>
                                    )}
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default Table;
