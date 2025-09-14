<?php

namespace App\Services;

use App\Models\PharmacologyAspect;
use App\Models\Plant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Collection;

class PharmacologyAspectService
{
  protected $pharmacologyTypeService;
  public function __construct(PharmacologyTypeService $pharmacologyTypeService)
  {
    $this->pharmacologyTypeService = $pharmacologyTypeService;
  }
  public function getAllPharmacologyAspects(): Collection
  {
    return PharmacologyAspect::all();
  }
  public function getPharmacologyAspectById(int $id): ?PharmacologyAspect
  {
    return PharmacologyAspect::find($id);
  }

  public function store(Plant $plant, array $data)
  {
    DB::beginTransaction();
    try {
      if ($data['new_pharmacology_type']) {
        $pharmacologyTypeId = $this->pharmacologyTypeService->store([
          'name' => $data['new_pharmacology_type'],
          'description' => $data['pharmacology_type_description'] ?? '',
        ])->id;
      } else {
        $pharmacologyTypeId = $data['pharmacology_type_id'] ?? null;
      }

      $plant->pharmacologyAspects()->create([
        'pharmacology_type_id' => $pharmacologyTypeId,
        'description' => $data['description'] ?? '',
      ]);

      DB::commit();
    } catch (\Exception $e) {
      Log::error('Error storing pharmacology aspect: ' . $e->getMessage(), [
        'plant_id' => $plant->id,
        'request_data' => $data,
      ]);
      DB::rollBack();
      throw new \Exception('Error preparing data for pharmacology aspect: ' . $e->getMessage());
    }
  }

  public function update(PharmacologyAspect $pharmacologyAspect, array $data): PharmacologyAspect
  {
    if ($data['new_pharmacology_type']) {
      $pharmacologyTypeId = $this->pharmacologyTypeService->store([
        'name' => $data['new_pharmacology_type'],
        'description' => $data['pharmacology_type_description'] ?? '',
      ])->id;
    } else {
      $pharmacologyTypeId = $data['pharmacology_type_id'] ?? null;
    }
    $pharmacologyAspect->update([
      'pharmacology_type_id' => $pharmacologyTypeId,
      'description' => $data['description'] ?? '',
    ]);
    return $pharmacologyAspect;
  }

  public function destroy(PharmacologyAspect $pharmacologyAspect): bool
  {
    return $pharmacologyAspect->delete();
  }
}
