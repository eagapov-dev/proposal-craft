<?php

namespace Tests\Feature;

use App\Enums\ProposalStatus;
use App\Models\Proposal;
use App\Models\ProposalView;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicProposalTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_view_proposal_via_public_link(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $response = $this->withoutVite()->get("/p/{$proposal->share_token}");

        $response->assertOk();
        $response->assertInertia(fn ($page) =>
            $page->component('ProposalView')
                ->has('proposal')
        );
    }

    public function test_viewing_proposal_creates_view_record(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $this->get("/p/{$proposal->share_token}");

        $this->assertDatabaseHas('proposal_views', [
            'proposal_id' => $proposal->id,
        ]);
    }

    public function test_viewing_sent_proposal_changes_status_to_viewed(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $this->get("/p/{$proposal->share_token}");

        $this->assertEquals('viewed', $proposal->fresh()->status->value);
    }

    public function test_viewing_draft_proposal_does_not_change_status(): void
    {
        $proposal = Proposal::factory()->create(['status' => ProposalStatus::Draft]);

        $this->get("/p/{$proposal->share_token}");

        $this->assertEquals('draft', $proposal->fresh()->status->value);
    }

    public function test_can_accept_proposal(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $response = $this->post("/p/{$proposal->share_token}/accept");

        $response->assertRedirect();
        $this->assertEquals('accepted', $proposal->fresh()->status->value);
    }

    public function test_can_decline_proposal(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $response = $this->post("/p/{$proposal->share_token}/decline");

        $response->assertRedirect();
        $this->assertEquals('declined', $proposal->fresh()->status->value);
    }

    public function test_invalid_share_token_returns_404(): void
    {
        $response = $this->get('/p/invalid-token');

        $response->assertNotFound();
    }

    public function test_multiple_views_are_tracked(): void
    {
        $proposal = Proposal::factory()->sent()->create();

        $this->get("/p/{$proposal->share_token}");
        $this->get("/p/{$proposal->share_token}");

        $this->assertCount(2, ProposalView::where('proposal_id', $proposal->id)->get());
    }
}
