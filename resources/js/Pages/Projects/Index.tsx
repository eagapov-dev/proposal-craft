import AppLayout from '@/Layouts/AppLayout';
import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import StatusBadge from '@/Components/StatusBadge';
import { Head, Link, router } from '@inertiajs/react';
import { PaginatedData, Project } from '@/types';
import axios from 'axios';
import { FormEvent, useState } from 'react';

interface ProjectFilters {
    search: string;
    status: string;
}

export default function ProjectsIndex({
    projects,
    filters,
}: {
    projects: PaginatedData<Project>;
    filters: ProjectFilters;
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);

    function handleSearch(e: FormEvent) {
        e.preventDefault();
        router.get(
            route('projects.index'),
            { search, status },
            { preserveState: true },
        );
    }

    function handleStatusChange(value: string) {
        setStatus(value);
        router.get(
            route('projects.index'),
            { search, status: value },
            { preserveState: true },
        );
    }

    function handleDelete(project: Project) {
        if (!confirm(`Delete "${project.name}"?`)) return;

        router.delete(route('projects.delete', project.id), {
            onError: (errors) => {
                alert(errors.error || 'Failed to delete project');
            },
        });
    }

    return (
        <AppLayout>
            <Head title="Projects" />

            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Projects
                        </h1>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                            Organize your proposals into projects
                        </p>
                    </div>
                    <Link
                        href={route('projects.create')}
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
                        New Project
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
                                placeholder="Search projects..."
                                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                            />
                        </div>
                    </form>
                    <select
                        value={status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                    >
                        <option value="">All Statuses</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="archived">Archived</option>
                    </select>
                </div>

                {/* Projects Grid */}
                {projects.data.length === 0 ? (
                    <EmptyState
                        title="No projects yet"
                        description="Get started by creating your first project to organize your proposals."
                        action={
                            <Link
                                href={route('projects.create')}
                                className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-purple-700"
                            >
                                Create Project
                            </Link>
                        }
                    />
                ) : (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {projects.data.map((project) => (
                                <div
                                    key={project.id}
                                    className="overflow-hidden rounded-lg bg-white shadow transition hover:shadow-lg dark:bg-gray-800"
                                >
                                    <div
                                        className="h-2"
                                        style={{ backgroundColor: project.color }}
                                    />
                                    <div className="p-6">
                                        <div className="mb-3 flex items-start justify-between">
                                            <Link
                                                href={route('projects.show', project.id)}
                                                className="text-lg font-semibold text-gray-900 hover:text-purple-600 dark:text-white dark:hover:text-purple-400"
                                            >
                                                {project.name}
                                            </Link>
                                            <StatusBadge
                                                label={project.status_label}
                                                color={project.status_color}
                                            />
                                        </div>

                                        {project.client_name && (
                                            <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                                                <span className="font-medium">Client:</span>{' '}
                                                {project.client_name}
                                            </p>
                                        )}

                                        {project.description && (
                                            <p className="mb-4 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                                                {project.description}
                                            </p>
                                        )}

                                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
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
                                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                                    />
                                                </svg>
                                                <span>{project.proposals_count || 0} proposals</span>
                                            </div>

                                            <div className="flex gap-2">
                                                <Link
                                                    href={route('projects.edit', project.id)}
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
                                                    onClick={() => handleDelete(project)}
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
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-6">
                            <Pagination links={projects.links} />
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
