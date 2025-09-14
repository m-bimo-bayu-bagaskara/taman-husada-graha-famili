import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Filter as FilterIcon,
    X,
    ChevronDown,
    ChevronUp,
    Search,
    Check,
    RotateCcw,
    Settings2,
    TreePine,
    Leaf,
    Tag,
    MapPin,
    Layers,
} from "lucide-react";
import Button from "../Button/Button";
import { FilterProps, FilterGroup, FilterOption, ActiveFilter } from "./types";

const Filter: React.FC<FilterProps> = ({
    groups,
    values,
    onChange,
    onReset,
    onApply,
    className = "",
    showApplyButton = true,
    showResetButton = true,
    showActiveFiltersCount = true,
    collapsible = true,
    defaultCollapsed = false,
}) => {
    const [isOpen, setIsOpen] = useState(!defaultCollapsed);
    const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
        new Set(groups.filter((g) => g.defaultCollapsed).map((g) => g.key))
    );
    const [searchTerms, setSearchTerms] = useState<Record<string, string>>({});

    // Get active filters count
    const activeFiltersCount = useMemo(() => {
        return Object.entries(values).filter(([key, value]) => {
            if (Array.isArray(value)) return value.length > 0;
            return value !== undefined && value !== null && value !== "";
        }).length;
    }, [values]);

    // Get active filters list
    const activeFilters = useMemo(() => {
        const filters: ActiveFilter[] = [];

        Object.entries(values).forEach(([key, value]) => {
            const group = groups.find((g) => g.key === key);
            if (!group || !value) return;

            if (Array.isArray(value) && value.length > 0) {
                value.forEach((v) => {
                    const option = group.options.find((opt) => opt.value === v);
                    if (option) {
                        filters.push({
                            group: group.label,
                            label: option.label,
                            value: v,
                            displayValue: option.label,
                        });
                    }
                });
            } else if (value !== "" && value !== null && value !== undefined) {
                const option = group.options.find((opt) => opt.value === value);
                filters.push({
                    group: group.label,
                    label: option?.label || String(value),
                    value,
                    displayValue: option?.label || String(value),
                });
            }
        });

        return filters;
    }, [values, groups]);

    const toggleGroup = (groupKey: string) => {
        setCollapsedGroups((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(groupKey)) {
                newSet.delete(groupKey);
            } else {
                newSet.add(groupKey);
            }
            return newSet;
        });
    };

    const handleSearchInGroup = (groupKey: string, searchTerm: string) => {
        setSearchTerms((prev) => ({
            ...prev,
            [groupKey]: searchTerm,
        }));
    };

    const getFilteredOptions = (group: FilterGroup): FilterOption[] => {
        const searchTerm = searchTerms[group.key]?.toLowerCase() || "";
        if (!searchTerm) return group.options;

        return group.options.filter((option) =>
            option.label.toLowerCase().includes(searchTerm)
        );
    };

    const handleOptionChange = (
        groupKey: string,
        optionValue: any,
        groupType: string
    ) => {
        if (groupType === "multiselect" || groupType === "checkbox") {
            const currentValues = values[groupKey] || [];
            const newValues = currentValues.includes(optionValue)
                ? currentValues.filter((v: any) => v !== optionValue)
                : [...currentValues, optionValue];
            onChange(groupKey, newValues);
        } else {
            onChange(groupKey, optionValue);
        }
    };

    const removeActiveFilter = (filter: ActiveFilter) => {
        const group = groups.find((g) => g.label === filter.group);
        if (!group) return;

        if (group.type === "multiselect" || group.type === "checkbox") {
            const currentValues = values[group.key] || [];
            const newValues = currentValues.filter(
                (v: any) => v !== filter.value
            );
            onChange(group.key, newValues);
        } else {
            onChange(group.key, "");
        }
    };

    const handleReset = () => {
        onReset?.();
    };

    const getGroupIcon = (group: FilterGroup) => {
        if (group.icon) return group.icon;

        // Default icons based on common filter types
        switch (group.key.toLowerCase()) {
            case "zone":
            case "zones":
                return <MapPin className="w-4 h-4" />;
            case "tags":
                return <Tag className="w-4 h-4" />;
            case "species":
                return <TreePine className="w-4 h-4" />;
            case "kingdom":
            case "family":
            case "genus":
                return <Layers className="w-4 h-4" />;
            default:
                return <Leaf className="w-4 h-4" />;
        }
    };

    return (
        <div
            className={`bg-white rounded-2xl border border-emerald-200 shadow-lg ${className}`}
        >
            {/* Filter Header */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 rounded-t-2xl sticky top-0 z-30">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <FilterIcon className="w-5 h-5 text-white" />
                        <h3 className="text-white font-semibold">Filters</h3>
                        {showActiveFiltersCount && activeFiltersCount > 0 && (
                            <span className="bg-white/20 text-white px-2 py-1 rounded-full text-xs font-medium">
                                {activeFiltersCount}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        {showResetButton && activeFiltersCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleReset}
                                className="!text-white hover:!bg-white/20 !p-2 flex items-center h-8"
                                leftIcon={<RotateCcw className="w-5 h-5" />}
                                tooltip="Reset filters"
                            >
                                Reset
                            </Button>
                        )}

                        {collapsible && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsOpen(!isOpen)}
                                className="!text-white hover:!bg-white/20 !p-2 flex items-center h-8"
                                leftIcon={
                                    isOpen ? (
                                        <ChevronUp className="w-5 h-5" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5" />
                                    )
                                }
                                tooltip={
                                    isOpen
                                        ? "Collapse filters"
                                        : "Expand filters"
                                }
                            >
                                {isOpen ? "Collapse" : "Expand"}
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Active Filters */}
            <AnimatePresence>
                {activeFilters.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-4 py-3 bg-emerald-50 border-b border-emerald-100 sticky top-14 z-20"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Settings2 className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-medium text-emerald-700">
                                Active Filters:
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {activeFilters.map((filter, index) => (
                                <motion.div
                                    key={`${filter.group}-${filter.value}-${index}`}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="bg-white border border-emerald-200 rounded-lg px-3 py-1.5 flex items-center gap-2 group hover:bg-emerald-50 transition-colors"
                                >
                                    <span className="text-xs text-emerald-600 font-medium">
                                        {filter.group}:
                                    </span>
                                    <span className="text-xs text-gray-700">
                                        {filter.displayValue}
                                    </span>
                                    <button
                                        onClick={() =>
                                            removeActiveFilter(filter)
                                        }
                                        className="text-emerald-400 hover:text-red-500 transition-colors flex items-center justify-center w-4 h-4"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Filter Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 space-y-4 max-h-[60vh] overflow-y-auto"
                        style={{
                            scrollbarWidth: "thin",
                            scrollbarColor: "#10b981 #f3f4f6",
                        }}
                    >
                        {groups.map((group) => (
                            <div
                                key={group.key}
                                className="border border-gray-200 rounded-xl overflow-hidden"
                            >
                                {/* Group Header */}
                                <button
                                    onClick={() =>
                                        group.collapsible !== false &&
                                        toggleGroup(group.key)
                                    }
                                    className={`
                                        w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors
                                        flex items-center justify-between text-left
                                        ${
                                            group.collapsible !== false
                                                ? "cursor-pointer"
                                                : "cursor-default"
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="text-emerald-600 flex items-center justify-center w-5 h-5">
                                            {getGroupIcon(group)}
                                        </div>
                                        <span className="font-medium text-gray-800">
                                            {group.label}
                                        </span>
                                        {values[group.key] && (
                                            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-medium">
                                                {Array.isArray(
                                                    values[group.key]
                                                )
                                                    ? values[group.key].length
                                                    : "1"}
                                            </span>
                                        )}
                                    </div>
                                    {group.collapsible !== false && (
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-500 transition-transform ${
                                                collapsedGroups.has(group.key)
                                                    ? ""
                                                    : "rotate-180"
                                            }`}
                                        />
                                    )}
                                </button>

                                {/* Group Content */}
                                <AnimatePresence>
                                    {!collapsedGroups.has(group.key) && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                            }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="bg-white"
                                        >
                                            <div className="p-4 space-y-3">
                                                {/* Search within group */}
                                                {group.searchable && (
                                                    <div className="relative">
                                                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4">
                                                            <Search className="w-4 h-4 text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="text"
                                                            placeholder={`Search ${group.label.toLowerCase()}...`}
                                                            value={
                                                                searchTerms[
                                                                    group.key
                                                                ] || ""
                                                            }
                                                            onChange={(e) =>
                                                                handleSearchInGroup(
                                                                    group.key,
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                                                        />
                                                    </div>
                                                )}

                                                {/* Options */}
                                                <div
                                                    className="space-y-2 max-h-48 overflow-y-auto pr-2"
                                                    style={{
                                                        scrollbarWidth: "thin",
                                                        scrollbarColor:
                                                            "#10b981 #f3f4f6",
                                                    }}
                                                >
                                                    {getFilteredOptions(
                                                        group
                                                    ).map((option) => (
                                                        <label
                                                            key={option.value}
                                                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer group"
                                                        >
                                                            <div className="relative flex items-center justify-center w-4 h-4">
                                                                <input
                                                                    type={
                                                                        group.type ===
                                                                            "multiselect" ||
                                                                        group.type ===
                                                                            "checkbox"
                                                                            ? "checkbox"
                                                                            : "radio"
                                                                    }
                                                                    name={
                                                                        group.key
                                                                    }
                                                                    value={String(
                                                                        option.value
                                                                    )}
                                                                    checked={
                                                                        group.type ===
                                                                            "multiselect" ||
                                                                        group.type ===
                                                                            "checkbox"
                                                                            ? (
                                                                                  values[
                                                                                      group
                                                                                          .key
                                                                                  ] ||
                                                                                  []
                                                                              ).includes(
                                                                                  option.value
                                                                              )
                                                                            : values[
                                                                                  group
                                                                                      .key
                                                                              ] ===
                                                                              option.value
                                                                    }
                                                                    onChange={() =>
                                                                        handleOptionChange(
                                                                            group.key,
                                                                            option.value,
                                                                            group.type
                                                                        )
                                                                    }
                                                                    className="sr-only"
                                                                />
                                                                <div
                                                                    className={`
                                                                        w-5 h-5 border-2 transition-all duration-200 flex items-center justify-center
                                                                        ${
                                                                            group.type ===
                                                                            "radio"
                                                                                ? "rounded-full"
                                                                                : "rounded"
                                                                        }
                                                                        ${
                                                                            (
                                                                                group.type ===
                                                                                    "multiselect" ||
                                                                                group.type ===
                                                                                    "checkbox"
                                                                                    ? (
                                                                                          values[
                                                                                              group
                                                                                                  .key
                                                                                          ] ||
                                                                                          []
                                                                                      ).includes(
                                                                                          option.value
                                                                                      )
                                                                                    : values[
                                                                                          group
                                                                                              .key
                                                                                      ] ===
                                                                                      option.value
                                                                            )
                                                                                ? "border-emerald-500 bg-emerald-500"
                                                                                : "border-gray-300 group-hover:border-emerald-400"
                                                                        }
                                                                    `}
                                                                >
                                                                    {(group.type ===
                                                                        "multiselect" ||
                                                                    group.type ===
                                                                        "checkbox"
                                                                        ? (
                                                                              values[
                                                                                  group
                                                                                      .key
                                                                              ] ||
                                                                              []
                                                                          ).includes(
                                                                              option.value
                                                                          )
                                                                        : values[
                                                                              group
                                                                                  .key
                                                                          ] ===
                                                                          option.value) && (
                                                                        <Check className="w-3 h-3 text-white" />
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center gap-2 flex-1">
                                                                {option.icon && (
                                                                    <div className="text-emerald-600 flex items-center justify-center w-4 h-4">
                                                                        {
                                                                            option.icon
                                                                        }
                                                                    </div>
                                                                )}
                                                                <span className="text-sm text-gray-700 group-hover:text-emerald-700 transition-colors">
                                                                    {
                                                                        option.label
                                                                    }
                                                                </span>
                                                                {option.count !==
                                                                    undefined && (
                                                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full ml-auto">
                                                                        {
                                                                            option.count
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </label>
                                                    ))}
                                                </div>

                                                {getFilteredOptions(group)
                                                    .length === 0 &&
                                                    group.searchable &&
                                                    searchTerms[group.key] && (
                                                        <div className="text-center py-4 text-gray-500 text-sm">
                                                            No options found for
                                                            "
                                                            {
                                                                searchTerms[
                                                                    group.key
                                                                ]
                                                            }
                                                            "
                                                        </div>
                                                    )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {showApplyButton && isOpen && (
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 rounded-b-2xl sticky bottom-0 z-30">
                    <div className="flex gap-2 justify-end">
                        {showResetButton && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleReset}
                                leftIcon={<RotateCcw className="w-5 h-5" />}
                                disabled={activeFiltersCount === 0}
                                className="flex items-center h-10"
                            >
                                Reset
                            </Button>
                        )}
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={onApply}
                            leftIcon={<FilterIcon className="w-5 h-5" />}
                            gradient
                            className="flex items-center h-10"
                        >
                            Apply Filters
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Filter;
