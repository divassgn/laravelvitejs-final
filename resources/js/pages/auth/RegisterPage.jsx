import React from "react";
import AuthLayout from "@/layouts/AuthLayout";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldGroup,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useForm } from "@inertiajs/react";

export default function RegisterPage() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post("/auth/register/post", {
            onSuccess: () => {
                // Redirect ke halaman login setelah pendaftaran berhasil
                reset("name", "email", "password");
            },
            onError: () => {
                // Reset field password jika ada error
                reset("password");
            },
        });
    };

    return (
        <AuthLayout>
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
                
                body {
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }
            `}</style>
            
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-md">
                    {/* Simple Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Daftar
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Buat akun baru untuk memulai
                        </p>
                    </div>

                    <Card className="rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                        <CardContent className="pt-6">
                            <form onSubmit={handleSubmit}>
                                <FieldGroup className="space-y-4">
                                    <Field>
                                        <FieldLabel 
                                            htmlFor="name"
                                            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                        >
                                            Nama Lengkap
                                        </FieldLabel>
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="Masukkan nama lengkap"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData("name", e.target.value)
                                            }
                                            required
                                            className="h-11 rounded-lg border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
                                        />
                                        {errors.name && (
                                            <div className="text-sm text-red-600 dark:text-red-400 mt-1">
                                                {errors.name}
                                            </div>
                                        )}
                                    </Field>
                                    
                                    <Field>
                                        <FieldLabel 
                                            htmlFor="email"
                                            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                        >
                                            Email
                                        </FieldLabel>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="contoh@email.com"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            required
                                            className="h-11 rounded-lg border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
                                        />
                                        {errors.email && (
                                            <div className="text-sm text-red-600 dark:text-red-400 mt-1">
                                                {errors.email}
                                            </div>
                                        )}
                                    </Field>
                                    
                                    <Field>
                                        <FieldLabel 
                                            htmlFor="password"
                                            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                        >
                                            Kata Sandi
                                        </FieldLabel>
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="Masukkan kata sandi"
                                            value={data.password}
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value
                                                )
                                            }
                                            required
                                            className="h-11 rounded-lg border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100"
                                        />
                                        {errors.password && (
                                            <div className="text-sm text-red-600 dark:text-red-400 mt-1">
                                                {errors.password}
                                            </div>
                                        )}
                                    </Field>
                                    
                                    <Field className="pt-2">
                                        <Button
                                            type="submit"
                                            className="w-full h-11 rounded-lg bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 font-semibold transition-colors"
                                            disabled={processing}
                                        >
                                            {processing
                                                ? "Memproses..."
                                                : "Daftar"}
                                        </Button>
                                        <FieldDescription className="text-center mt-4 text-gray-600 dark:text-gray-400">
                                            Sudah punya akun?{" "}
                                            <Link
                                                href="/auth/login"
                                                className="text-gray-900 dark:text-white font-semibold hover:underline"
                                            >
                                                Masuk di sini
                                            </Link>
                                        </FieldDescription>
                                    </Field>
                                </FieldGroup>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthLayout>
    );
}