<?php

namespace App\Services;

use App\Models\MedicalUse;
use App\Models\Plant;

class MedicalUseService
{
  public function getAllMedicalUses()
  {
    return MedicalUse::all();
  }

  public function getMedicalUseByID(int $id): ?MedicalUse
  {
    return MedicalUse::find($id);
  }

  public function store(Plant $plant, array $data): MedicalUse
  {
    return $plant->medicalUses()->create($data);
  }

  public function update(int $medicalUseId, array $data): MedicalUse
  {
    $medicalUse = $this->getMedicalUseByID($medicalUseId);
    if (!$medicalUse) {
      throw new \Exception('Medical use not found.');
    }
    $medicalUse->update($data);
    return $medicalUse;
  }

  public function destroy(int $medicalUseId): bool
  {
    $medicalUse = $this->getMedicalUseByID($medicalUseId);
    if (!$medicalUse) {
      throw new \Exception('Medical use not found.');
    }
    return $medicalUse->delete();
  }
}
