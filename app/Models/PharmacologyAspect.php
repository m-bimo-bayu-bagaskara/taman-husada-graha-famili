<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PharmacologyAspect extends Model
{
    /** @use HasFactory<\Database\Factories\PharmacologyAspectFactory> */
    use HasFactory;

    protected $table = 'pharmacology_aspects';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */

    protected $fillable = [
        'description',
        'plant_id',
        'pharmacology_type_id',
    ];

    /**
     * Get the plant that owns the pharmacology aspect.
     */
    public function plant(): BelongsTo
    {
        return $this->belongsTo(Plant::class);
    }

    /**
     * Get the pharmacology type associated with the aspect.
     */
    public function pharmacologyType(): BelongsTo
    {
        return $this->belongsTo(PharmacologyType::class);
    }
}
