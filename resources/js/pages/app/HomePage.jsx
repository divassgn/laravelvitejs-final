import React from "react";
import AppLayout from "@/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { usePage, Link } from "@inertiajs/react";

export default function HomePage() {
    const { auth } = usePage().props;

    return (
        <AppLayout>
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
                
                body {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }
            `}</style>
            
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="container mx-auto px-4 py-12 md:py-20">
                    <div className="max-w-4xl mx-auto">
                        {/* Hero Section */}
                        <div className="mb-12 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 p-12 md:p-16 text-center shadow-sm">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                                Hai, {auth.name}
                            </h1>
                            
                            <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
                                Kelola rencana dan aktivitasmu dengan cepat
                            </p>
                            
                            <Link href="/todos">
                                <Button className="mt-8 h-11 px-8 rounded-lg bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 font-semibold text-base transition-colors">
                                    Buka Todos
                                </Button>
                            </Link>
                        </div>

                        {/* Feature Cards */}
                        <div className="grid md:grid-cols-3 gap-6">
                           

                           

                           
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}