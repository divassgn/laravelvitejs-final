import React, { useEffect } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";

export default function AppLayout({ children }) {
    const { flash } = usePage().props;
    const onLogout = () => {
        router.get("/auth/logout");
    };

    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                title: 'Success',
                text: flash.success,
                icon: 'success',
                confirmButtonText: 'OK'
            });
        }
        if (flash?.error) {
            Swal.fire({
                title: 'Error',
                text: flash.error,
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }
    }, [flash?.success, flash?.error]);

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Top Navigation */}
            <nav className="border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
                <div className="container mx-auto px-4">
                    <div className="flex h-14 items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/" className="text-lg font-bold">
                                DivaTodos
                            </Link>
                            <div className="hidden sm:flex items-center gap-3 text-sm">
                                <Link href="/" className="hover:underline">
                                    Home
                                </Link>
                                <Link href="/todos" className="hover:underline">
                                    Todos
                                </Link>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={onLogout}>
                            Logout
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 flex-1">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t bg-card py-6">
                <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                    &copy; 2025 Delcom Labs. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
