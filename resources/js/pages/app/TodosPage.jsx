// Modernized appearance version of your TodosPage component.
// Logic and backend untouched. Only UI/UX improvements applied.

import React, { useMemo, useState, useEffect, useRef } from "react";
import AppLayout from "@/layouts/AppLayout";
import { useForm, usePage, Link, router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Swal from "sweetalert2";
import ReactApexChart from "react-apexcharts";
import "trix/dist/trix.css";
import Trix from "trix";
import {
    Eye,
    Edit,
    Trash2,
    Plus,
    Search,
    Filter,
    CheckCircle2,
    Circle,
} from "lucide-react";

export default function TodosPage() {
    const { todos, filters } = usePage().props;
    const items = todos?.data ?? (todos || []);

    const finishedCount = items.filter((t) => t.is_finished).length;
    const unfinishedCount = items.length - finishedCount;

    const chartOptions = {
        chart: {
            type: "pie",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
        },
        labels: ["Finished", "Unfinished"],
        colors: ["#10b981", "#ef4444"],
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: { width: 200 },
                    legend: { position: "bottom" },
                },
            },
        ],
    };

    const chartSeries = [finishedCount, unfinishedCount];

    const [searchText, setSearchText] = useState(filters?.search || "");
    const [status, setStatus] = useState(filters?.status || "all");

    const applyFilters = (e) => {
        e.preventDefault();
        router.get(
            "/todos",
            {
                search: searchText || undefined,
                status: status !== "all" ? status : undefined,
            },
            { preserveState: true, replace: true }
        );
    };

    const createForm = useForm({ title: "", description: "", cover: "" });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({
        title: "",
        description: "",
        cover: "",
        is_finished: false,
    });

    const [imageModal, setImageModal] = useState({ open: false, src: "" });
    const [detailModal, setDetailModal] = useState({ open: false, todo: null });

    const createEditorRef = useRef(null);
    const editEditorRef = useRef(null);
    const createCoverRef = useRef(null);
    const editCoverRef = useRef(null);

    useEffect(() => {
        if (createEditorRef.current) {
            const editor = createEditorRef.current;
            editor.addEventListener("trix-change", (e) => {
                createForm.setData("description", e.target.value);
            });
        }
    }, []);

    useEffect(() => {
        if (editEditorRef.current && editingId) {
            const editor = editEditorRef.current;
            editor.editor.loadHTML(editData.description || "");
            editor.addEventListener("trix-change", (e) => {
                setEditData((prev) => ({
                    ...prev,
                    description: e.target.value,
                }));
            });
        }
    }, [editingId]);

    const onCreate = (e) => {
        e.preventDefault();
        createForm.post("/todos", {
            onSuccess: () => {
                createForm.reset();
                if (createCoverRef.current) createCoverRef.current.value = "";
            },
        });
    };

    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditData({
            title: todo.title || "",
            description: todo.description || "",
            cover: todo.cover || "",
            is_finished: !!todo.is_finished,
        });
    };

    const cancelEdit = () => setEditingId(null);

    const submitEdit = (id) => {
        router.put(`/todos/${id}`, editData, {
            onSuccess: () => {
                setEditingId(null);
                if (editCoverRef.current) editCoverRef.current.value = "";
            },
        });
    };

    const toggleFinished = (todo) => {
        router.put(`/todos/${todo.id}`, { is_finished: !todo.is_finished });
    };

    const remove = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) router.delete(`/todos/${id}`);
    };

    const CoverPreview = ({ value, onClick }) => {
        if (!value) return null;
        const isUrl = /^https?:\/\//i.test(value) || value.startsWith("data:");
        return isUrl ? (
            <img
                src={value}
                alt="cover"
                className="h-12 w-20 object-cover rounded-xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:opacity-80 transition"
                onClick={() => onClick && onClick(value)}
            />
        ) : (
            <span
                className="inline-block h-6 w-8 rounded-lg border border-gray-200 dark:border-gray-700"
                style={{ background: value }}
            />
        );
    };

    return (
        <AppLayout>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
                body { font-family: 'Plus Jakarta Sans', sans-serif; }
            `}</style>

            <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-10 px-4 md:px-8">
                <div className="max-w-7xl mx-auto space-y-10">
                    <header className="text-center space-y-3">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-black via-neutral-700 to-black bg-clip-text text-transparent">
                            My Todos
                        </h1>
                    </header>

                    <section className="rounded-3xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-8 shadow-xl backdrop-blur-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                                Overview
                            </h2>
                            <div className="flex gap-6 text-sm font-medium">
                                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                    {finishedCount} Completed
                                </div>
                                <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                    {unfinishedCount} Pending
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <ReactApexChart
                                options={chartOptions}
                                series={chartSeries}
                                type="pie"
                                height={280}
                                width={350}
                            />
                        </div>
                    </section>

                    <div className="grid gap-8 lg:grid-cols-3">
                        <div className="space-y-8">
                            <section className="rounded-3xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-6 shadow-xl">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-neutral-900 dark:text-neutral-100">
                                    <Filter className="w-5 h-5 text-blue-600" />{" "}
                                    Filters
                                </h2>
                                <form
                                    onSubmit={applyFilters}
                                    className="space-y-4"
                                >
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="search"
                                            className="text-sm font-semibold text-neutral-700 dark:text-neutral-200 flex items-center gap-2"
                                        >
                                            <Search className="w-4 h-4" />{" "}
                                            Search
                                        </Label>
                                        <Input
                                            id="search"
                                            placeholder="Search tasks..."
                                            value={searchText}
                                            onChange={(e) =>
                                                setSearchText(e.target.value)
                                            }
                                            className="rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="status"
                                            className="text-sm font-semibold text-neutral-700 dark:text-neutral-200"
                                        >
                                            Status
                                        </Label>
                                        <select
                                            id="status"
                                            value={status}
                                            onChange={(e) =>
                                                setStatus(e.target.value)
                                            }
                                            className="h-10 rounded-xl border dark:border-neutral-600 px-3 bg-white dark:bg-neutral-700 w-full font-medium"
                                        >
                                            <option value="all">
                                                All Tasks
                                            </option>
                                            <option value="unfinished">
                                                Pending
                                            </option>
                                            <option value="finished">
                                                Completed
                                            </option>
                                        </select>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-700"
                                    >
                                        Apply Filters
                                    </Button>
                                </form>
                            </section>

                            <section className="rounded-3xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 p-6 shadow-xl">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-neutral-900 dark:text-neutral-100">
                                    <Plus className="w-5 h-5 text-blue-600" />{" "}
                                    New Task
                                </h2>
                                <form onSubmit={onCreate} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="title">Title</Label>
                                        <Input
                                            id="title"
                                            value={createForm.data.title}
                                            onChange={(e) =>
                                                createForm.setData(
                                                    "title",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="What needs to be done?"
                                            className="rounded-xl"
                                        />
                                        {createForm.errors.title && (
                                            <p className="text-sm text-red-600">
                                                {createForm.errors.title}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <input
                                            id="create-description"
                                            type="hidden"
                                        />
                                        <trix-editor
                                            ref={createEditorRef}
                                            input="create-description"
                                            className="rounded-xl border border-neutral-300 dark:border-neutral-600"
                                        ></trix-editor>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Cover Image</Label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            ref={createCoverRef}
                                            onChange={(e) => {
                                                const file =
                                                    e.target.files?.[0];
                                                if (!file)
                                                    return createForm.setData(
                                                        "cover",
                                                        ""
                                                    );
                                                const reader = new FileReader();
                                                reader.onload = (ev) =>
                                                    createForm.setData(
                                                        "cover",
                                                        ev.target.result
                                                    );
                                                reader.readAsDataURL(file);
                                            }}
                                            className="h-10 rounded-xl border dark:border-neutral-600 px-3 bg-white dark:bg-neutral-700 w-full file:rounded-lg file:font-semibold file:bg-blue-50 dark:file:bg-blue-900"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={createForm.processing}
                                        className="w-full rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-700"
                                    >
                                        <Plus className="w-4 h-4 mr-2" /> Create
                                        Task
                                    </Button>
                                </form>
                            </section>
                        </div>

                        <section className="lg:col-span-2 rounded-3xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-xl overflow-hidden">
                            <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
                                <h2 className="text-2xl font-bold">
                                    Tasks ({items.length})
                                </h2>
                            </div>

                            <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
                                {items.length === 0 && (
                                    <div className="p-16 text-center">
                                        <div className="text-5xl mb-4">✨</div>
                                        <p className="text-lg font-medium text-neutral-500 dark:text-neutral-400">
                                            No tasks yet
                                        </p>
                                        <p className="text-sm text-neutral-400 dark:text-neutral-500">
                                            Create your first task to get
                                            started
                                        </p>
                                    </div>
                                )}

                                {items.map((t) => (
                                    <div
                                        key={t.id}
                                        className="p-6 flex items-start gap-4 hover:bg-neutral-50 dark:hover:bg-neutral-700/40 transition"
                                    >
                                        <button
                                            onClick={() => toggleFinished(t)}
                                            className="mt-1 focus:ring-2 rounded-full"
                                        >
                                            {t.is_finished ? (
                                                <CheckCircle2 className="w-6 h-6 text-green-500" />
                                            ) : (
                                                <Circle className="w-6 h-6 text-neutral-400" />
                                            )}
                                        </button>

                                        <CoverPreview
                                            value={t.cover}
                                            onClick={(src) =>
                                                setImageModal({
                                                    open: true,
                                                    src,
                                                })
                                            }
                                        />

                                        <div className="flex-1 min-w-0">
                                            {editingId === t.id ? (
                                                <div className="space-y-4">
                                                    <div>
                                                        <Label>Title</Label>
                                                        <Input
                                                            value={
                                                                editData.title
                                                            }
                                                            onChange={(e) =>
                                                                setEditData({
                                                                    ...editData,
                                                                    title: e
                                                                        .target
                                                                        .value,
                                                                })
                                                            }
                                                            className="rounded-xl"
                                                        />
                                                    </div>

                                                    <div>
                                                        <Label>
                                                            Description
                                                        </Label>
                                                        <input
                                                            id={`ed-${t.id}`}
                                                            type="hidden"
                                                        />
                                                        <trix-editor
                                                            ref={editEditorRef}
                                                            input={`ed-${t.id}`}
                                                            className="rounded-xl border"
                                                        />
                                                    </div>

                                                    <div>
                                                        <Label>Cover</Label>
                                                        <input
                                                            type="file"
                                                            accept="image/*"
                                                            ref={editCoverRef}
                                                            onChange={(e) => {
                                                                const file =
                                                                    e.target
                                                                        .files?.[0];
                                                                if (!file)
                                                                    return setEditData(
                                                                        (
                                                                            prev
                                                                        ) => ({
                                                                            ...prev,
                                                                            cover: "",
                                                                        })
                                                                    );
                                                                const reader =
                                                                    new FileReader();
                                                                reader.onload =
                                                                    (ev) =>
                                                                        setEditData(
                                                                            (
                                                                                prev
                                                                            ) => ({
                                                                                ...prev,
                                                                                cover: ev
                                                                                    .target
                                                                                    .result,
                                                                            })
                                                                        );
                                                                reader.readAsDataURL(
                                                                    file
                                                                );
                                                            }}
                                                            className="h-10 rounded-xl border px-3 bg-white dark:bg-neutral-700 w-full"
                                                        />
                                                    </div>

                                                    <div className="flex gap-2">
                                                        <Button
                                                            size="sm"
                                                            onClick={() =>
                                                                submitEdit(t.id)
                                                            }
                                                            className="rounded-xl font-semibold"
                                                        >
                                                            Save
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={cancelEdit}
                                                            className="rounded-xl font-semibold"
                                                        >
                                                            Cancel
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3
                                                            className={`text-lg font-semibold ${
                                                                t.is_finished
                                                                    ? "line-through opacity-60"
                                                                    : ""
                                                            }`}
                                                        >
                                                            {t.title}
                                                        </h3>
                                                        {t.is_finished && (
                                                            <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700">
                                                                Done
                                                            </span>
                                                        )}
                                                    </div>
                                                    {t.description && (
                                                        <div
                                                            className="text-sm text-neutral-600 dark:text-neutral-300"
                                                            dangerouslySetInnerHTML={{
                                                                __html: t.description,
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2 flex-shrink-0">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    setDetailModal({
                                                        open: true,
                                                        todo: t,
                                                    })
                                                }
                                                className="rounded-xl border-neutral-300 dark:border-neutral-600"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Button>

                                            {editingId !== t.id && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => startEdit(t)}
                                                    className="rounded-xl border-neutral-300 dark:border-neutral-600"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                            )}

                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => remove(t.id)}
                                                className="rounded-xl"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {todos?.links && (
                                <div className="p-4 flex flex-wrap justify-center gap-2 bg-neutral-50 dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700">
                                    {todos.links.map((l, idx) => (
                                        <Link
                                            key={idx}
                                            href={l.url || "#"}
                                            preserveScroll
                                            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                                                l.active
                                                    ? "bg-blue-600 text-white"
                                                    : "bg-white dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-600"
                                            } ${
                                                !l.url
                                                    ? "opacity-50 pointer-events-none"
                                                    : ""
                                            }`}
                                            dangerouslySetInnerHTML={{
                                                __html: l.label,
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </div>

            {imageModal.open && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setImageModal({ open: false, src: "" })}
                >
                    <img
                        src={imageModal.src}
                        className="max-w-full max-h-full rounded-2xl shadow-2xl"
                    />
                </div>
            )}

            {detailModal.open && detailModal.todo && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setDetailModal({ open: false, todo: null })}
                >
                    <div
                        className="max-w-xl w-full bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between mb-6">
                            <h2 className="text-3xl font-bold">
                                {detailModal.todo.title}
                            </h2>
                            {detailModal.todo.is_finished ? (
                                <CheckCircle2 className="w-8 h-8 text-green-500" />
                            ) : (
                                <Circle className="w-8 h-8 text-neutral-400" />
                            )}
                        </div>

                        {detailModal.todo.description && (
                            <div className="mb-6">
                                <h3 className="text-sm font-bold uppercase text-neutral-500 mb-2">
                                    Description
                                </h3>
                                <div
                                    className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-700/40 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200"
                                    dangerouslySetInnerHTML={{
                                        __html: detailModal.todo.description,
                                    }}
                                />
                            </div>
                        )}

                        {detailModal.todo.cover && (
                            <div className="mb-6">
                                <h3 className="text-sm font-bold uppercase text-neutral-500 mb-2">
                                    Cover Image
                                </h3>
                                <CoverPreview
                                    value={detailModal.todo.cover}
                                    onClick={(src) =>
                                        setImageModal({ open: true, src })
                                    }
                                />
                            </div>
                        )}

                        <div className="mb-6">
                            <h3 className="text-sm font-bold uppercase text-neutral-500 mb-2">
                                Status
                            </h3>
                            <span
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm ${
                                    detailModal.todo.is_finished
                                        ? "bg-green-100 text-green-700"
                                        : "bg-neutral-200 dark:bg-neutral-700"
                                }`}
                            >
                                {detailModal.todo.is_finished ? (
                                    <>
                                        <CheckCircle2 className="w-4 h-4" />{" "}
                                        Completed
                                    </>
                                ) : (
                                    <>
                                        <Circle className="w-4 h-4" /> Pending
                                    </>
                                )}
                            </span>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                onClick={() =>
                                    setDetailModal({ open: false, todo: null })
                                }
                                className="rounded-xl px-6 py-2 font-semibold bg-gradient-to-r from-blue-600 to-blue-700"
                            >
                                Close
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
