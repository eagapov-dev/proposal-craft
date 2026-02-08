<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTemplateRequest;
use App\Http\Resources\ProposalResource;
use App\Http\Resources\TemplateResource;
use App\Models\Template;
use Illuminate\Http\Request;

class TemplateController extends Controller
{
    public function index(Request $request)
    {
        $templates = Template::accessibleBy($request->user())
            ->orderByDesc('updated_at')
            ->get();

        return TemplateResource::collection($templates);
    }

    public function store(StoreTemplateRequest $request)
    {
        $template = $request->user()->templates()->create($request->validated());

        return new TemplateResource($template);
    }

    public function use(Request $request, Template $template)
    {
        $this->authorize('use', $template);

        $proposal = $template->createProposal($request->user(), [
            'client_name' => $request->input('client_name', ''),
        ]);

        return new ProposalResource($proposal);
    }
}
