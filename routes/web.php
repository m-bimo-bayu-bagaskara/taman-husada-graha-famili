<?php

use App\Http\Controllers\Web\DashboardController;
use App\Http\Controllers\Web\ProfileController;
use App\Http\Controllers\Web\EventController;
use App\Http\Controllers\Web\PageController;
use App\Http\Controllers\Web\PlantController;
use App\Http\Controllers\Web\CommentController;
use App\Http\Controllers\Web\ZoneController;
use Illuminate\Support\Facades\Route;

Route::controller(PageController::class)->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/about', 'about')->name('about');
    Route::get('/events', 'events')->name('events');
    Route::get('/events/{event:slug}', 'eventDetail')->name('events.detail');
    Route::get('/plants', 'plants')->name('plants');
    Route::get('/plants/{plant:qr_uuid}', 'plantDetail')->name('plants.detail');
    Route::get('/plants/{plant:qr_uuid}/pdf', 'plantPdf')->name('plants.pdf');
    Route::get('/zones', 'zones')->name('zones');
    Route::get('/zones/{zone:slug}', 'zoneDetail')->name('zones.detail');
    Route::get('/tags', 'tags')->name('tags');
    Route::get('/tags/{tag:slug}', 'tagDetail')->name('tags.detail');
});

Route::middleware('auth')->group(function () {
    Route::post('plants/{plant:id}/comments', [CommentController::class, 'storePlant'])
        ->name('plants.comments.store');
    Route::post('events/{event:id}/comments', [CommentController::class, 'storeEvent'])
        ->name('events.comments.store');
});


Route::prefix('dashboard')->middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    Route::resource('events', EventController::class);
    Route::resource('plants', PlantController::class);
    Route::prefix('plants/{plant:id}')->group(function () {
        Route::prefix('commonNames')->controller(PlantController::class)->group(function () {
            Route::get('/create', 'createCommonName')
                ->name('plants.common-names.create');
            Route::post('/', 'storeCommonName')
                ->name('plants.common-names.store');
            Route::get('/{commonName:id}/edit', 'editCommonName')
                ->name('plants.common-names.edit');
            Route::put('/{commonName}', 'updateCommonName')
                ->name('plants.common-names.update');
            Route::delete('/{commonName:id}', 'destroyCommonName')
                ->name('plants.common-names.destroy');
        });
        Route::prefix('medicalUses')->controller(PlantController::class)->group(function () {
            Route::get('/create', 'createMedicalUse')
                ->name('plants.medical-uses.create');
            Route::post('/', 'storeMedicalUse')
                ->name('plants.medical-uses.store');
            Route::get('/{medicalUse:id}/edit', 'editMedicalUse')
                ->name('plants.medical-uses.edit');
            Route::put('/{medicalUse}', 'updateMedicalUse')
                ->name('plants.medical-uses.update');
            Route::delete('/{medicalUse:id}', 'destroyMedicalUse')
                ->name('plants.medical-uses.destroy');
        });
        Route::prefix('pharmacology-aspects')->controller(PlantController::class)->group(function () {
            Route::get('/create', 'createPharmacologyAspect')
                ->name('plants.pharmacology-aspects.create');
            Route::post('/', 'storePharmacologyAspect')
                ->name('plants.pharmacology-aspects.store');
            Route::get('/{pharmacologyAspect:id}/edit', 'editPharmacologyAspect')
                ->name('plants.pharmacology-aspects.edit');
            Route::put('/{pharmacologyAspect}', 'updatePharmacologyAspect')
                ->name('plants.pharmacology-aspects.update');
            Route::delete('/{pharmacologyAspect:id}', 'destroyPharmacologyAspect')
                ->name('plants.pharmacology-aspects.destroy');
        });
        Route::prefix('parts-useds')->controller(PlantController::class)->group(function () {
            Route::get('/create', 'createPartUsed')
                ->name('plants.part-useds.create');
            Route::get('/{partUsed:id}/edit', 'editPartUsed')
                ->name('plants.part-useds.edit');
            Route::get('/{partUsed:id}/delete', 'deletePartUsed')
                ->name('plants.part-useds.delete');
            Route::post('/', 'storePartUsed')
                ->name('plants.part-useds.store');
            Route::put('/{partUsed:id}', 'updatePartUsed')
                ->name('plants.part-useds.update');
            Route::delete('/{partUsed:id}', 'destroyPartUsed')
                ->name('plants.part-useds.destroy');
        });
        Route::prefix('habitats')->controller(PlantController::class)->group(function () {
            Route::get('/create', 'createHabitat')
                ->name('plants.habitats.create');
            Route::get('/{habitat:id}/edit', 'editHabitat')
                ->name('plants.habitats.edit');
            Route::post('/', 'storeHabitat')
                ->name('plants.habitats.store');
            Route::put('/{habitat:id}', 'updateHabitat')
                ->name('plants.habitats.update');
            Route::delete('/{habitat:id}', 'destroyHabitat')
                ->name('plants.habitats.destroy');
        });
        Route::prefix('images')->controller(PlantController::class)->group(function () {
            Route::post('/', 'storeImages')
                ->name('plants.images.store');
            Route::delete('/multiple', 'destroyBulk')
                ->name('plants.images.destroy-bulk');
            Route::delete('/{image:id}', 'destroy')
                ->name('plants.images.destroy');
        });
    });


    Route::resource('zones', ZoneController::class);
    Route::prefix('profile')->controller(ProfileController::class)->group(function () {
        Route::get('/', 'index')->name('profile.index');
        Route::get('/edit', 'edit')->name('profile.edit');
        Route::put('/', 'update')->name('profile.update');
        Route::get('/password', 'editPassword')->name('profile.password.edit');
        Route::put('/password', 'updatePassword')->name('profile.password.update');
    });
});


require __DIR__ . '/auth.php';
