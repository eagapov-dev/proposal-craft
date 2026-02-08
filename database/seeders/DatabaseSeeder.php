<?php

namespace Database\Seeders;

use App\Models\Proposal;
use App\Models\Template;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@proposalcraft.dev',
            'company_name' => 'ProposalCraft Demo',
        ]);

        Proposal::factory(10)->create(['user_id' => $user->id]);

        Template::factory(3)->create(['user_id' => $user->id]);
        Template::factory(2)->public()->create();
    }
}
