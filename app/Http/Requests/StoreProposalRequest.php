<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProposalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'project_id' => ['nullable', 'uuid', Rule::exists('projects', 'id')->where('user_id', $this->user()->id)],
            'title' => ['required', 'string', 'max:255'],
            'client_name' => ['nullable', 'string', 'max:255'],
            'client_email' => ['nullable', 'email', 'max:255'],
            'content' => ['nullable', 'array'],
            'content.*' => ['array'],
            'content.*.type' => ['required', Rule::in(['text', 'pricing', 'image', 'signature', 'divider'])],
            'content.*.body' => ['nullable', 'string'],
            'content.*.items' => ['nullable', 'array'],
            'content.*.items.*' => ['nullable', 'array'],
            'content.*.items.*.name' => ['nullable', 'string'],
            'content.*.items.*.description' => ['nullable', 'string'],
            'content.*.items.*.quantity' => ['nullable', 'numeric'],
            'content.*.items.*.price' => ['nullable', 'numeric'],
            'content.*.url' => ['nullable', 'string'],
            'settings' => ['nullable', 'array'],
            'settings.*' => ['nullable'],
        ];
    }
}
