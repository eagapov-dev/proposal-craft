<?php

use App\Http\Controllers\Api\ProposalController;
use App\Http\Controllers\Api\TemplateController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('proposals', ProposalController::class)->names([
        'index' => 'api.proposals.index',
        'store' => 'api.proposals.store',
        'show' => 'api.proposals.show',
        'update' => 'api.proposals.update',
        'destroy' => 'api.proposals.destroy',
    ]);
    Route::post('proposals/{proposal}/send', [ProposalController::class, 'send'])->name('api.proposals.send');
    Route::post('proposals/{proposal}/duplicate', [ProposalController::class, 'duplicate'])->name('api.proposals.duplicate');

    Route::apiResource('projects', \App\Http\Controllers\Api\ProjectController::class)->names([
        'index' => 'api.projects.index',
        'store' => 'api.projects.store',
        'show' => 'api.projects.show',
        'update' => 'api.projects.update',
        'destroy' => 'api.projects.destroy',
    ]);

    Route::get('templates', [TemplateController::class, 'index'])->name('api.templates.index');
    Route::post('templates', [TemplateController::class, 'store'])->name('api.templates.store');
    Route::post('templates/{template}/use', [TemplateController::class, 'use'])->name('api.templates.use');
});
