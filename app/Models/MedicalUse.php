<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MedicalUse extends Model
{
    /** @use HasFactory<\Database\Factories\MedicalUseFactory> */
    use HasFactory;

    protected $fillable = [
        'plant_id',
        'name',
        'description',
    ];

    public function plant()
    {
        return $this->belongsTo(Plant::class);
    }
}
