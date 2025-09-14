"use client";

import React, { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Leaf,
    Save,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    FileText,
    UploadCloud,
    MapPin,
    X,
    Tags,
    Dna,
    Trash2,
} from "lucide-react";
import { router } from "@inertiajs/react";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import {
    FileInput,
    SelectInput,
    TextInput,
    TagInput,
    TextAreaInput,
    CreatableInput,
} from "@/Components/Input";
import { Button } from "@/Components/Button";
import { LoadingState } from "@/Components/State";
import { Form, FormSection } from "@/Components/Form";
import { toast } from "sonner";
import { motion } from "framer-motion";
import axios from "axios";
import { Plant, Tag, Zone } from "@/types";

const creatableStringOrNumber = () =>
    z.union([z.number(), z.string()]).optional().nullable();

const plantSchema = z.object({
    name: z.string().min(1, "Nama umum tanaman wajib diisi"),
    scientific_name: z.string().optional(),
    description: z.string().optional(),
    chemical_compounds: z.string().optional(),
    distribution: z.string().optional(),
    habitat_description: z.string().optional(),
    cultivation_info: z.string().optional(),
    zone_id: creatableStringOrNumber(),
    kingdom: creatableStringOrNumber(),
    phylum: creatableStringOrNumber(),
    class: creatableStringOrNumber(),
    order: creatableStringOrNumber(),
    family: creatableStringOrNumber(),
    genus: creatableStringOrNumber(),
    species: creatableStringOrNumber(),
    thumbnail: z.any().optional().nullable(),
    remove_thumbnail: z.boolean().optional(),
    tags: z.array(z.union([z.number(), z.string()])).optional(),
    _method: z.literal("PUT").optional(),
});

type PlantFormValues = z.infer<typeof plantSchema>;
type SelectOption = { value: number | string; label: string };

interface PlantEditProps {
    plant: Plant;
    tags: Tag[];
    zones: Zone[];
    errors?: Record<string, string>;
}

interface TagOption {
    value: number | string;
    label: string;
    isNew?: boolean;
}

