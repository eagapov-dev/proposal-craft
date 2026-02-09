<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProposalRequest;
use App\Http\Requests\UpdateProposalRequest;
use App\Models\Proposal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProposalFormController extends Controller
{
    public function create(Request $request)
    {
        $projects = $request->user()->projects()
            ->where('status', 'active')
            ->orderBy('name')
            ->get(['id', 'name', 'color']);

        return Inertia::render('ProposalForm', [
            'projects' => $projects,
        ]);
    }

    public function store(StoreProposalRequest $request)
    {
        $request->user()->proposals()->create($request->validated());

        return redirect()->route('dashboard')->with('message', 'Proposal created successfully!');
    }

    public function edit(Request $request, Proposal $proposal)
    {
        $this->authorize('update', $proposal);

        $proposal->loadCount('views');

        $projects = $request->user()->projects()
            ->where('status', 'active')
            ->orderBy('name')
            ->get(['id', 'name', 'color']);

        return Inertia::render('ProposalForm', [
            'proposal' => [
                'id' => $proposal->id,
                'project_id' => $proposal->project_id,
                'title' => $proposal->title,
                'client_name' => $proposal->client_name,
                'client_email' => $proposal->client_email,
                'content' => $proposal->content,
                'settings' => $proposal->settings,
                'status' => $proposal->status->value,
                'status_label' => $proposal->status->label(),
                'status_color' => $proposal->status->color(),
                'total_amount' => $proposal->total_amount,
                'public_url' => $proposal->getPublicUrl(),
                'views_count' => $proposal->views_count,
                'created_at' => $proposal->created_at->toISOString(),
                'updated_at' => $proposal->updated_at->toISOString(),
            ],
            'projects' => $projects,
        ]);
    }

    public function update(UpdateProposalRequest $request, Proposal $proposal)
    {
        $proposal->update($request->validated());

        return redirect()->route('dashboard')->with('message', 'Proposal updated successfully!');
    }
}
