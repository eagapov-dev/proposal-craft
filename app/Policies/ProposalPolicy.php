<?php

namespace App\Policies;

use App\Models\Proposal;
use App\Models\User;

class ProposalPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Proposal $proposal): bool
    {
        return $user->id === $proposal->user_id;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Proposal $proposal): bool
    {
        return $user->id === $proposal->user_id;
    }

    public function delete(User $user, Proposal $proposal): bool
    {
        return $user->id === $proposal->user_id;
    }

    public function send(User $user, Proposal $proposal): bool
    {
        return $user->id === $proposal->user_id;
    }

    public function duplicate(User $user, Proposal $proposal): bool
    {
        return $user->id === $proposal->user_id;
    }
}