export default function PlantEdit({
    plant,
    tags,
    zones,
    errors = {},
}: PlantEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [removeThumbnail, setRemoveThumbnail] = useState(false);
    const [zoneOptions, setZoneOptions] = useState<SelectOption[]>([]);
    const [kingdomOptions, setKingdomOptions] = useState<SelectOption[]>([]);
    const [phylumOptions, setPhylumOptions] = useState<SelectOption[]>([]);
    const [classOptions, setClassOptions] = useState<SelectOption[]>([]);
    const [orderOptions, setOrderOptions] = useState<SelectOption[]>([]);
    const [familyOptions, setFamilyOptions] = useState<SelectOption[]>([]);
    const [genusOptions, setGenusOptions] = useState<SelectOption[]>([]);
    const [speciesOptions, setSpeciesOptions] = useState<SelectOption[]>([]);

    const tagOptions: TagOption[] = tags.map((tag) => ({
        value: tag.id,
        label: tag.name,
    }));

    const currentPlantTags = plant.tags?.map((tag) => tag.id) || [];

    const getTaxonomyValue = (path: string) => {
        try {
            const keys = path.split(".");
            let current: any = plant;
            for (const key of keys) {
                if (current && current[key]) {
                    current = current[key];
                } else {
                    return null;
                }
            }
            return current?.id || null;
        } catch (error) {
            console.error(
                `Error getting taxonomy value for path: ${path}`,
                error
            );
            return null;
        }
    };

    const getCurrentTaxonomyData = () => {
        // Try different possible data structures
        const kingdomId =
            getTaxonomyValue(
                "species.genus.family.order.class.phylum.kingdom"
            ) ||
            plant.species.genus.family.order.class.phylum.kingdom?.id ||
            null;
        const phylumId =
            getTaxonomyValue("species.genus.family.order.class.phylum") ||
            plant.species.genus.family.order.class.phylum?.id ||
            null;
        const classId =
            getTaxonomyValue("species.genus.family.order.class") ||
            plant.species.genus.family.order.class?.id ||
            null;
        const orderId =
            getTaxonomyValue("species.genus.family.order") ||
            plant.species.genus.family.order?.id ||
            null;
        const familyId =
            getTaxonomyValue("species.genus.family") ||
            plant.species.genus.family?.id ||
            null;
        const genusId =
            getTaxonomyValue("species.genus") ||
            plant.species.genus?.id ||
            null;
        const speciesId =
            getTaxonomyValue("species") || plant.species?.id || null;

        return {
            kingdom: kingdomId,
            phylum: phylumId,
            class: classId,
            order: orderId,
            family: familyId,
            genus: genusId,
            species: speciesId,
        };
    };

    const currentTaxonomy = getCurrentTaxonomyData();

    const { control, handleSubmit, setValue, reset, watch, setError } =
        useForm<PlantFormValues>({
            resolver: zodResolver(plantSchema),
            defaultValues: {
                name: plant.name || "",
                scientific_name: plant.scientific_name || "",
                description: plant.description || "",
                chemical_compounds: plant.chemical_compounds || "",
                distribution: plant.distribution || "",
                habitat_description: plant.habitat_description || "",
                cultivation_info: plant.cultivation_info || "",
                zone_id: plant.zone?.id || null,
                kingdom: currentTaxonomy.kingdom,
                phylum: currentTaxonomy.phylum,
                class: currentTaxonomy.class,
                order: currentTaxonomy.order,
                family: currentTaxonomy.family,
                genus: currentTaxonomy.genus,
                species: currentTaxonomy.species,
                thumbnail: null,
                remove_thumbnail: false,
                tags: currentPlantTags,
                _method: "PUT",
            },
        });

    const watchTaxonomy = watch([
        "kingdom",
        "phylum",
        "class",
        "order",
        "family",
        "genus",
    ]);

    const watchedName = watch("name");

    const fetchOptions = useCallback(
        async (
            url: string,
            params: Record<string, any>,
            setter: React.Dispatch<React.SetStateAction<SelectOption[]>>
        ) => {
            try {
                const response = await axios.get(url, { params });
                const options = response.data.data.map((item: any) => ({
                    value: item.id,
                    label: item.name,
                }));
                setter(options);
                return options;
            } catch (error) {
                console.error("Error fetching options:", error);
                setter([]);
                return [];
            }
        },
        []
    );

    const addCurrentItemToOptions = (
        options: SelectOption[],
        currentValue: any,
        currentItem: any
    ) => {
        if (
            currentValue &&
            currentItem &&
            !options.find((opt) => opt.value === currentValue)
        ) {
            return [
                { value: currentItem.id, label: currentItem.name },
                ...options,
            ];
        }
        return options;
    };

    const handleTaxonomyChange = (level: keyof PlantFormValues, value: any) => {
        const levels: (keyof PlantFormValues)[] = [
            "kingdom",
            "phylum",
            "class",
            "order",
            "family",
            "genus",
            "species",
        ];
        const currentIndex = levels.indexOf(level);
        levels
            .slice(currentIndex + 1)
            .forEach((nextLevel) => setValue(nextLevel, null));
        setValue(level, value);
    };

    // Initialize options
    useEffect(() => {
        const initializeData = async () => {
            let zoneOpts = zones.map((z) => ({ value: z.id, label: z.name }));
            if (
                plant.zone &&
                !zoneOpts.find((opt) => opt.value === plant.zone.id)
            ) {
                zoneOpts = [
                    { value: plant.zone.id, label: plant.zone.name },
                    ...zoneOpts,
                ];
            }
            setZoneOptions(zoneOpts);

            const kingdomOpts = await fetchOptions(
                "/api/taxonomies/kingdom",
                {},
                () => {}
            );
            const KingdomOpts = addCurrentItemToOptions(
                kingdomOpts,
                currentTaxonomy.kingdom,
                plant.species?.genus?.family?.order?.class?.phylum?.kingdom
            );
            setKingdomOptions(KingdomOpts);
        };

        initializeData();
    }, [zones, fetchOptions, plant, currentTaxonomy.kingdom]);

    // Process server-side errors
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof PlantFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Load initial taxonomy data
    useEffect(() => {
        const loadInitialTaxonomyData = async () => {
            try {
                if (currentTaxonomy.kingdom) {
                    const phylumOpts = await fetchOptions(
                        "/api/taxonomies/phylum",
                        { kingdom_id: currentTaxonomy.kingdom },
                        () => {}
                    );
                    const enhancedPhylumOpts = addCurrentItemToOptions(
                        phylumOpts,
                        currentTaxonomy.phylum,
                        plant.species?.genus?.family?.order?.class?.phylum
                    );
                    setPhylumOptions(enhancedPhylumOpts);
                }

                if (currentTaxonomy.phylum) {
                    const classOpts = await fetchOptions(
                        "/api/taxonomies/class",
                        { phylum_id: currentTaxonomy.phylum },
                        () => {}
                    );
                    const enhancedClassOpts = addCurrentItemToOptions(
                        classOpts,
                        currentTaxonomy.class,
                        plant.species?.genus?.family?.order?.class
                    );
                    setClassOptions(enhancedClassOpts);
                }

                if (currentTaxonomy.class) {
                    const orderOpts = await fetchOptions(
                        "/api/taxonomies/order",
                        { class_id: currentTaxonomy.class },
                        () => {}
                    );
                    const enhancedOrderOpts = addCurrentItemToOptions(
                        orderOpts,
                        currentTaxonomy.order,
                        plant.species?.genus?.family?.order
                    );
                    setOrderOptions(enhancedOrderOpts);
                }

                if (currentTaxonomy.order) {
                    const familyOpts = await fetchOptions(
                        "/api/taxonomies/family",
                        { order_id: currentTaxonomy.order },
                        () => {}
                    );
                    const enhancedFamilyOpts = addCurrentItemToOptions(
                        familyOpts,
                        currentTaxonomy.family,
                        plant.species?.genus?.family
                    );
                    setFamilyOptions(enhancedFamilyOpts);
                }

                if (currentTaxonomy.family) {
                    const genusOpts = await fetchOptions(
                        "/api/taxonomies/genus",
                        { family_id: currentTaxonomy.family },
                        () => {}
                    );
                    const enhancedGenusOpts = addCurrentItemToOptions(
                        genusOpts,
                        currentTaxonomy.genus,
                        plant.species?.genus
                    );
                    setGenusOptions(enhancedGenusOpts);
                }

                if (currentTaxonomy.genus) {
                    const speciesOpts = await fetchOptions(
                        "/api/taxonomies/species",
                        { genus_id: currentTaxonomy.genus },
                        () => {}
                    );
                    const enhancedSpeciesOpts = addCurrentItemToOptions(
                        speciesOpts,
                        currentTaxonomy.species,
                        plant.species
                    );
                    setSpeciesOptions(enhancedSpeciesOpts);
                }
            } catch (error) {
                console.error("Error loading initial taxonomy data:", error);
            }
        };

        loadInitialTaxonomyData();
    }, [
        plant.species,
        fetchOptions,
        currentTaxonomy,
        plant.species.genus.family.order.class.phylum.kingdom,
        plant.species.genus.family.order.class.phylum,
        plant.species.genus.family.order.class,
        plant.species.genus.family.order,
        plant.species.genus.family,
        plant.species.genus,
    ]);

    // Taxonomy dependency effects
    useEffect(() => {
        const [kingdom] = watchTaxonomy;
        if (kingdom && typeof kingdom === "number") {
            fetchOptions(
                "/api/taxonomies/phylum",
                { kingdom_id: kingdom },
                setPhylumOptions
            );
        } else {
            setPhylumOptions([]);
        }
    }, [watchTaxonomy[0], fetchOptions]);

    useEffect(() => {
        const [, phylum] = watchTaxonomy;
        if (phylum && typeof phylum === "number") {
            fetchOptions(
                "/api/taxonomies/class",
                { phylum_id: phylum },
                setClassOptions
            );
        } else {
            setClassOptions([]);
        }
    }, [watchTaxonomy[1], fetchOptions]);

    useEffect(() => {
        const [, , plantClass] = watchTaxonomy;
        if (plantClass && typeof plantClass === "number") {
            fetchOptions(
                "/api/taxonomies/order",
                { class_id: plantClass },
                setOrderOptions
            );
        } else {
            setOrderOptions([]);
        }
    }, [watchTaxonomy[2], fetchOptions]);

    useEffect(() => {
        const [, , , order] = watchTaxonomy;
        if (order && typeof order === "number") {
            fetchOptions(
                "/api/taxonomies/family",
                { order_id: order },
                setFamilyOptions
            );
        } else {
            setFamilyOptions([]);
        }
    }, [watchTaxonomy[3], fetchOptions]);

    useEffect(() => {
        const [, , , , family] = watchTaxonomy;
        if (family && typeof family === "number") {
            fetchOptions(
                "/api/taxonomies/genus",
                { family_id: family },
                setGenusOptions
            );
        } else {
            setGenusOptions([]);
        }
    }, [watchTaxonomy[4], fetchOptions]);

    useEffect(() => {
        const [, , , , , genus] = watchTaxonomy;
        if (genus && typeof genus === "number") {
            fetchOptions(
                "/api/taxonomies/species",
                { genus_id: genus },
                setSpeciesOptions
            );
        } else {
            setSpeciesOptions([]);
        }
    }, [watchTaxonomy[5], fetchOptions]);

    const onSubmit: SubmitHandler<PlantFormValues> = (data) => {
        const formData = new FormData();
        formData.append("_method", "PUT");

        Object.entries(data).forEach(([key, value]) => {
            if (value === null || value === undefined) return;

            if (key === "tags") {
                if (Array.isArray(value) && value.length > 0) {
                    const existingTags: number[] = [];
                    const newTags: string[] = [];

                    value.forEach((tagValue) => {
                        if (typeof tagValue === "number") {
                            existingTags.push(tagValue);
                        } else if (typeof tagValue === "string") {
                            newTags.push(tagValue);
                        }
                    });

                    existingTags.forEach((tagId, index) => {
                        formData.append(
                            `existing_tags[${index}]`,
                            String(tagId)
                        );
                    });
                    newTags.forEach((tagName, index) => {
                        formData.append(`new_tags[${index}]`, tagName);
                    });
                }
            } else if (value instanceof File) {
                formData.append(key, value);
            } else if (typeof value === "boolean") {
                formData.append(key, value ? "1" : "0");
            } else {
                formData.append(key, String(value));
            }
        });

        if (removeThumbnail) {
            formData.append("remove_thumbnail", "1");
        }

        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        router.post(route("plants.update", { id: plant.id }), formData, {
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                toast.success("Tanaman berhasil diperbarui!");
                setTimeout(() => router.visit(route("plants.index")), 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);
                toast.error("Gagal memperbarui tanaman. Silakan periksa form.");

                Object.entries(errors).forEach(([key, value]) => {
                    setError(key as keyof PlantFormValues, {
                        type: "server",
                        message: value as string,
                    });
                });

                const firstError = document.querySelector(".text-red-600");
                firstError?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
            },
            forceFormData: true,
        });
    };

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

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    if (isSubmitting) {
        return (
            <AuthenticatedLayout title="Edit Plant">
                <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Memperbarui tanaman..."
                            description="Mohon tunggu, data sedang diproses"
                            size="lg"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Edit Plant">
            <Head title={`Edit ${plant.name}`} />

            <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Plants Management",
                                href: route("plants.index"),
                            },
                            {
                                label: `Edit ${plant.name}`,
                            },
                        ]}
                    />

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
                        {/* Page Header */}
                        <motion.div variants={itemVariants}>
                            <Header
                                title={`Edit ${plant.name}`}
                                description="Update plant information, taxonomy, and associated details."
                                icon={<Leaf className="w-full h-full" />}
                                actions={[
                                    {
                                        label: "Back to Plants",
                                        href: route("plants.index"),
                                        variant: "secondary",
                                        icon: <ArrowLeft className="w-4 h-4" />,
                                    },
                                ]}
                            />
                        </motion.div>

                        {/* Success Message */}
                        {isSuccess && (
                            <motion.div
                                variants={itemVariants}
                                className="mb-8 rounded-xl bg-emerald-50 border border-emerald-100 p-5 animate-fade-in"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-emerald-100 rounded-full p-2">
                                        <CheckCircle className="h-6 w-6 text-emerald-600" />
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <h3 className="text-lg font-medium text-emerald-800">
                                            Berhasil!
                                        </h3>
                                        <div className="mt-1 text-emerald-700">
                                            Tanaman berhasil diperbarui. Anda
                                            akan diarahkan kembali.
                                        </div>
                                    </div>
                                    <button
                                        className="text-emerald-500 hover:text-emerald-700"
                                        onClick={() => setIsSuccess(false)}
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Error Message */}
                        {isError && (
                            <motion.div
                                variants={itemVariants}
                                className="mb-8 rounded-xl bg-red-50 border border-red-100 p-5 animate-fade-in"
                            >
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 bg-red-100 rounded-full p-2">
                                        <AlertCircle className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div className="ml-4 flex-1">
                                        <h3 className="text-lg font-medium text-red-800">
                                            Form submission failed
                                        </h3>
                                        <div className="mt-1 text-red-700">
                                            Please review the form for errors
                                            and try again.
                                        </div>
                                    </div>
                                    <button
                                        className="text-red-500 hover:text-red-700"
                                        onClick={() => setIsError(false)}
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        <Form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-8"
                        >
                            {/* Basic Information Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Informasi Dasar"
                                    description="Nama dan deskripsi umum tanaman"
                                    icon={
                                        <FileText className="w-5 h-5 text-emerald-500" />
                                    }
                                    variant="elevated"
                                    required
                                    badge={watchedName ? "✓" : undefined}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Controller
                                            name="name"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Nama Tanaman"
                                                    placeholder="Contoh: Kunyit"
                                                    required
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="scientific_name"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Nama Ilmiah"
                                                    placeholder="Contoh: Curcuma longa"
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                />
                                            )}
                                        />
                                    </div>

                                    <Controller
                                        name="description"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextAreaInput
                                                {...field}
                                                label="Deskripsi"
                                                placeholder="Jelaskan tentang tanaman ini..."
                                                rows={4}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Location & Habitat Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Lokasi & Habitat"
                                    description="Informasi mengenai zona, distribusi, dan habitat tanaman"
                                    icon={
                                        <MapPin className="w-5 h-5 text-green-500" />
                                    }
                                    variant="outlined"
                                >
                                    <Controller
                                        name="zone_id"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <SelectInput
                                                name="zone_id"
                                                label="Zona Tanaman"
                                                placeholder="Pilih atau buat zona baru..."
                                                options={zoneOptions}
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                allowCreate
                                                size="md"
                                            />
                                        )}
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Controller
                                            name="distribution"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Distribusi"
                                                    placeholder="Sebaran geografis tanaman..."
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="cultivation_info"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Info Budidaya"
                                                    placeholder="Informasi budidaya..."
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                />
                                            )}
                                        />
                                    </div>

                                    <Controller
                                        name="habitat_description"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextAreaInput
                                                {...field}
                                                label="Deskripsi Habitat"
                                                placeholder="Jelaskan habitat alami tanaman..."
                                                rows={3}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Additional Details Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Detail Tambahan"
                                    description="Informasi mengenai kandungan kimia dan tag"
                                    icon={
                                        <Tags className="w-5 h-5 text-purple-500" />
                                    }
                                    variant="filled"
                                >
                                    <Controller
                                        name="chemical_compounds"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextAreaInput
                                                {...field}
                                                label="Senyawa Kimia"
                                                placeholder="Sebutkan senyawa kimia utama..."
                                                rows={3}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                size="md"
                                            />
                                        )}
                                    />

                                    <Controller
                                        name="tags"
                                        control={control}
                                        render={({
                                            field: { value, onChange },
                                            fieldState,
                                        }) => (
                                            <TagInput
                                                name="tags"
                                                label="Tags"
                                                placeholder="Tambah tag..."
                                                options={tagOptions}
                                                value={value || []}
                                                onChange={onChange}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                hint="💡 Select existing tags or create new ones"
                                                allowCreate={true}
                                                maxTags={10}
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Current Image Display & Upload Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Gambar Tanaman"
                                    description="Kelola foto tanaman"
                                    icon={
                                        <UploadCloud className="w-5 h-5 text-orange-500" />
                                    }
                                    variant="elevated"
                                >
                                    <Controller
                                        name="thumbnail"
                                        control={control}
                                        render={({
                                            field: {
                                                value,
                                                onChange,
                                                ...field
                                            },
                                            fieldState,
                                        }) => (
                                            <FileInput
                                                {...field}
                                                onChange={(
                                                    files: FileList | null
                                                ) => {
                                                    if (
                                                        files &&
                                                        files.length > 0
                                                    ) {
                                                        const file = files[0];
                                                        onChange(file);
                                                        setRemoveThumbnail(
                                                            false
                                                        );
                                                    } else {
                                                        onChange(null);
                                                    }
                                                }}
                                                label="Upload Gambar Baru"
                                                error={
                                                    fieldState.error?.message
                                                }
                                                onRemoveFile={() => {
                                                    onChange(null);
                                                    setRemoveThumbnail(true);
                                                }}
                                                initialPreview={
                                                    plant.thumbnail
                                                        ? `/storage/images/plants/${plant.thumbnail}`
                                                        : undefined
                                                }
                                                accept="image/*"
                                                dragDrop
                                                preview
                                                previewSize="lg"
                                                maxSize={2 * 1024 * 1024}
                                                hint="Unggah gambar baru untuk mengganti yang lama. Ukuran disarankan: 1200 x 800 piksel, maksimal 2MB."
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Taxonomy Classification Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Klasifikasi Taksonomi"
                                    description="Ketikkan atau pilih klasifikasi taksonomi tanaman secara hierarkis"
                                    icon={
                                        <Dna className="w-5 h-5 text-indigo-500" />
                                    }
                                    variant="outlined"
                                    collapsible
                                    defaultOpen={true}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Controller
                                            name="kingdom"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="kingdom"
                                                    label="Kingdom"
                                                    placeholder="Ketik atau pilih kingdom..."
                                                    options={kingdomOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "kingdom",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    hint="Contoh: Plantae"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="phylum"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="phylum"
                                                    label="Phylum"
                                                    placeholder="Ketik atau pilih phylum..."
                                                    options={phylumOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "phylum",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    disabled={!watchTaxonomy[0]}
                                                    size="md"
                                                    hint="Contoh: Tracheophyta"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="class"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="class"
                                                    label="Class"
                                                    placeholder="Ketik atau pilih class..."
                                                    options={classOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "class",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    disabled={!watchTaxonomy[1]}
                                                    size="md"
                                                    hint="Contoh: Liliopsida"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="order"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="order"
                                                    label="Order"
                                                    placeholder="Ketik atau pilih order..."
                                                    options={orderOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "order",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    disabled={!watchTaxonomy[2]}
                                                    size="md"
                                                    hint="Contoh: Zingiberales"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="family"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="family"
                                                    label="Family"
                                                    placeholder="Ketik atau pilih family..."
                                                    options={familyOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "family",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    disabled={!watchTaxonomy[3]}
                                                    size="md"
                                                    hint="Contoh: Zingiberaceae"
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="genus"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <CreatableInput
                                                    name="genus"
                                                    label="Genus"
                                                    placeholder="Ketik atau pilih genus..."
                                                    options={genusOptions}
                                                    value={field.value}
                                                    onChange={(v) =>
                                                        handleTaxonomyChange(
                                                            "genus",
                                                            v
                                                        )
                                                    }
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    disabled={!watchTaxonomy[4]}
                                                    size="md"
                                                    hint="Contoh: Curcuma"
                                                />
                                            )}
                                        />
                                    </div>

                                    <Controller
                                        name="species"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <CreatableInput
                                                name="species"
                                                label="Species"
                                                placeholder="Ketik atau pilih species..."
                                                options={speciesOptions}
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                disabled={!watchTaxonomy[5]}
                                                required
                                                size="md"
                                                hint="Contoh: longa"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Submit Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    variant="elevated"
                                    className="sticky bottom-4 z-10"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4 justify-end">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                router.visit(
                                                    route("plants.index")
                                                )
                                            }
                                            className="order-2 sm:order-1"
                                            leftIcon={
                                                <ArrowLeft className="w-4 h-4" />
                                            }
                                        >
                                            Batal
                                        </Button>

                                        <Button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="order-1 sm:order-2"
                                            leftIcon={
                                                isSubmitting ? (
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <Save className="w-4 h-4" />
                                                )
                                            }
                                        >
                                            {isSubmitting
                                                ? "Memperbarui..."
                                                : "Perbarui Tanaman"}
                                        </Button>
                                    </div>
                                </FormSection>
                            </motion.div>
                        </Form>
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
