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
        Schema::create('plants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('zone_id')->constrained()->onDelete('cascade');
            $table->foreignId('species_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('scientific_name')->nullable();
            $table->text('distribution')->nullable();
            $table->text('habitat_description')->nullable();
            $table->text('cultivation_info')->nullable();
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->text('chemical_compounds')->nullable();
            $table->string('qr_image')->nullable();
            $table->string('thumbnail')->nullable();
            $table->uuid('qr_uuid')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plants');
    }
};
