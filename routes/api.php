<?php

use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\PlantController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\TaxonomyController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::prefix('taxonomies')->controller(TaxonomyController::class)->group(function () {
    Route::get('/kingdom', 'getKingdoms')->name('taxonomies.kingdom');
    Route::get('/phylum', 'getPhylums')->name('taxonomies.phylum');
    Route::get('/class', 'getClasses')->name('taxonomies.class');
    Route::get('/order', 'getOrders')->name('taxonomies.order');
    Route::get('/family', 'getFamilies')->name('taxonomies.family');
    Route::get('/genus', 'getGenera')->name('taxonomies.genus');
    Route::get('/species', 'getSpecies')->name('taxonomies.species');
});

Route::prefix('plants')->group(function () {
    Route::get('/', [PlantController::class, 'index']);
    Route::get('/filter-options', [PlantController::class, 'filterOptions']);
    Route::get('/initial', [PlantController::class, 'initial']);
});
Route::post('/plants/comments', [CommentController::class, 'store'])->name('api.plants.comments.store');

Route::prefix('search')->group(function () {
    Route::get('/suggestions', [SearchController::class, 'suggestions'])->name('api.search.suggestions');
    Route::get('/filter-options', [SearchController::class, 'filterOptions'])->name('api.search.filter-options');
});
