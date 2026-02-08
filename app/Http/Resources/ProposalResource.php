<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProposalResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'client_name' => $this->client_name,
            'client_email' => $this->client_email,
            'status' => $this->status->value,
            'status_label' => $this->status->label(),
            'status_color' => $this->status->color(),
            'total_amount' => $this->total_amount,
            'content' => $this->when($request->routeIs('*.show'), $this->content),
            'settings' => $this->when($request->routeIs('*.show'), $this->settings),
            'share_token' => $this->when($request->routeIs('*.show'), $this->share_token),
            'public_url' => $this->when($request->routeIs('*.show'), $this->getPublicUrl()),
            'views_count' => $this->whenCounted('views'),
            'sent_at' => $this->sent_at?->toISOString(),
            'expires_at' => $this->expires_at?->toISOString(),
            'created_at' => $this->created_at->toISOString(),
            'updated_at' => $this->updated_at->toISOString(),
        ];
    }
}
