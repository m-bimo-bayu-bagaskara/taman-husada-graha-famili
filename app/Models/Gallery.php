<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    //
    protected $table = "galleries";

    protected $fillable = [
        "plant_id",
        "image_url",
    ];

    public function image()
    {
        return $this->belongsTo(Plant::class);
    }
}
