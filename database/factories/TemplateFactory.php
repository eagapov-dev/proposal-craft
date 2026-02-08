<?php

namespace Database\Factories;

use App\Models\Template;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Template>
 */
class TemplateFactory extends Factory
{
    protected $model = Template::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->catchPhrase(),
            'description' => fake()->sentence(),
            'content' => [
                [
                    'type' => 'text',
                    'body' => fake()->paragraphs(2, true),
                ],
                [
                    'type' => 'pricing',
                    'items' => [
                        [
                            'name' => 'Service',
                            'description' => fake()->sentence(),
                            'quantity' => 1,
                            'price' => 0,
                        ],
                    ],
                ],
            ],
            'settings' => [
                'currency' => 'USD',
            ],
            'is_public' => false,
        ];
    }

    public function public(): static
    {
        return $this->state(fn (array $attributes) => [
            'user_id' => null,
            'is_public' => true,
        ]);
    }
}
