<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProposalView extends Model
{
    use HasUuids;

    const UPDATED_AT = null;

    protected $fillable = [
        'proposal_id',
        'ip_address',
        'user_agent',
        'sections_viewed',
    ];

    protected function casts(): array
    {
        return [
            'sections_viewed' => 'array',
        ];
    }

    public function proposal(): BelongsTo
    {
        return $this->belongsTo(Proposal::class);
    }
}
