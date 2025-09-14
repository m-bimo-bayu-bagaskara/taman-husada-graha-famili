"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    CalendarPlus,
    Save,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    FileText,
    ImageIcon,
    Calendar,
    X,
    Tag,
    Clock,
    Settings,
    FolderOpen,
    Trash2,
} from "lucide-react";
import { router } from "@inertiajs/react";
import { Form, FormSection } from "@/Components/Form";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Category, Tag as TagType, Event } from "@/types";
import {
    FileInput,
    TagInput,
    TextAreaInput,
    TextInput,
    RadioGroupInput,
} from "@/Components/Input";
import CreatableInput from "@/Components/Input/Createable";
import { Button } from "@/Components/Button";
import { toast } from "sonner";
import { motion } from "framer-motion";

// Updated schema for consistency with Create
const eventSchema = z.object({
    title: z.string().min(1, "Title is required").max(255, "Title is too long"),
    excerpt: z.string().optional(),
    content: z.string().optional(),
    status: z.enum(["draft", "published"]),
    date: z.string().min(1, "Date is required"),
    time: z.string().optional(),
    thumbnail: z
        .any()
        .optional()
        .refine((file) => {
            if (!file) return true;
            return file.size <= 2 * 1024 * 1024;
        }, "File size must be less than 2MB")
        .refine((file) => {
            if (!file) return true;
            return [
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp",
            ].includes(file.type);
        }, "File must be JPG, PNG, or WebP format"),
    category_id: z.union([z.number(), z.string()]).optional().nullable(),
    tags: z.array(z.union([z.number(), z.string()])).optional(),
    remove_thumbnail: z.boolean(),
    _method: z.literal("PUT"),
});

type EventFormValues = z.infer<typeof eventSchema>;

interface EventEditProps {
    event: Event;
    categories: Category[];
    tags: TagType[];
    errors?: Record<string, string>;
}

interface Option {
    value: number | string;
    label: string;
}

