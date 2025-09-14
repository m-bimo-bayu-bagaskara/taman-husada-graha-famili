<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Habitat extends Model
{
    /** @use HasFactory<\Database\Factories\HabitatFactory> */
    use HasFactory;

    protected $table = 'habitats';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'plant_id',
        'name',
        'description',
    ];

    /**
     * Get the plants for the habitat.
     */
    public function plant()
    {
        return $this->belongsTo(Plant::class);
    }
}
