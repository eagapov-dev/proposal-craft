<?php

namespace Database\Seeders;

use App\Models\Project;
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

        // Create projects
        $project1 = Project::factory()->create([
            'user_id' => $user->id,
            'name' => 'Website Redesign',
            'client_name' => 'Acme Corp',
            'client_email' => 'contact@acme.com',
            'color' => '#8B5CF6',
            'status' => 'active',
        ]);

        $project2 = Project::factory()->create([
            'user_id' => $user->id,
            'name' => 'Mobile App Development',
            'client_name' => 'Tech Startup Inc',
            'client_email' => 'hello@techstartup.io',
            'color' => '#3B82F6',
            'status' => 'active',
        ]);

        $project3 = Project::factory()->create([
            'user_id' => $user->id,
            'name' => 'Brand Identity',
            'client_name' => 'Fashion Brand',
            'color' => '#EC4899',
            'status' => 'completed',
        ]);

        // Create proposals - some linked to projects, some not
        Proposal::factory(3)->create([
            'user_id' => $user->id,
            'project_id' => $project1->id,
        ]);

        Proposal::factory(3)->create([
            'user_id' => $user->id,
            'project_id' => $project2->id,
        ]);

        Proposal::factory(2)->create([
            'user_id' => $user->id,
            'project_id' => $project3->id,
        ]);

        Proposal::factory(2)->create(['user_id' => $user->id]);

        Template::factory(3)->create(['user_id' => $user->id]);
        Template::factory(2)->public()->create();
    }
}
