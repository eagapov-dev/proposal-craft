<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/dashboard', \App\Http\Controllers\DashboardController::class)
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Project management
    Route::get('/projects', [\App\Http\Controllers\ProjectController::class, 'index'])->name('projects.index');
    Route::get('/projects/create', [\App\Http\Controllers\ProjectController::class, 'create'])->name('projects.create');
    Route::post('/projects', [\App\Http\Controllers\ProjectController::class, 'store'])->name('projects.save');
    Route::get('/projects/{project}', [\App\Http\Controllers\ProjectController::class, 'show'])->name('projects.show');
    Route::get('/projects/{project}/edit', [\App\Http\Controllers\ProjectController::class, 'edit'])->name('projects.edit');
    Route::post('/projects/{project}', [\App\Http\Controllers\ProjectController::class, 'update'])->name('projects.modify');
    Route::delete('/projects/{project}', [\App\Http\Controllers\ProjectController::class, 'destroy'])->name('projects.delete');

    // Template management
    Route::get('/templates', [\App\Http\Controllers\TemplateController::class, 'index'])->name('templates.index');
    Route::get('/templates/create', [\App\Http\Controllers\TemplateController::class, 'create'])->name('templates.create');
    Route::post('/templates', [\App\Http\Controllers\TemplateController::class, 'store'])->name('templates.save');
    Route::get('/templates/{template}', [\App\Http\Controllers\TemplateController::class, 'show'])->name('templates.show');
    Route::get('/templates/{template}/edit', [\App\Http\Controllers\TemplateController::class, 'edit'])->name('templates.edit');
    Route::post('/templates/{template}', [\App\Http\Controllers\TemplateController::class, 'update'])->name('templates.modify');
    Route::delete('/templates/{template}', [\App\Http\Controllers\TemplateController::class, 'destroy'])->name('templates.delete');
    Route::post('/templates/{template}/use', [\App\Http\Controllers\TemplateController::class, 'use'])->name('templates.use');

    // Proposal management
    Route::get('/proposals/create', [\App\Http\Controllers\ProposalFormController::class, 'create'])->name('proposals.create');
    Route::post('/proposals', [\App\Http\Controllers\ProposalFormController::class, 'store'])->name('proposals.save');
    Route::get('/proposals/{proposal}/edit', [\App\Http\Controllers\ProposalFormController::class, 'edit'])->name('proposals.edit');
    Route::post('/proposals/{proposal}', [\App\Http\Controllers\ProposalFormController::class, 'update'])->name('proposals.modify');
});

// Public proposal viewing
Route::get('/p/{token}', [\App\Http\Controllers\PublicProposalController::class, 'show'])->name('proposal.public');
Route::post('/p/{token}/accept', [\App\Http\Controllers\PublicProposalController::class, 'accept'])->name('proposal.accept');
Route::post('/p/{token}/decline', [\App\Http\Controllers\PublicProposalController::class, 'decline'])->name('proposal.decline');

require __DIR__.'/auth.php';
