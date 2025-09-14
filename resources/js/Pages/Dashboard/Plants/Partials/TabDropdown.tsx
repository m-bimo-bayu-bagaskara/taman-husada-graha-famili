import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";

interface TabDropdownProps {
    tabs: {
        id: string;
        name: string;
        shortName: string;
        icon: React.ReactNode;
        color: string;
    }[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
}

const TabDropdown = ({ tabs, activeTab, onTabChange }: TabDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const activeTabData = tabs.find((tab) => tab.id === activeTab);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-sm border border-emerald-200/50 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
                <div className="flex items-center gap-3">
                    {activeTabData ? (
                        <>
                            <span className={`text-${activeTabData.color}-600`}>
                                {activeTabData.icon}
                            </span>
                            <span className="font-medium text-gray-800">
                                {activeTabData.name}
                            </span>
                        </>
                    ) : (
                        <span className="font-medium text-gray-800">
                            Tab not found
                        </span>
                    )}
                </div>
                <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                    }`}
                />
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-emerald-200/50 rounded-xl shadow-xl z-20 overflow-hidden">
                        {tabs.map((tab, index) => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    onTabChange(tab.id);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 ${
                                    activeTab === tab.id
                                        ? "bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500"
                                        : "text-gray-700 hover:bg-emerald-25"
                                }`}
                                style={{
                                    animationDelay: `${index * 50}ms`,
                                    animation: isOpen
                                        ? "fadeInUp 0.3s ease-out"
                                        : "",
                                }}
                            >
                                <span className={`text-${tab.color}-600`}>
                                    {tab.icon}
                                </span>
                                <span className="flex-1">{tab.name}</span>
                                {activeTab === tab.id && (
                                    <Check className="w-4 h-4 text-emerald-600" />
                                )}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default TabDropdown;
