import React, { useState, useMemo, useCallback } from "react";
import { Head, router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { User, Event, Zone, Category } from "@/types";
import GuestLayout from "@/Layouts/GuestLayout";
import Hero from "./Partials/Hero";
import UpcomingEvents from "./Partials/UpcomingEvents";
import AllEvents from "./Partials/AllEvents";

interface EventIndexProps {
    allEvents: Event[];
    upcomingEvents: Event[];
    categories: Category[];
    filterOptions?: {
        categories: Array<{ id: number; name: string }>;
        tags: Array<{ id: number; name: string }>;
        statuses: Array<{ value: string; label: string }>;
    };
    filters?: {
        search?: string;
        category?: string;
        tags?: string[];
        status?: string;
        sort_by?: string;
        sort_order?: string;
    };
    searchStats?: {
        total: number;
        has_filters: boolean;
    };
    user?: User | undefined;
    zones?: Zone[];
}

export default function EventIndex({
    allEvents,
    upcomingEvents,
    categories,
    filterOptions = { categories: [], tags: [], statuses: [] },
    filters = {},
    searchStats,
    user,
    zones,
}: EventIndexProps) {
    // Current filter state
    const [currentFilters, setCurrentFilters] = useState({
        search: filters.search || "",
        category: filters.category || "",
        tags: filters.tags || [],
        status: filters.status || "all",
    });

    // Handle search change
    const handleSearchChange = useCallback(
        (query: string) => {
            const newFilters = { ...currentFilters, search: query };
            setCurrentFilters(newFilters);

            // Update URL with new filters
            router.get(route("events"), newFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [currentFilters]
    );

    // Handle category change
    const handleCategoryChange = useCallback(
        (category: string) => {
            const newFilters = { ...currentFilters, category };
            setCurrentFilters(newFilters);

            // Update URL with new filters
            router.get(route("events"), newFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [currentFilters]
    );

    // Handle tag filter change
    const handleTagsChange = useCallback(
        (tags: string[]) => {
            const newFilters = { ...currentFilters, tags };
            setCurrentFilters(newFilters);

            // Update URL with new filters
            router.get(route("events"), newFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [currentFilters]
    );

    // Handle status filter change
    const handleStatusChange = useCallback(
        (status: string) => {
            const newFilters = { ...currentFilters, status };
            setCurrentFilters(newFilters);

            // Update URL with new filters
            router.get(route("events"), newFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        },
        [currentFilters]
    );

    // Handle clear all filters
    const handleClearFilters = useCallback(() => {
        const resetFilters = {
            search: "",
            category: "",
            tags: [],
            status: "all",
        };
        setCurrentFilters(resetFilters);

        router.get(
            route("events"),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    }, []);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    return (
        <GuestLayout
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
            user={user}
            className="bg-gradient-to-br from-emerald-50/30 via-white to-green-50/20"
        >
            <Head title="Events & Workshop - Taman Husada Graha Famili" />

            <motion.div
                className="min-h-screen"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Hero Section */}
                <motion.section variants={sectionVariants}>
                    <Hero />
                </motion.section>

                {/* Upcoming Events Section */}
                <motion.section
                    className="py-16 bg-white/50"
                    variants={sectionVariants}
                >
                    <UpcomingEvents events={upcomingEvents} />
                </motion.section>

                {/* All Events Section */}
                <motion.section className="py-16" variants={sectionVariants}>
                    <AllEvents
                        events={allEvents}
                        categories={categories}
                        filterOptions={filterOptions}
                        searchQuery={currentFilters.search}
                        selectedCategory={currentFilters.category}
                        selectedTags={currentFilters.tags}
                        selectedStatus={currentFilters.status}
                        searchStats={searchStats}
                        onSearchChange={handleSearchChange}
                        onCategoryChange={handleCategoryChange}
                        onTagsChange={handleTagsChange}
                        onStatusChange={handleStatusChange}
                        onClearFilters={handleClearFilters}
                    />
                </motion.section>
            </motion.div>
        </GuestLayout>
    );
}
