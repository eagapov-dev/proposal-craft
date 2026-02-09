import { Config } from 'ziggy-js';

export interface User {
    id: string;
    name: string;
    email: string;
    email_verified_at?: string;
    company_name?: string;
    logo_url?: string;
}

export interface Project {
    id: string;
    name: string;
    client_name?: string;
    client_email?: string;
    description?: string;
    status: string;
    status_label: string;
    status_color: string;
    color: string;
    proposals_count?: number;
    created_at: string;
    updated_at: string;
}

export interface Template {
    id: string;
    name: string;
    description?: string;
    content: ProposalSection[];
    settings: Record<string, unknown>;
    is_public: boolean;
    is_owner: boolean;
    created_at: string;
    updated_at: string;
}

export interface Proposal {
    id: string;
    project_id?: string;
    title: string;
    client_name: string;
    client_email?: string;
    status: string;
    status_label: string;
    status_color: string;
    total_amount: string;
    content?: ProposalSection[];
    settings?: Record<string, unknown>;
    share_token?: string;
    public_url?: string;
    views_count?: number;
    sent_at?: string;
    expires_at?: string;
    created_at: string;
    updated_at: string;
    project?: Project;
}

export interface ProposalSection {
    type: 'text' | 'pricing' | 'image' | 'signature' | 'divider';
    [key: string]: unknown;
}

export interface Template {
    id: string;
    name: string;
    description?: string;
    content: ProposalSection[];
    settings: Record<string, unknown>;
    is_public: boolean;
    user_id?: string;
    created_at: string;
    updated_at: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginatedData<T> {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
}

export interface DashboardFilters {
    search: string;
    status: string;
    project_id: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    ziggy: Config & { location: string };
};
