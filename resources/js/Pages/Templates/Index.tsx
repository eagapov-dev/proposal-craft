import AppLayout from '@/Layouts/AppLayout';
import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import { Head, Link, router } from '@inertiajs/react';
import { PaginatedData } from '@/types';
import { FormEvent, useState } from 'react';

interface Template {
    id: string;
    name: string;
    description: string | null;
    is_public: boolean;
    is_owner: boolean;
    created_at: string;
    updated_at: string;
}

interface TemplateFilters {
    search: string;
    type: string;
}

export default function TemplatesIndex({
    templates,
    filters,
}: {
    templates: PaginatedData<Template>;
    filters: TemplateFilters;
}) {
    const [search, setSearch] = useState(filters.search);
    const [type, setType] = useState(filters.type);

    function handleSearch(e: FormEvent) {
        e.preventDefault();
        router.get(
            route('templates.index'),
            { search, type },
            { preserveState: true },
        );
    }

    function handleTypeChange(value: string) {
        setType(value);
        router.get(
            route('templates.index'),
            { search, type: value },
            { preserveState: true },
        );
    }

    function handleDelete(template: Template) {
        if (!confirm(`Delete "${template.name}"?`)) return;

        router.delete(route('templates.delete', template.id), {
            onError: (errors) => {
                alert((errors as any).error || 'Failed to delete template');
            },
        });
    }

    function handleUse(template: Template) {
        router.post(route('templates.use', template.id));
    }

    return (
        <AppLayout>
            <Head title="Templates" />

            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Templates
                        </h1>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                            Save time with reusable proposal templates
                        </p>
                    </div>
                    <Link
                        href={route('templates.create')}
                        className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                    >
                        <svg
                            className="-ml-1 mr-2 h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        New Template
                    </Link>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                    <form onSubmit={handleSearch} className="flex-1">
                        <div className="relative">
                            <svg
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search templates..."
                                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                            />
                        </div>
                    </form>
                    <select
                        value={type}
                        onChange={(e) => handleTypeChange(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                    >
                        <option value="">All Templates</option>
                        <option value="my">My Templates</option>
                        <option value="public">Public Templates</option>
                    </select>
                </div>

                {/* Templates Grid */}
                {templates.data.length === 0 ? (
                    <EmptyState
                        title="No templates yet"
                        description="Get started by creating your first template to reuse across proposals."
                        action={
                            <Link
                                href={route('templates.create')}
                                className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-purple-700"
                            >
                                Create Template
                            </Link>
                        }
                    />
                ) : (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {templates.data.map((template) => (
                                <div
                                    key={template.id}
                                    className="overflow-hidden rounded-lg bg-white shadow transition hover:shadow-lg dark:bg-gray-800"
                                >
                                    <div className="p-6">
                                        <div className="mb-3 flex items-start justify-between">
                                            <Link
                                                href={route('templates.show', template.id)}
                                                className="text-lg font-semibold text-gray-900 hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                                            >
                                                {template.name}
                                            </Link>
                                            {template.is_public && (
                                                <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                                                    Public
                                                </span>
                                            )}
                                        </div>

                                        {template.description && (
                                            <p className="mb-4 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                                                {template.description}
                                            </p>
                                        )}

                                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
                                            <button
                                                onClick={() => handleUse(template)}
                                                className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                                            >
                                                Use Template
                                            </button>

                                            {template.is_owner && (
                                                <div className="flex gap-2">
                                                    <Link
                                                        href={route('templates.edit', template.id)}
                                                        className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400"
                                                        title="Edit"
                                                    >
                                                        <svg
                                                            className="h-4 w-4"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                            />
                                                        </svg>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(template)}
                                                        className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                                                        title="Delete"
                                                    >
                                                        <svg
                                                            className="h-4 w-4"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                            />
                                                        </svg>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-6">
                            <Pagination links={templates.links} />
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
