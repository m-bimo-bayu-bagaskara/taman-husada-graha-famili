<?php

namespace App\Services;

use App\Models\PharmacologyType;
use App\Models\Plant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Collection;

class PharmacologyTypeService
{
  public function getAllPharmacologyTypes(): Collection
  {
    return PharmacologyType::select('name', 'description', 'id')
      ->get();
  }
  public function getPharmacologyTypeById(int $id): ?PharmacologyType
  {
    return PharmacologyType::find($id);
  }

  public function store(array $data): PharmacologyType
  {
    DB::beginTransaction();
    try {
      $pharmacologyType = PharmacologyType::create($data);
      DB::commit();
      return $pharmacologyType;
    } catch (\Exception $e) {
      Log::error('Error storing pharmacology type: ' . $e->getMessage(), [
        'request_data' => $data,
      ]);
      DB::rollBack();
      throw new \Exception('Error preparing data for pharmacology type: ' . $e->getMessage());
    }
  }

  public function update(PharmacologyType $pharmacologyType, array $data): PharmacologyType
  {
    $pharmacologyType->update($data);
    return $pharmacologyType;
  }

  public function deletePharmacologyType(PharmacologyType $pharmacologyType): bool
  {
    return $pharmacologyType->delete();
  }
}
