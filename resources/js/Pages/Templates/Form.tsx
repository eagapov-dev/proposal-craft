import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { Head, router, useForm } from '@inertiajs/react';
import { ProposalSection } from '@/types';
import { FormEvent } from 'react';

interface Template {
    id: string;
    name: string;
    description: string | null;
    content: ProposalSection[];
    settings: Record<string, unknown>;
    is_public: boolean;
}

export default function TemplateForm({ template }: { template?: Template }) {
    const isEditing = !!template;

    const { data, setData, post, processing, errors } = useForm({
        name: template?.name || '',
        description: template?.description || '',
        content: (template?.content || [
            { type: 'text', body: '' },
            { type: 'pricing', items: [] },
        ]) as any,
        settings: (template?.settings || { currency: 'USD', show_tax: false }) as any,
        is_public: template?.is_public || false,
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (isEditing) {
            post(route('templates.modify', template.id));
        } else {
            post(route('templates.save'));
        }
    }

    function addTextSection() {
        setData('content' as any, [...(data.content as any), { type: 'text', body: '' }]);
    }

    function addPricingSection() {
        setData('content' as any, [
            ...(data.content as any),
            { type: 'pricing', items: [] },
        ]);
    }

    function addDivider() {
        setData('content' as any, [...(data.content as any), { type: 'divider' }]);
    }

    function removeSection(index: number) {
        setData(
            'content' as any,
            (data.content as any).filter((_: any, i: number) => i !== index),
        );
    }

    function updateSection(index: number, updates: Partial<ProposalSection>) {
        setData(
            'content' as any,
            (data.content as any).map((section: any, i: number) =>
                i === index ? { ...section, ...updates } : section,
            ),
        );
    }

    function addPricingItem(sectionIndex: number) {
        const section = (data.content as any)[sectionIndex];
        if (section.type !== 'pricing') return;

        const items = (section.items as Array<unknown>) || [];
        updateSection(sectionIndex, {
            items: [
                ...items,
                { name: '', description: '', quantity: 1, price: 0 },
            ] as any,
        });
    }

    function updatePricingItem(
        sectionIndex: number,
        itemIndex: number,
        updates: Record<string, unknown>,
    ) {
        const section = (data.content as any)[sectionIndex];
        if (section.type !== 'pricing') return;

        const items = section.items as Array<Record<string, unknown>>;
        updateSection(sectionIndex, {
            items: items.map((item, i) =>
                i === itemIndex ? { ...item, ...updates } : item,
            ) as any,
        });
    }

    function removePricingItem(sectionIndex: number, itemIndex: number) {
        const section = (data.content as any)[sectionIndex];
        if (section.type !== 'pricing') return;

        const items = section.items as Array<unknown>;
        updateSection(sectionIndex, {
            items: items.filter((_, i) => i !== itemIndex) as any,
        });
    }

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Template' : 'New Template'} />

            <div className="mx-auto max-w-4xl">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {isEditing ? 'Edit Template' : 'New Template'}
                    </h1>
                    <SecondaryButton onClick={() => router.visit(route('templates.index'))}>
                        Cancel
                    </SecondaryButton>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                            Template Information
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <InputLabel htmlFor="name" value="Template Name *" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    value={(data as any).name}
                                    onChange={(e) =>
                                        setData('name' as any, e.target.value)
                                    }
                                    className="mt-1 block w-full"
                                    placeholder="Monthly Retainer Proposal"
                                    required
                                />
                                <InputError
                                    message={(errors as any).name}
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <InputLabel htmlFor="description" value="Description" />
                                <textarea
                                    id="description"
                                    value={(data as any).description}
                                    onChange={(e) =>
                                        setData('description' as any, e.target.value)
                                    }
                                    rows={3}
                                    className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                    placeholder="Brief description of this template..."
                                />
                                <InputError
                                    message={(errors as any).description}
                                    className="mt-2"
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="is_public"
                                    checked={(data as any).is_public}
                                    onChange={(e) =>
                                        setData('is_public' as any, e.target.checked)
                                    }
                                    className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                                />
                                <label
                                    htmlFor="is_public"
                                    className="ml-2 text-sm text-gray-700 dark:text-gray-300"
                                >
                                    Make this template public (visible to all users)
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Content Sections */}
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Template Content
                            </h2>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={addTextSection}
                                    className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                >
                                    + Text
                                </button>
                                <button
                                    type="button"
                                    onClick={addPricingSection}
                                    className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                >
                                    + Pricing
                                </button>
                                <button
                                    type="button"
                                    onClick={addDivider}
                                    className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                >
                                    + Divider
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {(data.content as any).map((section: any, sectionIndex: number) => (
                                <div
                                    key={sectionIndex}
                                    className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                                >
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {section.type === 'text' &&
                                                'Text Block'}
                                            {section.type === 'pricing' &&
                                                'Pricing Table'}
                                            {section.type === 'divider' &&
                                                'Divider'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeSection(sectionIndex)
                                            }
                                            className="text-red-600 hover:text-red-700 dark:text-red-400"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                    {section.type === 'text' && (
                                        <textarea
                                            value={
                                                (section.body as string) || ''
                                            }
                                            onChange={(e) =>
                                                updateSection(sectionIndex, {
                                                    body: e.target.value,
                                                })
                                            }
                                            rows={4}
                                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                            placeholder="Enter text content..."
                                        />
                                    )}

                                    {section.type === 'pricing' && (
                                        <div className="space-y-2">
                                            {(
                                                (section.items as Array<{
                                                    name: string;
                                                    description: string;
                                                    quantity: number;
                                                    price: number;
                                                }>) || []
                                            ).map((item, itemIndex) => (
                                                <div
                                                    key={itemIndex}
                                                    className="grid grid-cols-12 gap-2 rounded bg-gray-50 p-2 dark:bg-gray-900"
                                                >
                                                    <input
                                                        type="text"
                                                        value={item.name}
                                                        onChange={(e) =>
                                                            updatePricingItem(
                                                                sectionIndex,
                                                                itemIndex,
                                                                {
                                                                    name: e
                                                                        .target
                                                                        .value,
                                                                },
                                                            )
                                                        }
                                                        placeholder="Item name"
                                                        className="col-span-4 rounded border-gray-300 text-sm dark:border-gray-600 dark:bg-gray-800"
                                                    />
                                                    <input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updatePricingItem(
                                                                sectionIndex,
                                                                itemIndex,
                                                                {
                                                                    quantity:
                                                                        parseFloat(
                                                                            e
                                                                                .target
                                                                                .value,
                                                                        ),
                                                                },
                                                            )
                                                        }
                                                        placeholder="Qty"
                                                        className="col-span-2 rounded border-gray-300 text-sm dark:border-gray-600 dark:bg-gray-800"
                                                    />
                                                    <input
                                                        type="number"
                                                        value={item.price}
                                                        onChange={(e) =>
                                                            updatePricingItem(
                                                                sectionIndex,
                                                                itemIndex,
                                                                {
                                                                    price: parseFloat(
                                                                        e.target
                                                                            .value,
                                                                    ),
                                                                },
                                                            )
                                                        }
                                                        placeholder="Price"
                                                        step="0.01"
                                                        className="col-span-3 rounded border-gray-300 text-sm dark:border-gray-600 dark:bg-gray-800"
                                                    />
                                                    <div className="col-span-2 text-right">
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                            $
                                                            {(
                                                                item.quantity *
                                                                item.price
                                                            ).toFixed(2)}
                                                        </span>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removePricingItem(
                                                                sectionIndex,
                                                                itemIndex,
                                                            )
                                                        }
                                                        className="col-span-1 text-red-600 hover:text-red-700 dark:text-red-400"
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    addPricingItem(sectionIndex)
                                                }
                                                className="text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400"
                                            >
                                                + Add Item
                                            </button>
                                        </div>
                                    )}

                                    {section.type === 'divider' && (
                                        <hr className="border-gray-300 dark:border-gray-600" />
                                    )}
                                </div>
                            ))}

                            {(data.content as any).length === 0 && (
                                <p className="text-center text-gray-500 dark:text-gray-400">
                                    No content sections yet. Add one using the
                                    buttons above.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end gap-2">
                        <SecondaryButton
                            onClick={() => router.visit(route('templates.index'))}
                            type="button"
                        >
                            Cancel
                        </SecondaryButton>
                        <PrimaryButton disabled={processing}>
                            {processing
                                ? 'Saving...'
                                : isEditing
                                  ? 'Update Template'
                                  : 'Create Template'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
