<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pharmacology_aspects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('plant_id')->constrained()->cascadeOnDelete();
            $table->foreignId('pharmacology_type_id')->constrained('pharmacology_types')->cascadeOnDelete();
            $table->text('description')->nullable();
            $table->unique(['plant_id', 'pharmacology_type_id'], 'unique_plant_pharmacology_type');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pharmacology_aspects');
    }
};
