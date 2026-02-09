<?php

namespace App\Http\Controllers;

use App\Models\Proposal;
use App\Models\ProposalView;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicProposalController extends Controller
{
    public function show(Request $request, string $token)
    {
        $proposal = Proposal::where('share_token', $token)->firstOrFail();

        // Track view
        ProposalView::create([
            'proposal_id' => $proposal->id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // Update status to "viewed" if currently "sent"
        if ($proposal->status->value === 'sent') {
            $proposal->update(['status' => 'viewed']);
        }

        return Inertia::render('ProposalView', [
            'proposal' => [
                'id' => $proposal->id,
                'title' => $proposal->title,
                'client_name' => $proposal->client_name,
                'content' => $proposal->content,
                'settings' => $proposal->settings,
                'total_amount' => $proposal->total_amount,
                'status' => $proposal->status->value,
                'created_at' => $proposal->created_at->toISOString(),
            ],
        ]);
    }

    public function accept(Request $request, string $token)
    {
        $proposal = Proposal::where('share_token', $token)->firstOrFail();

        $proposal->update(['status' => 'accepted']);

        return redirect()->back()->with('message', 'Proposal accepted!');
    }

    public function decline(Request $request, string $token)
    {
        $proposal = Proposal::where('share_token', $token)->firstOrFail();

        $proposal->update(['status' => 'declined']);

        return redirect()->back()->with('message', 'Proposal declined.');
    }
}
