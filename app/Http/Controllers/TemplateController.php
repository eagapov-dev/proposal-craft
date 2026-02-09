<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTemplateRequest;
use App\Http\Requests\UpdateTemplateRequest;
use App\Models\Template;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TemplateController extends Controller
{
    public function index(Request $request)
    {
        $query = Template::accessibleBy($request->user());

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ilike', "%{$search}%")
                  ->orWhere('description', 'ilike', "%{$search}%");
            });
        }

        if ($request->filled('type')) {
            if ($request->input('type') === 'my') {
                $query->where('user_id', $request->user()->id);
            } elseif ($request->input('type') === 'public') {
                $query->where('is_public', true);
            }
        }

        $templates = $query->orderByDesc('updated_at')->paginate(15)->withQueryString();

        return Inertia::render('Templates/Index', [
            'templates' => $templates->through(fn ($template) => [
                'id' => $template->id,
                'name' => $template->name,
                'description' => $template->description,
                'is_public' => $template->is_public,
                'is_owner' => $template->user_id === $request->user()->id,
                'created_at' => $template->created_at->toISOString(),
                'updated_at' => $template->updated_at->toISOString(),
            ]),
            'filters' => [
                'search' => $request->input('search', ''),
                'type' => $request->input('type', ''),
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('Templates/Form');
    }

    public function store(StoreTemplateRequest $request)
    {
        $request->user()->templates()->create($request->validated());

        return redirect()->route('templates.index')->with('message', 'Template created successfully!');
    }

    public function show(Request $request, Template $template)
    {
        $this->authorize('view', $template);

        return Inertia::render('Templates/Show', [
            'template' => [
                'id' => $template->id,
                'name' => $template->name,
                'description' => $template->description,
                'content' => $template->content,
                'settings' => $template->settings,
                'is_public' => $template->is_public,
                'is_owner' => $template->user_id === $request->user()->id,
                'created_at' => $template->created_at->toISOString(),
                'updated_at' => $template->updated_at->toISOString(),
            ],
        ]);
    }

    public function edit(Request $request, Template $template)
    {
        $this->authorize('update', $template);

        return Inertia::render('Templates/Form', [
            'template' => [
                'id' => $template->id,
                'name' => $template->name,
                'description' => $template->description,
                'content' => $template->content,
                'settings' => $template->settings,
                'is_public' => $template->is_public,
            ],
        ]);
    }

    public function update(UpdateTemplateRequest $request, Template $template)
    {
        $template->update($request->validated());

        return redirect()->route('templates.index')->with('message', 'Template updated successfully!');
    }

    public function destroy(Request $request, Template $template)
    {
        $this->authorize('delete', $template);

        $template->delete();

        return redirect()->route('templates.index')->with('message', 'Template deleted successfully!');
    }

    public function use(Request $request, Template $template)
    {
        $this->authorize('use', $template);

        $proposal = $template->createProposal($request->user(), [
            'project_id' => $request->input('project_id'),
            'client_name' => $request->input('client_name', ''),
            'client_email' => $request->input('client_email', ''),
        ]);

        return redirect()->route('proposals.edit', $proposal->id)->with('message', 'Proposal created from template!');
    }
}
