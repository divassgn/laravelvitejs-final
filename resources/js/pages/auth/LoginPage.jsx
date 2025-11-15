import React from "react";
import { useForm, usePage } from "@inertiajs/react";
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
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2Icon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
    // Ambil data dari controller Laravel
    const { success } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post("/auth/login/post");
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
                            Masuk
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Selamat datang kembali
                        </p>
                    </div>

                    <Card className="rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                        <CardContent className="pt-6">
                            {success && (
                                <div className="mb-6">
                                    <Alert className="rounded-lg border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
                                        <CheckCircle2Icon className="text-green-600 dark:text-green-400" />
                                        <AlertTitle className="font-semibold text-green-800 dark:text-green-300">
                                            Success!
                                        </AlertTitle>
                                        <AlertDescription className="text-green-700 dark:text-green-400">
                                            {success}
                                        </AlertDescription>
                                    </Alert>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <FieldGroup className="space-y-4">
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
                                                : "Masuk"}
                                        </Button>
                                        <FieldDescription className="text-center mt-4 text-gray-600 dark:text-gray-400">
                                            Belum punya akun?{" "}
                                            <a
                                                href="/auth/register"
                                                className="text-gray-900 dark:text-white font-semibold hover:underline"
                                            >
                                                Daftar di sini
                                            </a>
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