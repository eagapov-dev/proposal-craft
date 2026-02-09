<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->user()->projects()->withCount('proposals');

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'ilike', "%{$search}%")
                  ->orWhere('client_name', 'ilike', "%{$search}%");
            });
        }

        $projects = $query->orderByDesc('updated_at')->paginate(15)->withQueryString();

        return Inertia::render('Projects/Index', [
            'projects' => $projects->through(fn ($project) => [
                'id' => $project->id,
                'name' => $project->name,
                'client_name' => $project->client_name,
                'description' => $project->description,
                'status' => $project->status,
                'status_label' => $project->statusLabel(),
                'status_color' => $project->statusColor(),
                'color' => $project->color,
                'proposals_count' => $project->proposals_count,
                'created_at' => $project->created_at->toISOString(),
                'updated_at' => $project->updated_at->toISOString(),
            ]),
            'filters' => [
                'search' => $request->input('search', ''),
                'status' => $request->input('status', ''),
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('Projects/Form');
    }

    public function store(StoreProjectRequest $request)
    {
        $request->user()->projects()->create($request->validated());

        return redirect()->route('projects.index')->with('message', 'Project created successfully!');
    }

    public function show(Request $request, Project $project)
    {
        $this->authorize('view', $project);

        $project->load(['proposals' => function ($query) {
            $query->withCount('views')->orderByDesc('updated_at');
        }]);

        return Inertia::render('Projects/Show', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
                'client_name' => $project->client_name,
                'client_email' => $project->client_email,
                'description' => $project->description,
                'status' => $project->status,
                'status_label' => $project->statusLabel(),
                'status_color' => $project->statusColor(),
                'color' => $project->color,
                'created_at' => $project->created_at->toISOString(),
                'updated_at' => $project->updated_at->toISOString(),
            ],
            'proposals' => $project->proposals->map(fn ($proposal) => [
                'id' => $proposal->id,
                'title' => $proposal->title,
                'status' => $proposal->status->value,
                'status_label' => $proposal->status->label(),
                'status_color' => $proposal->status->color(),
                'total_amount' => $proposal->total_amount,
                'views_count' => $proposal->views_count,
                'created_at' => $proposal->created_at->toISOString(),
                'updated_at' => $proposal->updated_at->toISOString(),
            ]),
        ]);
    }

    public function edit(Request $request, Project $project)
    {
        $this->authorize('update', $project);

        return Inertia::render('Projects/Form', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
                'client_name' => $project->client_name,
                'client_email' => $project->client_email,
                'description' => $project->description,
                'status' => $project->status,
                'color' => $project->color,
            ],
        ]);
    }

    public function update(UpdateProjectRequest $request, Project $project)
    {
        $project->update($request->validated());

        return redirect()->route('projects.index')->with('message', 'Project updated successfully!');
    }

    public function destroy(Request $request, Project $project)
    {
        $this->authorize('delete', $project);

        if ($project->proposals()->exists()) {
            return back()->withErrors(['error' => 'Cannot delete project with proposals.']);
        }

        $project->delete();

        return redirect()->route('projects.index')->with('message', 'Project deleted successfully!');
    }
}
