<?php

namespace App\Http\Controllers;

use App\Models\Proposal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProposalFormController extends Controller
{
    public function create()
    {
        return Inertia::render('ProposalForm');
    }

    public function edit(Request $request, Proposal $proposal)
    {
        $this->authorize('update', $proposal);

        $proposal->loadCount('views');

        return Inertia::render('ProposalForm', [
            'proposal' => [
                'id' => $proposal->id,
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
        ]);
    }
}
