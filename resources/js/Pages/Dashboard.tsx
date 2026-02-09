import EmptyState from '@/Components/EmptyState';
import Pagination from '@/Components/Pagination';
import StatusBadge from '@/Components/StatusBadge';
import AppLayout from '@/Layouts/AppLayout';
import { DashboardFilters, PaginatedData, Proposal } from '@/types';
import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import { FormEvent, useState } from 'react';

export default function Dashboard({
    proposals,
    filters,
    projects,
}: {
    proposals: PaginatedData<Proposal>;
    filters: DashboardFilters;
    projects: Array<{ id: string; name: string; color: string }>;
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [projectId, setProjectId] = useState(filters.project_id);

    function handleSearch(e: FormEvent) {
        e.preventDefault();
        router.get(
            route('dashboard'),
            { search, status, project_id: projectId },
            { preserveState: true },
        );
    }

    function handleStatusChange(value: string) {
        setStatus(value);
        router.get(
            route('dashboard'),
            { search, status: value, project_id: projectId },
            { preserveState: true },
        );
    }

    function handleProjectChange(value: string) {
        setProjectId(value);
        router.get(
            route('dashboard'),
            { search, status, project_id: value },
            { preserveState: true },
        );
    }

    function handleDelete(proposal: Proposal) {
        if (!confirm(`Delete "${proposal.title}"?`)) return;
        axios.delete(`/api/proposals/${proposal.id}`).then(() => {
            router.reload();
        });
    }

    function handleDuplicate(proposal: Proposal) {
        axios.post(`/api/proposals/${proposal.id}/duplicate`).then(() => {
            router.reload();
        });
    }

    function handleSend(proposal: Proposal) {
        if (!confirm(`Send "${proposal.title}" to client?`)) return;
        axios.post(`/api/proposals/${proposal.id}/send`).then(() => {
            router.reload();
        });
    }

    function copyPublicLink(proposal: Proposal) {
        axios.get(`/api/proposals/${proposal.id}`).then((response) => {
            const publicUrl = response.data.data.public_url;
            navigator.clipboard.writeText(publicUrl);
            alert('Public link copied to clipboard!');
        });
    }

    function formatCurrency(amount: string) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(parseFloat(amount));
    }

    function formatDate(dateString: string) {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    }

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Proposals
                    </h1>
                    <a
                        href={route('proposals.create')}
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
                        New Proposal
                    </a>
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
                                placeholder="Search proposals..."
                                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400"
                            />
                        </div>
                    </form>
                    <select
                        value={projectId}
                        onChange={(e) => handleProjectChange(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                    >
                        <option value="">All Projects</option>
                        {projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                    <select
                        value={status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                    >
                        <option value="">All Statuses</option>
                        <option value="draft">Draft</option>
                        <option value="sent">Sent</option>
                        <option value="viewed">Viewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="declined">Declined</option>
                        <option value="expired">Expired</option>
                    </select>
                </div>

                {/* Table or Empty State */}
                {proposals.data.length === 0 ? (
                    <EmptyState
                        title="No proposals yet"
                        description="Get started by creating your first proposal."
                        action={
                            <a
                                href={route('proposals.create')}
                                className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-purple-700"
                            >
                                Create Proposal
                            </a>
                        }
                    />
                ) : (
                    <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-800">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Title
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Client
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Amount
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Updated
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {proposals.data.map((proposal) => (
                                        <tr
                                            key={proposal.id}
                                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                        >
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <a
                                                    href={route(
                                                        'proposals.edit',
                                                        proposal.id,
                                                    )}
                                                    className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                                                >
                                                    {proposal.title}
                                                </a>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                {proposal.client_name}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <StatusBadge
                                                    label={proposal.status_label}
                                                    color={proposal.status_color}
                                                />
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-gray-100">
                                                {formatCurrency(
                                                    proposal.total_amount,
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                {formatDate(
                                                    proposal.updated_at,
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                                                <div className="flex items-center justify-end gap-2">
                                                    {proposal.status ===
                                                        'draft' && (
                                                        <button
                                                            onClick={() =>
                                                                handleSend(
                                                                    proposal,
                                                                )
                                                            }
                                                            className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                                            title="Send to client"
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
                                                                    strokeWidth={
                                                                        2
                                                                    }
                                                                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                                                />
                                                            </svg>
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() =>
                                                            copyPublicLink(
                                                                proposal,
                                                            )
                                                        }
                                                        className="text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                                                        title="Copy public link"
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
                                                                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                                            />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDuplicate(
                                                                proposal,
                                                            )
                                                        }
                                                        className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400"
                                                        title="Duplicate"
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
                                                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                                            />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                proposal,
                                                            )
                                                        }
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
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                            <Pagination links={proposals.links} />
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
