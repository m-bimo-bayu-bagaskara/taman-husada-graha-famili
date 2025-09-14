<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tag extends Model
{
    //
    protected $table = "tags";

    protected $fillable = [
        "name",
        "slug",
        'description',
        "type",
    ];

    protected $casts = [
        'type' => 'string',
    ];

    /**
     * Get all taggables (polymorphic relation)
     */
    public function taggables()
    {
        return $this->hasMany(Taggable::class);
    }

    public function plants()
    {
        return $this->morphedByMany(Plant::class, 'taggable');
    }

    public function events()
    {
        return $this->morphedByMany(Event::class, 'taggable');
    }

    /**
     * Scope untuk filter berdasarkan type
     */
    public function scopeByType($query, string $type)
    {
        return $query->where('type', $type);
    }

    /**
     * Scope untuk tag yang memiliki plants
     */
    public function scopeWithPlants($query)
    {
        return $query->whereHas('plants');
    }

    /**
     * Scope untuk tag yang memiliki events
     */
    public function scopeWithEvents($query)
    {
        return $query->whereHas('events');
    }
}
