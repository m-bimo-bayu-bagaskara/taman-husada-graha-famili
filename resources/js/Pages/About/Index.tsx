import React from "react";
import { Head } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import Hero from "./Partials/Hero";
import Introduction from "./Partials/Introduction";
import VisionMission from "./Partials/VisionMission";
import Location from "./Partials/Location";
import Activities from "./Partials/Activities";
import Partnership from "./Partials/Partnership";
import { User, Zone } from "@/types";

interface AboutProps {
    user?: User | null;
    zones?: Zone[];
}

const Index: React.FC<AboutProps> = ({ user = null, zones = [] }) => {
    return (
        <>
            <Head title="Tentang Kami - Taman Husada Graha Famili" />

            <GuestLayout
                user={user}
                title="Tentang Kami - Taman Husada Graha Famili"
                showNavbar={true}
                showFooter={true}
                fullWidth={true}
                showCard={false}
                showHeader={false}
                zones={zones}
            >
                {/* Hero Section */}
                <Hero />

                {/* Introduction Section */}
                <Introduction />

                {/* Vision Mission Section */}
                <VisionMission />

                {/* Location Section */}
                <Location />

                {/* Activities Section */}
                <Activities />

                {/* Partnership Section */}
                <Partnership />
            </GuestLayout>
        </>
    );
};

export default Index;
