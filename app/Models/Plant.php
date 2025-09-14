<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Plant extends Model
{
    /** @use HasFactory<\Database\Factories\PlantFactory> */
    use HasFactory;

    protected $table = 'plants';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'scientific_name',
        'description',
        'distribution',
        'habitat_description',
        'cultivation_info',
        'chemical_compounds',
        'qr_image',
        'qr_uuid',
        'slug',
        'thumbnail',
        'species_id',
        'zone_id',
    ];
    protected $with = ['tags'];

    /**
     * Get the comments for the plant.
     */
    public function comments()
    {
        return $this->morphMany(Comment::class, 'commentable');
    }

    /**
     * Get the common names for the plant.
     */
    public function commonNames(): HasMany
    {
        return $this->hasMany(CommonName::class);
    }

    /**
     * Get the galleries for the plant.
     */
    public function galleries(): HasMany
    {
        return $this->hasMany(Gallery::class);
    }

    /**
     * Get the medical uses for the plant.
     */
    public function medicalUses(): HasMany
    {
        return $this->hasMany(MedicalUse::class);
    }

    /**
     * Get the part used for the plant.
     */
    public function partUseds(): HasMany
    {
        return $this->hasMany(PartUsed::class);
    }

    /**
     * Get the pharmacology aspect for the plant.
     */
    public function pharmacologyAspects(): HasMany
    {
        return $this->hasMany(PharmacologyAspect::class);
    }

    /**
     * Get the species that the plant belongs to.
     */
    public function species(): BelongsTo
    {
        return $this->belongsTo(Species::class);
    }

    /**
     * Get the habitats for the plant.
     */
    public function habitats(): HasMany
    {
        return $this->hasMany(Habitat::class);
    }

    /**
     * Get the genus that the plant belongs to.
     */
    public function genus(): BelongsTo
    {
        return $this->species->genus();
    }

    /**
     * Get the family that the plant belongs to.
     */
    public function family(): BelongsTo
    {
        return $this->genus->family();
    }

    public function order(): BelongsTo
    {
        return $this->family->order();
    }

    /**
     * Get the class that the plant belongs to.
     */
    public function class(): BelongsTo
    {
        return $this->order->class();
    }

    /**
     * Get the phylum that the plant belongs to.
     */
    public function phylum(): BelongsTo
    {
        return $this->class->phylum();
    }

    /**
     * Get the kingdom that the plant belongs to.
     */
    public function kingdom(): BelongsTo
    {
        return $this->phylum->kingdom();
    }

    /**
     * Get the tags associated with the plant.
     */
    public function tags(): BelongsToMany
    {
        return $this->morphToMany(Tag::class, 'taggable');
    }

    /**
     * Get the zone that the plant belongs to.
     */
    public function zone()
    {
        return $this->belongsTo(Zone::class);
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}
