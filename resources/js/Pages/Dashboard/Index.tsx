import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { BarChart3 } from "lucide-react";
import Header from "@/Components/Header/Header";

export default function Dashboard() {
    return (
        <AuthenticatedLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Simple Page Header */}
                    <Header
                        title="Dashboard Overview"
                        description="Welcome back! Here's what's happening with your herbal garden today."
                        icon={<BarChart3 className="w-full h-full" />}
                        variant="emerald"
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
