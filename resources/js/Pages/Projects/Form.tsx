import AppLayout from '@/Layouts/AppLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { Head, router, useForm } from '@inertiajs/react';
import { Project } from '@/types';
import { FormEvent } from 'react';

const COLORS = [
    { value: '#8B5CF6', label: 'Purple' },
    { value: '#3B82F6', label: 'Blue' },
    { value: '#10B981', label: 'Green' },
    { value: '#F59E0B', label: 'Orange' },
    { value: '#EF4444', label: 'Red' },
    { value: '#EC4899', label: 'Pink' },
    { value: '#6366F1', label: 'Indigo' },
];

export default function ProjectForm({ project }: { project?: Project }) {
    const isEditing = !!project;

    const { data, setData, post, processing, errors } = useForm({
        name: project?.name || '',
        client_name: project?.client_name || '',
        client_email: project?.client_email || '',
        description: project?.description || '',
        status: project?.status || 'active',
        color: project?.color || '#8B5CF6',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (isEditing) {
            post(route('projects.modify', project.id));
        } else {
            post(route('projects.save'));
        }
    }

    return (
        <AppLayout>
            <Head title={isEditing ? 'Edit Project' : 'New Project'} />

            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {isEditing ? 'Edit Project' : 'New Project'}
                    </h1>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        {isEditing
                            ? 'Update project details'
                            : 'Create a new project to organize your proposals'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
                        <div className="space-y-6">
                            {/* Project Name */}
                            <div>
                                <InputLabel htmlFor="name" value="Project Name *" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="mt-1 block w-full"
                                    placeholder="Website Redesign Project"
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Client Name */}
                            <div>
                                <InputLabel htmlFor="client_name" value="Client Name" />
                                <TextInput
                                    id="client_name"
                                    type="text"
                                    value={data.client_name}
                                    onChange={(e) =>
                                        setData('client_name', e.target.value)
                                    }
                                    className="mt-1 block w-full"
                                    placeholder="Acme Corporation"
                                />
                                <InputError
                                    message={errors.client_name}
                                    className="mt-2"
                                />
                            </div>

                            {/* Client Email */}
                            <div>
                                <InputLabel htmlFor="client_email" value="Client Email" />
                                <TextInput
                                    id="client_email"
                                    type="email"
                                    value={data.client_email}
                                    onChange={(e) =>
                                        setData('client_email', e.target.value)
                                    }
                                    className="mt-1 block w-full"
                                    placeholder="contact@acme.com"
                                />
                                <InputError
                                    message={errors.client_email}
                                    className="mt-2"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <InputLabel
                                    htmlFor="description"
                                    value="Description"
                                />
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    rows={4}
                                    className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                    placeholder="Brief description of the project..."
                                />
                                <InputError
                                    message={errors.description}
                                    className="mt-2"
                                />
                            </div>

                            {/* Status */}
                            <div>
                                <InputLabel htmlFor="status" value="Status" />
                                <select
                                    id="status"
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                                >
                                    <option value="active">Active</option>
                                    <option value="completed">Completed</option>
                                    <option value="archived">Archived</option>
                                </select>
                                <InputError message={errors.status} className="mt-2" />
                            </div>

                            {/* Color */}
                            <div>
                                <InputLabel htmlFor="color" value="Project Color" />
                                <div className="mt-2 grid grid-cols-7 gap-3">
                                    {COLORS.map((color) => (
                                        <button
                                            key={color.value}
                                            type="button"
                                            onClick={() => setData('color', color.value)}
                                            className={`h-10 w-full rounded-lg transition ${
                                                data.color === color.value
                                                    ? 'ring-2 ring-purple-600 ring-offset-2'
                                                    : 'hover:scale-110'
                                            }`}
                                            style={{ backgroundColor: color.value }}
                                            title={color.label}
                                        />
                                    ))}
                                </div>
                                <InputError message={errors.color} className="mt-2" />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <SecondaryButton
                            type="button"
                            onClick={() => router.visit(route('projects.index'))}
                        >
                            Cancel
                        </SecondaryButton>
                        <PrimaryButton disabled={processing}>
                            {processing
                                ? 'Saving...'
                                : isEditing
                                  ? 'Update Project'
                                  : 'Create Project'}
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
