import { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import {
    Leaf,
    ChevronLeft,
    UploadCloud,
    Save,
    CheckCircle,
    X,
    Dna,
    MapPin,
    FileText,
    Tags,
} from "lucide-react";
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
import { LoadingState, ErrorState } from "@/Components/State";
import { Form, FormSection } from "@/Components/Form";
import { toast } from "sonner";
import React from "react";
import { Tag, Zone } from "@/types";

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
    tags: z.array(z.union([z.number(), z.string()])).optional(),
});

type PlantFormValues = z.infer<typeof plantSchema>;
type SelectOption = { value: number | string; label: string };

interface CreatePlantProps {
    tags: Tag[];
    zones: Zone[];
    errors?: Record<string, string>;
}

interface TagOption {
    value: number | string;
    label: string;
    isNew?: boolean;
}

export default function CreatePlant({
    zones,
    tags,
    errors = {},
}: CreatePlantProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [zoneOptions, setZoneOptions] = useState<SelectOption[]>([]);
    const [kingdomOptions, setKingdomOptions] = useState<SelectOption[]>([]);
    const [phylumOptions, setPhylumOptions] = useState<SelectOption[]>([]);
    const [classOptions, setClassOptions] = useState<SelectOption[]>([]);
    const [orderOptions, setOrderOptions] = useState<SelectOption[]>([]);
    const [familyOptions, setFamilyOptions] = useState<SelectOption[]>([]);
    const [genusOptions, setGenusOptions] = useState<SelectOption[]>([]);
    const [speciesOptions, setSpeciesOptions] = useState<SelectOption[]>([]);
    const { control, handleSubmit, setValue, reset, watch, setError } =
        useForm<PlantFormValues>({
            resolver: zodResolver(plantSchema),
            defaultValues: {
                name: "",
                scientific_name: "",
                description: "",
                chemical_compounds: "",
                distribution: "",
                habitat_description: "",
                cultivation_info: "",
                zone_id: null,
                kingdom: null,
                phylum: null,
                class: null,
                order: null,
                family: null,
                genus: null,
                species: null,
                thumbnail: null,
                tags: [],
            },
        });

    const tagOptions: TagOption[] = tags.map((tag) => ({
        value: tag.id,
        label: tag.name,
    }));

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

    const watchTaxonomy = watch([
        "kingdom",
        "phylum",
        "class",
        "order",
        "family",
        "genus",
    ]);

    const fetchOptions = useCallback(
        async (
            url: string,
            params: Record<string, any>,
            setter: React.Dispatch<React.SetStateAction<SelectOption[]>>
        ) => {
            try {
                const response = await axios.get(url, { params });
                setter(
                    response.data.data.map((item: any) => ({
                        value: item.id,
                        label: item.name,
                    }))
                );
            } catch (error) {
                console.error("Error fetching options:", error);
                setter([]);
            }
        },
        []
    );

    useEffect(() => {
        setZoneOptions(zones.map((z) => ({ value: z.id, label: z.name })));
        fetchOptions("/api/taxonomies/kingdom", {}, setKingdomOptions);
    }, [zones, fetchOptions]);

    useEffect(() => {
        const [kingdom] = watchTaxonomy;
        if (kingdom && typeof kingdom === "number")
            fetchOptions(
                "/api/taxonomies/phylum",
                { kingdom_id: kingdom },
                setPhylumOptions
            );
        else setPhylumOptions([]);
    }, [watchTaxonomy[0], fetchOptions]);

    useEffect(() => {
        const [, phylum] = watchTaxonomy;
        if (phylum && typeof phylum === "number")
            fetchOptions(
                "/api/taxonomies/class",
                { phylum_id: phylum },
                setClassOptions
            );
        else setClassOptions([]);
    }, [watchTaxonomy[1], fetchOptions]);

    useEffect(() => {
        const [, , plantClass] = watchTaxonomy;
        if (plantClass && typeof plantClass === "number")
            fetchOptions(
                "/api/taxonomies/order",
                { class_id: plantClass },
                setOrderOptions
            );
        else setOrderOptions([]);
    }, [watchTaxonomy[2], fetchOptions]);

    useEffect(() => {
        const [, , , order] = watchTaxonomy;
        if (order && typeof order === "number")
            fetchOptions(
                "/api/taxonomies/family",
                { order_id: order },
                setFamilyOptions
            );
        else setFamilyOptions([]);
    }, [watchTaxonomy[3], fetchOptions]);

    useEffect(() => {
        const [, , , , family] = watchTaxonomy;
        if (family && typeof family === "number")
            fetchOptions(
                "/api/taxonomies/genus",
                { family_id: family },
                setGenusOptions
            );
        else setGenusOptions([]);
    }, [watchTaxonomy[4], fetchOptions]);

    useEffect(() => {
        const [, , , , , genus] = watchTaxonomy;
        if (genus && typeof genus === "number")
            fetchOptions(
                "/api/taxonomies/species",
                { genus_id: genus },
                setSpeciesOptions
            );
        else setSpeciesOptions([]);
    }, [watchTaxonomy[5], fetchOptions]);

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

    const onSubmit: SubmitHandler<PlantFormValues> = (data) => {
        const formData = new FormData();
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
        router.post(route("plants.store"), formData, {
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                reset();
                toast.success("Tanaman berhasil dibuat!");
                setTimeout(() => router.visit(route("plants.index")), 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);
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

    if (isSubmitting) {
        return (
            <AuthenticatedLayout title="Tambah Tanaman Baru">
                <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <LoadingState
                            title="Menyimpan tanaman..."
                            description="Mohon tunggu, data sedang diproses"
                            size="lg"
                        />
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout title="Tambah Tanaman Baru">
            <Head title="Tambah Tanaman Baru" />
            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Plants Management",
                                href: route("plants.index"),
                            },
                            {
                                label: "Create Plant",
                            },
                        ]}
                    />

                    <Header
                        title="Tambah Tanaman Baru"
                        description="Isi detail di bawah ini untuk menambahkan tanaman baru ke dalam database."
                        icon={<Leaf className="w-full h-full" />}
                        actions={[
                            {
                                label: "Batal",
                                href: route("plants.index"),
                                variant: "secondary",
                                icon: <ChevronLeft className="w-4 h-4" />,
                            },
                        ]}
                    />

                    {/* Success Message */}
                    {isSuccess && (
                        <div className="mb-8 rounded-xl bg-emerald-50 border border-emerald-100 p-5 animate-fade-in">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-emerald-100 rounded-full p-2">
                                    <CheckCircle className="h-6 w-6 text-emerald-600" />
                                </div>
                                <div className="ml-4 flex-1">
                                    <h3 className="text-lg font-medium text-emerald-800">
                                        Berhasil!
                                    </h3>
                                    <div className="mt-1 text-emerald-700">
                                        Tanaman berhasil ditambahkan. Anda akan
                                        diarahkan kembali.
                                    </div>
                                </div>
                                <button
                                    className="text-emerald-500 hover:text-emerald-700"
                                    onClick={() => setIsSuccess(false)}
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {isError && (
                        <ErrorState
                            title="Gagal menyimpan form"
                            description="Terjadi kesalahan saat menyimpan data. Silakan periksa form dan coba lagi."
                            retryAction={() => setIsError(false)}
                            retryText="Tutup"
                            size="sm"
                            className="mb-8"
                        />
                    )}

                    <div className="flex justify-center">
                        <div className="w-full max-w-7xl">
                            <Form
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-8"
                            >
                                {/* Basic Information Section */}
                                <FormSection
                                    title="Informasi Dasar"
                                    description="Nama dan deskripsi umum tanaman"
                                    icon={
                                        <FileText className="w-5 h-5 text-blue-500" />
                                    }
                                    variant="outlined"
                                    required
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

                                {/* Location & Habitat Section */}
                                <FormSection
                                    title="Lokasi & Habitat"
                                    description="Informasi mengenai zona, distribusi, dan habitat tanaman"
                                    icon={
                                        <MapPin className="w-5 h-5 text-green-500" />
                                    }
                                    variant="filled"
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

                                {/* Additional Details Section */}
                                <FormSection
                                    title="Detail Tambahan"
                                    description="Informasi mengenai kandungan kimia dan tag"
                                    icon={
                                        <Tags className="w-5 h-5 text-purple-500" />
                                    }
                                    variant="default"
                                    collapsible
                                    defaultOpen={true}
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

                                {/* Image Upload Section */}
                                <FormSection
                                    title="Gambar Utama"
                                    description="Upload foto tanaman"
                                    icon={
                                        <UploadCloud className="w-5 h-5 text-emerald-500" />
                                    }
                                    variant="elevated"
                                >
                                    <Controller
                                        name="thumbnail"
                                        control={control}
                                        render={({
                                            field: { value, onChange },
                                            fieldState,
                                        }) => (
                                            <FileInput
                                                label="Unggah Gambar"
                                                accept="image/*"
                                                name="thumbnail"
                                                dragDrop
                                                preview
                                                previewSize="lg"
                                                error={
                                                    fieldState.error?.message
                                                }
                                                hint="Ukuran gambar disarankan 1200x630 piksel, maksimal 2MB."
                                                size="md"
                                                onChange={(
                                                    files: FileList | null
                                                ) => {
                                                    if (
                                                        files &&
                                                        files.length > 0
                                                    ) {
                                                        const file = files[0];
                                                        onChange(file);
                                                    } else {
                                                        onChange(null);
                                                    }
                                                }}
                                            />
                                        )}
                                    />
                                </FormSection>

                                <FormSection
                                    title="Klasifikasi Taksonomi"
                                    description="Ketikkan atau pilih klasifikasi taksonomi tanaman secara hierarkis"
                                    icon={
                                        <Dna className="w-5 h-5 text-indigo-500" />
                                    }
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

                                {/* Submit Section */}
                                <FormSection
                                    variant="elevated"
                                    className="sticky bottom-4 z-10"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4 justify-end">
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            onClick={() =>
                                                window.history.back()
                                            }
                                            leftIcon={
                                                <ChevronLeft className="w-4 h-4 mr-2" />
                                            }
                                            size="md"
                                        >
                                            Batal
                                        </Button>

                                        <Button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="order-1 sm:order-2"
                                            leftIcon={
                                                isSubmitting ? (
                                                    <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                ) : (
                                                    <Save className="w-4 h-4 mr-2" />
                                                )
                                            }
                                        >
                                            {isSubmitting
                                                ? "Menyimpan..."
                                                : "Simpan Tanaman"}
                                        </Button>
                                    </div>
                                </FormSection>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
