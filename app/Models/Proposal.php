<?php

namespace App\Models;

use App\Enums\ProposalStatus;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Proposal extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'user_id',
        'project_id',
        'title',
        'client_name',
        'client_email',
        'content',
        'settings',
        'status',
        'total_amount',
        'sent_at',
        'expires_at',
    ];

    protected function casts(): array
    {
        return [
            'status' => ProposalStatus::class,
            'content' => 'array',
            'settings' => 'array',
            'total_amount' => 'decimal:2',
            'sent_at' => 'datetime',
            'expires_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Proposal $proposal) {
            if (empty($proposal->share_token)) {
                $proposal->share_token = Str::random(64);
            }
            if ($proposal->status === null) {
                $proposal->status = ProposalStatus::Draft;
            }
            $proposal->total_amount = $proposal->calculateTotalFromContent();
        });

        static::updating(function (Proposal $proposal) {
            if ($proposal->isDirty('content')) {
                $proposal->total_amount = $proposal->calculateTotalFromContent();
            }
        });
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function views(): HasMany
    {
        return $this->hasMany(ProposalView::class);
    }

    public function calculateTotalFromContent(): float
    {
        $content = is_string($this->content) ? json_decode($this->content, true) : ($this->content ?? []);
        $total = 0;

        foreach ($content as $section) {
            if (($section['type'] ?? '') === 'pricing' && isset($section['items'])) {
                foreach ($section['items'] as $item) {
                    $quantity = (float) ($item['quantity'] ?? 1);
                    $price = (float) ($item['price'] ?? 0);
                    $total += $quantity * $price;
                }
            }
        }

        return $total;
    }

    public function duplicate(): self
    {
        $clone = $this->replicate(['share_token', 'status', 'sent_at', 'total_amount']);
        $clone->title = $this->title . ' (Copy)';
        $clone->status = ProposalStatus::Draft;
        $clone->share_token = Str::random(64);
        $clone->total_amount = $this->total_amount;
        $clone->save();

        return $clone;
    }

    public function markAsSent(): self
    {
        $this->update([
            'status' => ProposalStatus::Sent,
            'sent_at' => now(),
        ]);

        return $this;
    }

    public function getPublicUrl(): string
    {
        return url("/p/{$this->share_token}");
    }
}
