import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router } from '@inertiajs/react';
import { ProposalSection } from '@/types';

interface Template {
    id: string;
    name: string;
    description: string | null;
    content: ProposalSection[];
    settings: Record<string, unknown>;
    is_public: boolean;
    is_owner: boolean;
    created_at: string;
    updated_at: string;
}

export default function TemplateShow({ template }: { template: Template }) {
    function handleUse() {
        router.post(route('templates.use', template.id));
    }

    function formatDate(dateString: string) {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    }

    return (
        <AppLayout>
            <Head title={template.name} />

            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="mb-6">
                    <div className="mb-4 flex items-center gap-2 text-sm">
                        <Link
                            href={route('templates.index')}
                            className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400"
                        >
                            Templates
                        </Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-900 dark:text-white">
                            {template.name}
                        </span>
                    </div>

                    <div className="flex items-start justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-3">
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    {template.name}
                                </h1>
                                {template.is_public && (
                                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                                        Public
                                    </span>
                                )}
                            </div>

                            {template.description && (
                                <p className="text-gray-600 dark:text-gray-400">
                                    {template.description}
                                </p>
                            )}

                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Created {formatDate(template.created_at)}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            {template.is_owner && (
                                <Link
                                    href={route('templates.edit', template.id)}
                                    className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    Edit Template
                                </Link>
                            )}
                            <button
                                onClick={handleUse}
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
                                Use This Template
                            </button>
                        </div>
                    </div>
                </div>

                {/* Preview */}
                <div className="rounded-lg bg-white p-8 shadow dark:bg-gray-800">
                    <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
                        Template Preview
                    </h2>

                    <div className="space-y-6">
                        {template.content.map((section, index) => (
                            <div key={index}>
                                {section.type === 'text' && (
                                    <div className="prose max-w-none dark:prose-invert">
                                        <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                                            {(section.body as string) || '(Empty text block)'}
                                        </p>
                                    </div>
                                )}

                                {section.type === 'pricing' && (
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                            <thead className="bg-gray-50 dark:bg-gray-900">
                                                <tr>
                                                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                        Item
                                                    </th>
                                                    <th className="px-4 py-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                        Qty
                                                    </th>
                                                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                        Price
                                                    </th>
                                                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                        Amount
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                                {((section.items as Array<{
                                                    name: string;
                                                    quantity: number;
                                                    price: number;
                                                }>) || []).map((item, itemIndex) => (
                                                    <tr key={itemIndex}>
                                                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                                                            {item.name}
                                                        </td>
                                                        <td className="px-4 py-3 text-center text-sm text-gray-500 dark:text-gray-400">
                                                            {item.quantity}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm text-gray-500 dark:text-gray-400">
                                                            ${item.price.toFixed(2)}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-gray-100">
                                                            ${(item.quantity * item.price).toFixed(2)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {section.type === 'divider' && (
                                    <hr className="border-t-2 border-gray-200 dark:border-gray-700" />
                                )}
                            </div>
                        ))}

                        {template.content.length === 0 && (
                            <p className="text-center text-gray-500 dark:text-gray-400">
                                This template has no content yet.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
