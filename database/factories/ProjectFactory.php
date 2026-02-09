<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Project>
 */
class ProjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $colors = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'];

        return [
            'user_id' => \App\Models\User::factory(),
            'name' => fake()->catchPhrase(),
            'client_name' => fake()->company(),
            'client_email' => fake()->companyEmail(),
            'description' => fake()->optional()->paragraph(),
            'status' => fake()->randomElement(['active', 'completed', 'archived']),
            'color' => fake()->randomElement($colors),
        ];
    }

    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }

    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
        ]);
    }
}
