<?php

namespace Tests\Feature;

use App\Enums\ProposalStatus;
use App\Models\Proposal;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProposalTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_only_see_own_proposals(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        Proposal::factory(3)->create(['user_id' => $user->id]);
        Proposal::factory(2)->create(['user_id' => $otherUser->id]);

        $response = $this->actingAs($user)->getJson('/api/proposals');

        $response->assertOk();
        $response->assertJsonCount(3, 'data');
    }

    public function test_creating_proposal_with_pricing_calculates_total(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->postJson('/api/proposals', [
            'title' => 'Test Proposal',
            'client_name' => 'Acme Corp',
            'content' => [
                [
                    'type' => 'text',
                    'body' => 'Hello world',
                ],
                [
                    'type' => 'pricing',
                    'items' => [
                        ['name' => 'Design', 'quantity' => 2, 'price' => 1500],
                        ['name' => 'Development', 'quantity' => 1, 'price' => 3000],
                    ],
                ],
            ],
        ]);

        $response->assertCreated();
        $this->assertEquals('6000.00', $response->json('data.total_amount'));
    }

    public function test_cannot_view_other_users_proposal(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        $proposal = Proposal::factory()->create(['user_id' => $otherUser->id]);

        $response = $this->actingAs($user)->getJson("/api/proposals/{$proposal->id}");

        $response->assertForbidden();
    }

    public function test_duplicate_proposal(): void
    {
        $user = User::factory()->create();
        $proposal = Proposal::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->postJson("/api/proposals/{$proposal->id}/duplicate");

        $response->assertCreated();
        $this->assertStringContains('(Copy)', $response->json('data.title'));
        $this->assertEquals('draft', $response->json('data.status'));
        $this->assertDatabaseCount('proposals', 2);
    }

    public function test_send_proposal_changes_status(): void
    {
        $user = User::factory()->create();
        $proposal = Proposal::factory()->create([
            'user_id' => $user->id,
            'status' => ProposalStatus::Draft,
        ]);

        $response = $this->actingAs($user)->postJson("/api/proposals/{$proposal->id}/send");

        $response->assertOk();
        $this->assertEquals('sent', $response->json('data.status'));
    }

    public function test_filter_proposals_by_status(): void
    {
        $user = User::factory()->create();

        Proposal::factory(3)->create(['user_id' => $user->id, 'status' => ProposalStatus::Draft]);
        Proposal::factory(2)->sent()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->getJson('/api/proposals?status=sent');

        $response->assertOk();
        $response->assertJsonCount(2, 'data');
    }

    private function assertStringContains(string $needle, string $haystack): void
    {
        $this->assertTrue(
            str_contains($haystack, $needle),
            "Failed asserting that '$haystack' contains '$needle'."
        );
    }
}