export default function EventEdit({
    event,
    categories,
    tags,
    errors = {},
}: EventEditProps) {
    const statusOptions = [
        {
            value: "draft",
            label: "Draft",
            description: "Save as draft for later",
        },
        {
            value: "published",
            label: "Published",
            description: "Publish the event immediately",
        },
    ];

    // Transform categories for CreatableInput
    const categoryOptions: Option[] = categories.map((category) => ({
        value: category.id,
        label: category.name,
    }));

    // Transform tags for TagInput
    const tagOptions: Option[] = tags.map((tag) => ({
        value: tag.id,
        label: tag.name,
    }));

    // Get current event tags
    const currentEventTags = event.tags?.map((tag) => tag.id) || [];

    // Form submission states
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
        event.thumbnail || null
    );
    const [removeThumbnail, setRemoveThumbnail] = useState(false);

    const { control, handleSubmit, setError, reset, watch, setValue } =
        useForm<EventFormValues>({
            resolver: zodResolver(eventSchema),
            defaultValues: {
                title: event.title || "",
                excerpt: event.excerpt || "",
                content: event.content || "",
                status: event.status || "draft",
                date: event.date || "",
                time: event.time || "",
                thumbnail: null,
                category_id: event.category?.id || null,
                tags: currentEventTags,
                remove_thumbnail: false,
                _method: "PUT",
            },
        });

    // Watch values for dynamic UI updates
    const watchedStatus = watch("status");
    const watchedTitle = watch("title");
    const watchedCategory = watch("category_id");

    // Process server-side errors
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof EventFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle form submission
    const onSubmit: SubmitHandler<EventFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        // Create FormData for file uploads
        const formData = new FormData();

        // Add all form fields to FormData
        Object.entries(data).forEach(([key, value]) => {
            if (value === null || value === undefined) return;

            if (key === "tags") {
                // Handle tags - existing IDs and new tag names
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

                    // Send existing tag IDs
                    existingTags.forEach((tagId, index) => {
                        formData.append(
                            `existing_tags[${index}]`,
                            String(tagId)
                        );
                    });

                    // Send new tag names
                    newTags.forEach((tagName, index) => {
                        formData.append(`new_tags[${index}]`, tagName);
                    });
                }
            } else if (key === "category_id") {
                // Handle category - single value, could be existing ID or new name
                if (value) {
                    if (typeof value === "number") {
                        formData.append("category_id", String(value));
                        formData.append("new_category", "");
                    } else if (typeof value === "string") {
                        const existingCategory = categories.find(
                            (cat) =>
                                cat.name.toLowerCase() === value.toLowerCase()
                        );
                        if (existingCategory) {
                            formData.append(
                                "category_id",
                                String(existingCategory.id)
                            );
                            formData.append("new_category", "");
                        } else {
                            formData.append("new_category", value);
                            formData.append("category_id", "");
                        }
                    }
                }
            } else if (value instanceof File) {
                formData.append(key, value);
            } else if (typeof value === "boolean") {
                formData.append(key, value ? "1" : "0");
            } else {
                formData.append(key, String(value));
            }
        });

        // Handle thumbnail removal
        if (removeThumbnail) {
            formData.append("remove_thumbnail", "1");
        }

        // Always add _method for Laravel method spoofing
        formData.append("_method", "PUT");

        // Submit with Inertia
        router.post(route("events.update", event.id), formData, {
            forceFormData: true,
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                toast.success("Event updated successfully!");
                setTimeout(() => {
                    router.visit(route("events.index"));
                }, 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);
                toast.error("Failed to update event. Please check the form.");

                Object.entries(errors).forEach(([key, value]) => {
                    setError(key as keyof EventFormValues, {
                        type: "server",
                        message: value as string,
                    });
                });

                // Scroll to first error
                const firstError = document.querySelector(".text-red-600");
                firstError?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
            },
        });
    };

    // Handle thumbnail removal
    const handleRemoveThumbnail = () => {
        setRemoveThumbnail(true);
        setThumbnailPreview(null);
        setValue("thumbnail", null);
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

    return (
        <AuthenticatedLayout title="Edit Event">
            <Head title="Edit Event" />

            <div className="py-8 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/30 min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Events Management",
                                href: route("events.index"),
                            },
                            {
                                label: `Edit ${event.title}`,
                            },
                        ]}
                    />

                    <Header
                        title="Edit Event"
                        description="Update your event details and keep your community informed."
                        icon={<CalendarPlus className="w-full h-full" />}
                        actions={[
                            {
                                label: "Back to Events",
                                href: route("events.index"),
                                variant: "secondary",
                                icon: <ArrowLeft className="w-4 h-4" />,
                            },
                        ]}
                    />

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="space-y-6"
                    >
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
                                            Success!
                                        </h3>
                                        <div className="mt-1 text-emerald-700">
                                            Your event has been updated
                                            successfully. You'll be redirected
                                            shortly.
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
                                    title="Basic Information"
                                    description="Essential details about your event"
                                    icon={
                                        <FileText className="w-5 h-5 text-emerald-500" />
                                    }
                                    variant="elevated"
                                    required
                                    badge={watchedTitle ? "✓" : undefined}
                                >
                                    <div className="space-y-6">
                                        <Controller
                                            name="title"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Event Title"
                                                    placeholder="Enter an engaging title for your event..."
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
                                            name="excerpt"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextAreaInput
                                                    {...field}
                                                    label="Short Description"
                                                    placeholder="Write a brief, compelling summary of your event (max 200 characters)"
                                                    maxLength={200}
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    hint="This summary will appear in event listings and social sharing."
                                                    size="md"
                                                    rows={3}
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="content"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextAreaInput
                                                    {...field}
                                                    label="Full Description"
                                                    placeholder="Provide complete details about your event, including what attendees can expect..."
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    rows={8}
                                                />
                                            )}
                                        />
                                    </div>
                                </FormSection>
                            </motion.div>

                            {/* Category Section - Single selection with CreatableInput */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Category"
                                    description="Choose or create a category for your event"
                                    icon={
                                        <FolderOpen className="w-5 h-5 text-indigo-500" />
                                    }
                                    variant="outlined"
                                    badge={watchedCategory ? "✓" : undefined}
                                >
                                    <Controller
                                        name="category_id"
                                        control={control}
                                        render={({
                                            field: { value, onChange },
                                            fieldState,
                                        }) => (
                                            <CreatableInput
                                                name="category_id"
                                                label="Event Category"
                                                placeholder="Select existing category or type to create new one..."
                                                value={value}
                                                onChange={onChange}
                                                options={categoryOptions}
                                                error={
                                                    fieldState.error?.message
                                                }
                                                hint="💡 Choose from existing categories or create a new one by typing"
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Tags Section - Multiple selection with TagInput */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Tags"
                                    description="Add relevant tags to help people discover your event"
                                    icon={
                                        <Tag className="w-5 h-5 text-blue-500" />
                                    }
                                    variant="filled"
                                >
                                    <Controller
                                        name="tags"
                                        control={control}
                                        render={({
                                            field: { value, onChange },
                                            fieldState,
                                        }) => (
                                            <TagInput
                                                name="tags"
                                                label="Event Tags"
                                                value={value || []}
                                                onChange={onChange}
                                                options={tagOptions}
                                                placeholder="Type tag names and press Enter..."
                                                error={
                                                    fieldState.error?.message
                                                }
                                                hint="💡 Select existing tags or create new ones by typing and pressing Enter"
                                                allowCreate={true}
                                                maxTags={10}
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Date & Time Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Date & Time"
                                    description="When will your event take place?"
                                    icon={
                                        <Calendar className="w-5 h-5 text-purple-500" />
                                    }
                                    variant="elevated"
                                    required
                                >
                                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                        <Controller
                                            name="date"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    type="date"
                                                    label="Event Date"
                                                    required
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    prefix={
                                                        <Calendar className="w-4 h-4 text-gray-400" />
                                                    }
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="time"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    type="time"
                                                    label="Start Time"
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    size="md"
                                                    prefix={
                                                        <Clock className="w-4 h-4 text-gray-400" />
                                                    }
                                                    hint="Optional - leave empty if time is not specified"
                                                />
                                            )}
                                        />
                                    </div>
                                </FormSection>
                            </motion.div>

                            {/* Media Upload Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Event Image"
                                    description="Add an eye-catching cover image for your event"
                                    icon={
                                        <ImageIcon className="w-5 h-5 text-orange-500" />
                                    }
                                    variant="outlined"
                                >
                                    {/* Current thumbnail preview & remove */}
                                    {thumbnailPreview && !removeThumbnail && (
                                        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex items-start gap-4">
                                                <img
                                                    src={
                                                        thumbnailPreview.startsWith(
                                                            "blob:"
                                                        )
                                                            ? thumbnailPreview
                                                            : `/storage/images/events/${thumbnailPreview}`
                                                    }
                                                    alt="Current Event Thumbnail"
                                                    className="rounded-lg shadow border border-emerald-100 w-32 h-20 object-cover flex-shrink-0"
                                                />
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-medium text-gray-900 mb-1">
                                                        Current Image
                                                    </h4>
                                                    <p className="text-sm text-gray-500 mb-3">
                                                        This is the current
                                                        event image. You can
                                                        replace it by uploading
                                                        a new image or remove it
                                                        entirely.
                                                    </p>
                                                    <button
                                                        type="button"
                                                        onClick={
                                                            handleRemoveThumbnail
                                                        }
                                                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium border border-red-200 transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-1" />
                                                        Remove Current Image
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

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
                                                        setThumbnailPreview(
                                                            URL.createObjectURL(
                                                                file
                                                            )
                                                        );
                                                        setRemoveThumbnail(
                                                            false
                                                        );
                                                    } else {
                                                        onChange(null);
                                                    }
                                                }}
                                                label="Upload New Image"
                                                error={
                                                    fieldState.error?.message
                                                }
                                                accept="image/*"
                                                dragDrop
                                                preview
                                                previewSize="lg"
                                                maxSize={2 * 1024 * 1024}
                                                hint="Upload a new image to replace the current one. Recommended size: 1200 x 630 pixels, max 2MB."
                                                size="md"
                                            />
                                        )}
                                    />
                                </FormSection>
                            </motion.div>

                            {/* Publication Settings Section */}
                            <motion.div variants={itemVariants}>
                                <FormSection
                                    title="Publication Settings"
                                    description="Choose how to publish your event"
                                    icon={
                                        <Settings className="w-5 h-5 text-gray-500" />
                                    }
                                    variant="filled"
                                    required
                                >
                                    <Controller
                                        name="status"
                                        control={control}
                                        render={({
                                            field: {
                                                value,
                                                onChange,
                                                ...field
                                            },
                                            fieldState,
                                        }) => (
                                            <RadioGroupInput
                                                {...field}
                                                value={value}
                                                onChange={onChange}
                                                label="Publication Status"
                                                error={
                                                    fieldState.error?.message
                                                }
                                                options={statusOptions}
                                                direction="horizontal"
                                                size="md"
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
                                                    route("events.index")
                                                )
                                            }
                                            className="order-2 sm:order-1"
                                            leftIcon={
                                                <ArrowLeft className="w-4 h-4" />
                                            }
                                        >
                                            Cancel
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
                                                ? "Updating Event..."
                                                : watchedStatus === "draft"
                                                ? "Save Draft"
                                                : "Update Event"}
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
