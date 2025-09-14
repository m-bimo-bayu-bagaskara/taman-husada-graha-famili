"use client";

import React, { useRef } from "react";
import GuestLayout from "@/Layouts/GuestLayout";
import { User, Zone, Plant as PlantType } from "@/types";
import Hero from "./Partials/Hero";
import FeaturedPlants from "./Partials/FeaturedPlants";
import AllPlants from "./Partials/AllPlants";
import { Head } from "@inertiajs/react";

interface PlantsIndexProps {
    auth: { user?: User | null };
    zones?: Zone[] | null;
    featuredPlants: PlantType[];
    allPlants: PlantType[];
}

const PlantsIndex: React.FC<PlantsIndexProps> = ({
    auth,
    zones,
    featuredPlants,
    allPlants,
}) => {
    // Ref untuk section AllPlants
    const allPlantsRef = useRef<HTMLDivElement>(null);
    const scrollToAllPlants = () => {
        if (allPlantsRef.current) {
            const offsetTop = allPlantsRef.current.offsetTop - 100;

            window.scrollTo({
                top: offsetTop,
                behavior: "smooth",
            });
        }
    };

    return (
        <>
            <Head title="Koleksi Tanaman - Taman Husada" />

            <GuestLayout
                user={auth.user}
                zones={zones}
                showNavbar={true}
                showFooter={true}
                fullWidth={true}
                showCard={false}
                showHeader={false}
            >
                <Hero onScrollToAllPlants={scrollToAllPlants} />
                <FeaturedPlants
                    plants={featuredPlants}
                    onScrollToAllPlants={scrollToAllPlants}
                />
                <div ref={allPlantsRef}>
                    <AllPlants plants={allPlants} zones={zones} />
                </div>
            </GuestLayout>
        </>
    );
};

export default PlantsIndex;
