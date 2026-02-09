import AppLayout from '@/Layouts/AppLayout';
import StatusBadge from '@/Components/StatusBadge';
import { Head, Link } from '@inertiajs/react';
import { Project, Proposal } from '@/types';

export default function ProjectShow({
    project,
    proposals,
}: {
    project: Project;
    proposals: Proposal[];
}) {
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

    const totalValue = proposals.reduce(
        (sum, p) => sum + parseFloat(p.total_amount),
        0,
    );

    return (
        <AppLayout>
            <Head title={project.name} />

            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-6">
                    <div className="mb-4 flex items-center gap-2 text-sm">
                        <Link
                            href={route('projects.index')}
                            className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400"
                        >
                            Projects
                        </Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-900 dark:text-white">
                            {project.name}
                        </span>
                    </div>

                    <div className="flex items-start justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-3">
                                <div
                                    className="h-8 w-1 rounded"
                                    style={{ backgroundColor: project.color }}
                                />
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    {project.name}
                                </h1>
                                <StatusBadge
                                    label={project.status_label}
                                    color={project.status_color}
                                />
                            </div>

                            {project.client_name && (
                                <p className="text-gray-600 dark:text-gray-400">
                                    Client: {project.client_name}
                                    {project.client_email && (
                                        <span className="ml-2 text-sm">
                                            ({project.client_email})
                                        </span>
                                    )}
                                </p>
                            )}

                            {project.description && (
                                <p className="mt-2 text-gray-600 dark:text-gray-400">
                                    {project.description}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <Link
                                href={route('projects.edit', project.id)}
                                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                            >
                                Edit Project
                            </Link>
                            <Link
                                href={route('proposals.create')}
                                className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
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
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Total Proposals
                        </div>
                        <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                            {proposals.length}
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Total Value
                        </div>
                        <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                            {formatCurrency(totalValue.toString())}
                        </div>
                    </div>
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Accepted
                        </div>
                        <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                            {proposals.filter((p) => p.status === 'accepted').length}
                        </div>
                    </div>
                </div>

                {/* Proposals */}
                <div className="rounded-lg bg-white shadow dark:bg-gray-800">
                    <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Proposals
                        </h2>
                    </div>

                    {proposals.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <svg
                                className="mx-auto h-12 w-12 text-gray-400"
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
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                                No proposals
                            </h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Get started by creating a new proposal for this project.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href={route('proposals.create')}
                                    className="inline-flex items-center rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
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
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Title
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Amount
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Views
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                            Updated
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {proposals.map((proposal) => (
                                        <tr
                                            key={proposal.id}
                                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                        >
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <Link
                                                    href={route(
                                                        'proposals.edit',
                                                        proposal.id,
                                                    )}
                                                    className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                                                >
                                                    {proposal.title}
                                                </Link>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <StatusBadge
                                                    label={proposal.status_label}
                                                    color={proposal.status_color}
                                                />
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-gray-100">
                                                {formatCurrency(proposal.total_amount)}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                {proposal.views_count || 0}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                {formatDate(proposal.updated_at)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
