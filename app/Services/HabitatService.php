<?php

namespace App\Services;

use App\Models\Habitat;
use App\Models\Plant;

class HabitatService
{
  public function getAllHabitats()
  {
    return Habitat::all();
  }

  public function getHabitatById(int $id): ?Habitat
  {
    return Habitat::find($id);
  }

  public function store(Plant $plant, array $data): Habitat
  {
    return $plant->habitats()->create($data);
  }

  public function update(Habitat $habitat, array $data): Habitat
  {
    $habitat->update($data);
    return $habitat;
  }

  public function destroy(Habitat $habitat): bool
  {
    return $habitat->delete();
  }
}
