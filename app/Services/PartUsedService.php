<?php

namespace App\Services;

use App\Models\PartUsed;
use App\Models\Plant;

class PartUsedService
{
  public function getAllPartsUsed()
  {
    return PartUsed::all();
  }

  public function getPartUsedById(int $id): ?PartUsed
  {
    return PartUsed::find($id);
  }

  public function store(Plant $plant, array $data): PartUsed
  {

    return $plant->partUseds()->create($data);
  }

  public function update(PartUsed $partUsed, array $data): PartUsed
  {
    $partUsed->update($data);
    return $partUsed;
  }

  public function destroy(PartUsed $partUsed): bool
  {
    return $partUsed->delete();
  }
}
