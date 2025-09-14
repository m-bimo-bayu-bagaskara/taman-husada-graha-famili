<?php

namespace App\Services;

use App\Models\CommonName;
use App\Models\Plant;
use Illuminate\Support\Collection;

class CommonNameService
{
  public function getAllCommonNames(): Collection
  {
    return CommonName::select('id', 'name', 'slug')->get();
  }

  public function getCommonNameById(int $id): ?CommonName
  {
    return CommonName::find($id);
  }

  public function store(Plant $plant, array $data): CommonName
  {
    return $plant->commonNames()->create([
      'name' => $data['name'],
      'location' => $data['location'] ?? null,
    ]);
  }

  public function update(int $id, array $data): ?CommonName
  {
    $commonName = CommonName::find($id);
    if ($commonName) {
      $commonName->update([
        'name' => $data['name'],
        'location' => $data['location'] ?? null,
      ]);
      return $commonName;
    }
    return null;
  }

  public function destroy(int $id): bool
  {
    $commonName = CommonName::find($id);
    if ($commonName) {
      return $commonName->delete();
    }
    return false;
  }
}
