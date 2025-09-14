export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    password: string;
    phone: string;
    address: string;
    image: string;
    events?: Event[];
    comments?: Comment[];
    created_at: string;
    updated_at: string;
    email_verified_at?: string;
}

export interface Comment {
    id: number;
    content: string;
    commentable_id: number;
    commentable_type: string;
    user: User;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
}

export interface Zone {
    id: number;
    name: string;
    description: string;
    slug: string;
    plants?: Plant[];
    created_at: string;
    updated_at: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    events?: Event[];
    description?: string;
    created_at: string;
    updated_at: string;
}

export interface Tag {
    events_count: number;
    plants_count: number;
    id: number;
    name: string;
    description?: string;
    slug: string;
    created_at: string;
    updated_at: string;
    pivot?: Taggable;
}

export interface Taggable {
    taggable_id: number;
    tag_id: number;
    taggable_type: "App\\Models\\Plant" | "App\\Models\\Event";
}

export interface Event {
    id: number;
    user_id: number;
    category_id: number;
    title: string;
    content: string;
    excerpt?: string;
    published_at?: string;
    date: string;
    time: string;
    slug: string;
    thumbnail?: string;
    status: "draft" | "published";
    user: User;
    category: Category;
    comments?: Comment[];
    tags?: Tag[];
    created_at: string;
    updated_at: string;
}

export interface Plant {
    id: number;
    species_id: number;
    zone_id: number;
    name: string;
    distribution?: string;
    habitat_description?: string;
    cultivation_info?: string;
    scientific_name: string;
    description: string;
    slug: string;
    chemical_compounds: string;
    qr_image: string;
    qr_uuid: string;
    thumbnail: string;
    species: Species;
    zone: Zone;
    comments?: Comment[];
    common_names?: CommonName[];
    galleries?: Gallery[];
    habitats?: Habitat[];
    medical_uses?: MedicalUse[];
    part_useds?: PartUsed[];
    pharmacology_aspects?: PharmacologyAspect[];
    tags?: Tag[];
    created_at: string;
    updated_at: string;
}

export interface CommonName {
    id: number;
    plant_id: number;
    name: string;
    location: string;
    plant: Plant;
    created_at: string;
    updated_at: string;
}

export interface Gallery {
    id: number;
    plant_id: number;
    image_url: string;
    plant: Plant;
    created_at: string;
    updated_at: string;
}

export interface Habitat {
    id: number;
    plant_id: number;
    name: string;
    description: string;
    plant: Plant;
    created_at: string;
    updated_at: string;
}

export interface MedicalUse {
    id: number;
    plant_id: number;
    name: string;
    description: string;
    plant: Plant;
    created_at: string;
    updated_at: string;
}

export interface PartUsed {
    id: number;
    plant_id: number;
    part: string;
    usage: string;
    plant: Plant;
    created_at: string;
    updated_at: string;
}

export interface PharmacologyType {
    id: number;
    name: string;
    description?: string;
    slug: string;
    pharmacology_aspects?: PharmacologyAspect[];
    created_at: string;
    updated_at: string;
}

export interface PharmacologyAspect {
    id: number;
    plant: Plant;
    pharmacology_type: PharmacologyType;
    plant_id: number;
    pharmacology_type_id: number;
    description: string;
    created_at: string;
    updated_at: string;
}

export interface Species {
    id: number;
    name: string;
    description?: string;
    genus: Genus;
    plants?: Plant[];
    created_at: string;
    updated_at: string;
}

export interface Genus {
    id: number;
    name: string;
    description?: string;
    family: Family;
    species?: Species[];
    created_at: string;
    updated_at: string;
}

export interface Family {
    id: number;
    name: string;
    description?: string;
    genus?: Genus[];
    order: Order;
    created_at: string;
    updated_at: string;
}

export interface Order {
    id: number;
    name: string;
    description?: string;
    families?: Family[];
    class: Class;
    created_at: string;
    updated_at: string;
}

export interface Class {
    id: number;
    name: string;
    description?: string;
    orders?: Order[];
    phylum: Phylum;
    created_at: string;
    updated_at: string;
}

export interface Phylum {
    id: number;
    name: string;
    description?: string;
    classes?: Class[];
    kingdom: Kingdom;
    created_at: string;
    updated_at: string;
}

export interface Kingdom {
    id: number;
    name: string;
    description?: string;
    phylums?: Phylum[];
    created_at: string;
    updated_at: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>
> = T & {
    auth: {
        user: User;
    };
};
