<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TaxonomyResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'phylums' => TaxonomyResource::collection($this->whenLoaded('phylums')),
            'classes' => TaxonomyResource::collection($this->whenLoaded('classes')),
            'orders' => TaxonomyResource::collection($this->whenLoaded('orders')),
            'families' => TaxonomyResource::collection($this->whenLoaded('families')),
            'genera' => TaxonomyResource::collection($this->whenLoaded('genera')),
            'species' => TaxonomyResource::collection($this->whenLoaded('species')),
        ];
    }
}
