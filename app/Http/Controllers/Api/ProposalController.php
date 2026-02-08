<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProposalRequest;
use App\Http\Requests\UpdateProposalRequest;
use App\Http\Resources\ProposalCollection;
use App\Http\Resources\ProposalResource;
use App\Models\Proposal;
use Illuminate\Http\Request;

class ProposalController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->user()->proposals()->withCount('views');

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'ilike', "%{$search}%")
                  ->orWhere('client_name', 'ilike', "%{$search}%");
            });
        }

        $proposals = $query->orderByDesc('updated_at')->paginate(15);

        return new ProposalCollection($proposals);
    }

    public function store(StoreProposalRequest $request)
    {
        $proposal = $request->user()->proposals()->create($request->validated());

        return (new ProposalResource($proposal))->response()->setStatusCode(201);
    }

    public function show(Request $request, Proposal $proposal)
    {
        $this->authorize('view', $proposal);

        $proposal->loadCount('views');

        return new ProposalResource($proposal);
    }

    public function update(UpdateProposalRequest $request, Proposal $proposal)
    {
        $proposal->update($request->validated());

        return new ProposalResource($proposal);
    }

    public function destroy(Request $request, Proposal $proposal)
    {
        $this->authorize('delete', $proposal);

        $proposal->delete();

        return response()->json(['message' => 'Proposal deleted.'], 200);
    }

    public function send(Request $request, Proposal $proposal)
    {
        $this->authorize('send', $proposal);

        $proposal->markAsSent();

        return new ProposalResource($proposal);
    }

    public function duplicate(Request $request, Proposal $proposal)
    {
        $this->authorize('duplicate', $proposal);

        $clone = $proposal->duplicate();

        return new ProposalResource($clone);
    }
}
