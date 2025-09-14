<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PharmacologyType extends Model
{
    /** @use HasFactory<\Database\Factories\PharmacologyTypeFactory> */
    use HasFactory;

    protected $table = 'pharmacology_types';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'description',
    ];

    public function pharmacologyAspects(): HasMany
    {
        return $this->hasMany(PharmacologyAspect::class);
    }
}
