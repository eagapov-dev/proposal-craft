import GuestLayout from '@/Layouts/GuestLayout';
import { Head, router, usePage } from '@inertiajs/react';
import { ProposalSection } from '@/types';
import { useState } from 'react';

interface Proposal {
    id: string;
    title: string;
    client_name: string;
    content: ProposalSection[];
    settings: Record<string, unknown>;
    total_amount: string;
    status: string;
    created_at: string;
}

export default function ProposalView({ proposal }: { proposal: Proposal }) {
    const [accepting, setAccepting] = useState(false);
    const [declining, setDeclining] = useState(false);
    const { flash } = usePage().props as any;

    const isInteractive = ['sent', 'viewed'].includes(proposal.status);

    function handleAccept() {
        if (!confirm('Accept this proposal?')) return;
        setAccepting(true);
        router.post(
            `/p/${window.location.pathname.split('/')[2]}/accept`,
            {},
            {
                onFinish: () => setAccepting(false),
            },
        );
    }

    function handleDecline() {
        if (!confirm('Decline this proposal?')) return;
        setDeclining(true);
        router.post(
            `/p/${window.location.pathname.split('/')[2]}/decline`,
            {},
            {
                onFinish: () => setDeclining(false),
            },
        );
    }

    function formatCurrency(amount: string) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(parseFloat(amount));
    }

    return (
        <GuestLayout>
            <Head title={proposal.title} />

            <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 dark:from-gray-900 dark:to-gray-800">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
                            {proposal.title}
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            For {proposal.client_name}
                        </p>
                    </div>

                    {/* Flash Message */}
                    {flash?.message && (
                        <div className="mb-6 rounded-lg bg-blue-50 p-4 text-center dark:bg-blue-900/20">
                            <p className="text-lg font-semibold text-blue-800 dark:text-blue-300">
                                {flash.message}
                            </p>
                        </div>
                    )}

                    {/* Status Banner */}
                    {proposal.status === 'accepted' && (
                        <div className="mb-6 rounded-lg bg-green-50 p-4 text-center dark:bg-green-900/20">
                            <p className="text-lg font-semibold text-green-800 dark:text-green-300">
                                ✓ This proposal has been accepted
                            </p>
                        </div>
                    )}
                    {proposal.status === 'declined' && (
                        <div className="mb-6 rounded-lg bg-red-50 p-4 text-center dark:bg-red-900/20">
                            <p className="text-lg font-semibold text-red-800 dark:text-red-300">
                                This proposal has been declined
                            </p>
                        </div>
                    )}

                    {/* Content */}
                    <div className="mb-8 overflow-hidden rounded-lg bg-white shadow-xl dark:bg-gray-800">
                        <div className="p-8">
                            {proposal.content.map((section, index) => (
                                <div key={index} className="mb-6 last:mb-0">
                                    {section.type === 'text' && (
                                        <div className="prose prose-purple max-w-none dark:prose-invert">
                                            <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                                                {section.body as string}
                                            </p>
                                        </div>
                                    )}

                                    {section.type === 'pricing' && (
                                        <div>
                                            <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                                                Pricing
                                            </h3>
                                            <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                                        <tr>
                                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                                Item
                                                            </th>
                                                            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                                Qty
                                                            </th>
                                                            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                                Price
                                                            </th>
                                                            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                                                Total
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                                                        {(
                                                            section.items as Array<{
                                                                name: string;
                                                                description?: string;
                                                                quantity: number;
                                                                price: number;
                                                            }>
                                                        ).map((item, i) => (
                                                            <tr key={i}>
                                                                <td className="px-6 py-4">
                                                                    <div className="font-medium text-gray-900 dark:text-white">
                                                                        {
                                                                            item.name
                                                                        }
                                                                    </div>
                                                                    {item.description && (
                                                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                                                            {
                                                                                item.description
                                                                            }
                                                                        </div>
                                                                    )}
                                                                </td>
                                                                <td className="whitespace-nowrap px-6 py-4 text-right text-gray-900 dark:text-gray-100">
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                </td>
                                                                <td className="whitespace-nowrap px-6 py-4 text-right text-gray-900 dark:text-gray-100">
                                                                    {formatCurrency(
                                                                        item.price.toString(),
                                                                    )}
                                                                </td>
                                                                <td className="whitespace-nowrap px-6 py-4 text-right font-medium text-gray-900 dark:text-gray-100">
                                                                    {formatCurrency(
                                                                        (
                                                                            item.quantity *
                                                                            item.price
                                                                        ).toString(),
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {section.type === 'divider' && (
                                        <hr className="my-8 border-gray-200 dark:border-gray-700" />
                                    )}
                                </div>
                            ))}

                            {/* Total */}
                            <div className="mt-8 border-t border-gray-200 pt-6 dark:border-gray-700">
                                <div className="flex justify-between text-2xl font-bold">
                                    <span className="text-gray-900 dark:text-white">
                                        Total:
                                    </span>
                                    <span className="text-purple-600 dark:text-purple-400">
                                        {formatCurrency(proposal.total_amount)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    {isInteractive && (
                        <div className="flex justify-center gap-4">
                            <button
                                onClick={handleAccept}
                                disabled={accepting}
                                className="inline-flex items-center rounded-lg bg-green-600 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
                            >
                                {accepting ? 'Processing...' : 'Accept Proposal'}
                            </button>
                            <button
                                onClick={handleDecline}
                                disabled={declining}
                                className="inline-flex items-center rounded-lg border-2 border-gray-300 bg-white px-8 py-3 text-lg font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                            >
                                {declining ? 'Processing...' : 'Decline'}
                            </button>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
                        <p>Powered by ProposalCraft</p>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
