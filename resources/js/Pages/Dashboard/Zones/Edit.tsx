"use client";

import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import {
    Save,
    ArrowLeft,
    AlertCircle,
    CheckCircle,
    FileText,
    X,
    Edit3,
} from "lucide-react";
import { router } from "@inertiajs/react";
import { Form } from "@/Components/Form";
import { Header } from "@/Components/Header";
import { Breadcrumb } from "@/Components/Breadcrumb";
import { Zone } from "@/types";
import { TextAreaInput, TextInput } from "@/Components/Input";
import { Button } from "@/Components/Button";

const zoneSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
});

type ZoneFormValues = z.infer<typeof zoneSchema>;

interface ZoneEditProps {
    zone: Zone;
    errors?: Record<string, string>;
}

export default function ZoneEdit({ zone, errors = {} }: ZoneEditProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isError, setIsError] = useState(false);
    const { control, handleSubmit, setError } = useForm<ZoneFormValues>({
        defaultValues: {
            name: zone.name || "",
            description: zone.description || "",
        },
    });

    // Process server-side errors
    React.useEffect(() => {
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([key, value]) => {
                setError(key as keyof ZoneFormValues, {
                    type: "server",
                    message: value,
                });
            });
        }
    }, [errors, setError]);

    // Handle form submission
    const onSubmit: SubmitHandler<ZoneFormValues> = (data) => {
        setIsSubmitting(true);
        setIsSuccess(false);
        setIsError(false);

        // Submit with Inertia using PUT method for update
        router.put(route("zones.update", zone.id), data, {
            onSuccess: () => {
                setIsSubmitting(false);
                setIsSuccess(true);
                setTimeout(() => {
                    router.visit(route("zones.index"), {
                        only: ["zones"],
                    });
                }, 2000);
            },
            onError: (errors) => {
                setIsSubmitting(false);
                setIsError(true);
                console.error("Form submission errors:", errors);
                Object.entries(errors).forEach(([key, value]) => {
                    setError(key as keyof ZoneFormValues, {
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

    return (
        <AuthenticatedLayout title={`Edit Zone: ${zone.name}`}>
            <Head title={`Edit Zone: ${zone.name}`} />
            <div className="py-8 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30 min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Breadcrumb
                        items={[
                            {
                                label: "Zones Management",
                                href: route("zones.index"),
                            },
                            {
                                label: `Edit ${zone.name}`,
                            },
                        ]}
                    />

                    <Header
                        title={`Edit Zone: ${zone.name}`}
                        description="Update zone information and modify its details as needed."
                        icon={<Edit3 className="h-10 w-10 text-white" />}
                        actions={[
                            {
                                label: "Back to Zones",
                                href: route("zones.index"),
                                icon: <ArrowLeft className="w-4 h-4 mr-1" />,
                            },
                        ]}
                    />

                    {/* Notification area */}
                    {isSuccess && (
                        <div className="mb-8 rounded-xl bg-emerald-50 border border-emerald-100 p-5 animate-fade-in">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-emerald-100 rounded-full p-2">
                                    <CheckCircle className="h-6 w-6 text-emerald-600" />
                                </div>
                                <div className="ml-4 flex-1">
                                    <h3 className="text-lg font-medium text-emerald-800">
                                        Success!
                                    </h3>
                                    <div className="mt-1 text-emerald-700">
                                        Zone has been updated successfully.
                                        You'll be redirected shortly.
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

                    {isError && (
                        <div className="mb-8 rounded-xl bg-red-50 border border-red-100 p-5 animate-fade-in">
                            <div className="flex items-center">
                                <div className="flex-shrink-0 bg-red-100 rounded-full p-2">
                                    <AlertCircle className="h-6 w-6 text-red-600" />
                                </div>
                                <div className="ml-4 flex-1">
                                    <h3 className="text-lg font-medium text-red-800">
                                        Update failed
                                    </h3>
                                    <div className="mt-1 text-red-700">
                                        Please review the form for errors and
                                        try again.
                                    </div>
                                </div>
                                <button
                                    className="text-red-500 hover:text-red-700"
                                    onClick={() => setIsError(false)}
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Main content area */}
                    <div className="flex justify-center">
                        <div className="w-full max-w-7xl">
                            <Form
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-8"
                            >
                                {/* Form card with blue-themed styling */}
                                <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                                    {/* Title section with accent background */}
                                    <div className="border-b border-blue-100 bg-blue-50/50 p-6">
                                        <Controller
                                            name="name"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextInput
                                                    {...field}
                                                    label="Zone Name"
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    required
                                                    placeholder="Enter a descriptive name for your zone..."
                                                    className="mb-0"
                                                />
                                            )}
                                        />
                                    </div>

                                    {/* Content section */}
                                    <div className="p-6">
                                        <div className="flex items-center text-blue-700 mb-4">
                                            <FileText className="h-5 w-5 mr-2" />
                                            <h3 className="font-medium">
                                                Zone Details
                                            </h3>
                                        </div>

                                        <Controller
                                            name="description"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <TextAreaInput
                                                    {...field}
                                                    label="Description"
                                                    error={
                                                        fieldState.error
                                                            ?.message
                                                    }
                                                    rows={6}
                                                    placeholder="Provide a detailed description of this zone, including its purpose and characteristics..."
                                                    hint="This description will help users understand the zone's purpose and coverage area."
                                                    className="mb-0"
                                                />
                                            )}
                                        />
                                    </div>
                                </div>

                                {/* Submit Card */}
                                <div className="flex gap-4 bg-white rounded-2xl shadow-sm border border-blue-100 p-6">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        onClick={() => window.history.back()}
                                        className="w-full text-center text-sm text-gray-500 hover:text-gray-700"
                                        leftIcon={
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                        }
                                    >
                                        Cancel and go back
                                    </Button>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        onClick={handleSubmit(onSubmit)}
                                        loading={isSubmitting}
                                        className="flex-1"
                                        leftIcon={
                                            <Save className="w-4 h-4 mr-2" />
                                        }
                                    >
                                        Update Zone
                                    </Button>
                                </div>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
