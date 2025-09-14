import React from "react";
import { Head } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";
import Hero from "./Partials/Hero";
import Catalog from "./Partials/Catalog";
import {
    Event as EventType,
    Plant as PlantType,
    Tag,
    User as UserType,
    Zone,
} from "@/types";
import Event from "./Partials/Event";
import Plant from "./Partials/Plant";
import TagCloud from "./Partials/TagCloud";

interface HomeProps {
    user?: UserType | null;
    tagPlants: Tag[];
    tagEvents: Tag[];
    plants: PlantType[];
    events: EventType[];
    zones: Zone[] | null;
}

const Index: React.FC<HomeProps> = ({
    user,
    events,
    plants,
    tagPlants,
    tagEvents,
    zones,
}) => {
    return (
        <GuestLayout
            user={user}
            title="Taman Husada Graha Famili"
            showNavbar={true}
            showFooter={true}
            fullWidth={true}
            showCard={false}
            showHeader={false}
            zones={zones}
        >
            <Head title="Beranda - Taman Husada Graha Famili" />

            <Hero />
            <TagCloud tagPlants={tagPlants} tagEvents={tagEvents} />
            <Catalog />
            <Plant plants={plants} />
            <Event events={events} />
        </GuestLayout>
    );
};

export default Index;
