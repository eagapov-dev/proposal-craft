<?php

namespace Tests\Feature;

use App\Models\Template;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TemplateTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_list_accessible_templates(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        Template::factory(2)->create(['user_id' => $user->id]);
        Template::factory(1)->create(['user_id' => $otherUser->id, 'is_public' => false]);
        Template::factory(2)->public()->create();

        $response = $this->actingAs($user)->getJson('/api/templates');

        $response->assertOk();
        $response->assertJsonCount(4, 'data'); // 2 own + 2 public
    }

    public function test_user_can_create_template(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->postJson('/api/templates', [
            'name' => 'My Template',
            'description' => 'Test template',
            'content' => [
                ['type' => 'text', 'body' => 'Hello'],
            ],
            'settings' => ['currency' => 'USD'],
            'is_public' => false,
        ]);

        $response->assertCreated();
        $this->assertDatabaseHas('templates', [
            'name' => 'My Template',
            'user_id' => $user->id,
        ]);
    }

    public function test_user_can_create_proposal_from_template(): void
    {
        $user = User::factory()->create();
        $template = Template::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->postJson("/api/templates/{$template->id}/use", [
            'client_name' => 'Test Client',
        ]);

        $response->assertCreated();
        $this->assertEquals('Test Client', $response->json('data.client_name'));
        $this->assertEquals($template->name, $response->json('data.title'));
    }

    public function test_user_can_use_public_template(): void
    {
        $user = User::factory()->create();
        $template = Template::factory()->public()->create();

        $response = $this->actingAs($user)->postJson("/api/templates/{$template->id}/use");

        $response->assertCreated();
    }

    public function test_user_cannot_use_other_users_private_template(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();
        $template = Template::factory()->create(['user_id' => $otherUser->id, 'is_public' => false]);

        $response = $this->actingAs($user)->postJson("/api/templates/{$template->id}/use");

        $response->assertForbidden();
    }

    public function test_template_name_is_required(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->postJson('/api/templates', [
            'content' => [],
            'settings' => [],
        ]);

        $response->assertUnprocessable();
        $response->assertJsonValidationErrors(['name']);
    }
}
