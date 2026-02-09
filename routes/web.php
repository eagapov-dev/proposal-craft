<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', \App\Http\Controllers\DashboardController::class)
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Proposal management
    Route::get('/proposals/create', [\App\Http\Controllers\ProposalFormController::class, 'create'])->name('proposals.create');
    Route::get('/proposals/{proposal}/edit', [\App\Http\Controllers\ProposalFormController::class, 'edit'])->name('proposals.edit');
});

// Public proposal viewing
Route::get('/p/{token}', [\App\Http\Controllers\PublicProposalController::class, 'show'])->name('proposal.public');
Route::post('/p/{token}/accept', [\App\Http\Controllers\PublicProposalController::class, 'accept'])->name('proposal.accept');
Route::post('/p/{token}/decline', [\App\Http\Controllers\PublicProposalController::class, 'decline'])->name('proposal.decline');

require __DIR__.'/auth.php';
