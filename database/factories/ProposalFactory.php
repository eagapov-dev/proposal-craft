<?php

namespace Database\Factories;

use App\Enums\ProposalStatus;
use App\Models\Proposal;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Proposal>
 */
class ProposalFactory extends Factory
{
    protected $model = Proposal::class;

    public function definition(): array
    {
        $items = [];
        $itemCount = fake()->numberBetween(1, 5);
        for ($i = 0; $i < $itemCount; $i++) {
            $items[] = [
                'name' => fake()->sentence(3),
                'description' => fake()->sentence(),
                'quantity' => fake()->numberBetween(1, 10),
                'price' => fake()->randomFloat(2, 100, 5000),
            ];
        }

        return [
            'user_id' => User::factory(),
            'title' => fake()->catchPhrase(),
            'client_name' => fake()->company(),
            'client_email' => fake()->companyEmail(),
            'content' => [
                [
                    'type' => 'text',
                    'body' => fake()->paragraphs(2, true),
                ],
                [
                    'type' => 'pricing',
                    'items' => $items,
                ],
            ],
            'settings' => [
                'currency' => 'USD',
                'show_tax' => false,
            ],
            'status' => ProposalStatus::Draft,
        ];
    }

    public function sent(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ProposalStatus::Sent,
            'sent_at' => now(),
        ]);
    }

    public function accepted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ProposalStatus::Accepted,
            'sent_at' => now()->subDays(5),
        ]);
    }
}
