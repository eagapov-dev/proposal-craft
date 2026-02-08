<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $query = $request->user()->proposals()->withCount('views');

        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'ilike', "%{$search}%")
                  ->orWhere('client_name', 'ilike', "%{$search}%");
            });
        }

        $proposals = $query->orderByDesc('updated_at')->paginate(15)->withQueryString();

        return Inertia::render('Dashboard', [
            'proposals' => $proposals,
            'filters' => [
                'search' => $request->input('search', ''),
                'status' => $request->input('status', ''),
            ],
        ]);
    }
}
