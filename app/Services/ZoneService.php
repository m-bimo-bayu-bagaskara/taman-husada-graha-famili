<?php

namespace App\Services;

use App\Models\Zone;
use App\Traits\Searchable;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Pagination\LengthAwarePaginator;

class ZoneService
{
  use Searchable;
  /**
   * Mengambil semua zona.
   *
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function getAllZones(array $relations = []): \Illuminate\Database\Eloquent\Collection
  {
    return Zone::with($relations)->select('id', 'name', 'slug')->get();
  }

  public function getZoneBySlug(string $slug): ?Zone
  {
    return Zone::where('slug', $slug)->first();
  }

  /**
   * Mengambil daftar zona dengan filter dan paginasi.
   *
   * @param array $filters
   * @return \Illuminate\Pagination\LengthAwarePaginator
   */
  public function getPaginatedZones(array $filters = []): LengthAwarePaginator
  {
    $query = Zone::query();

    if (!empty($filters['search'])) {
      $searchFields = [
        'name',
        'description',
      ];
      $this->applySearchFilter($query, $filters['search'], $searchFields);
    }

    $this->applySorting(
      $query,
      $filters['sort_by'] ?? 'created_at',
      $filters['sort_order'] ?? 'desc'
    );

    // Pagination
    $perPage = $filters['per_page'] ?? 15;
    $perPage = min($perPage, 50);
    return $query->paginate($perPage)->withQueryString();
  }

  /**
   * Membuat zona baru.
   *
   * @param array $data Data yang sudah divalidasi.
   * @return \App\Models\Zone
   * @throws \Exception
   */
  public function createZone(array $data): Zone
  {
    // DB::transaction memastikan semua query berhasil atau tidak sama sekali.
    return DB::transaction(function () use ($data) {
      return Zone::create([
        'name' => $data['name'],
        'slug' => $this->generateSlug($data['name']),
        'description' => $data['description'] ?? null,
      ]);
    });
  }

  /**
   * Memperbarui data zona.
   *
   * @param \App\Models\Zone $zone
   * @param array $data
   * @return \App\Models\Zone
   */
  public function updateZone(Zone $zone, array $data): Zone
  {
    return DB::transaction(function () use ($zone, $data) {
      $zone->update([
        'name' => $data['name'],
        'slug' => $this->generateSlug($data['name']),
        'description' => $data['description'] ?? null,
      ]);
      return $zone;
    });
  }

  /**
   * Menghapus zona.
   *
   * @param \App\Models\Zone $zone
   * @return void
   */
  public function deleteZone(Zone $zone): void
  {
    DB::transaction(function () use ($zone) {
      $zone->delete();
    });
  }

  /**
   * Helper untuk membuat slug.
   */
  private function generateSlug(string $name): string
  {
    return Str::slug($name, '-');
  }

  /**
   * Get filter options for frontend
   */
  public function getFilterOptions(): array
  {
    return [
      'sort_options' => [
        ['value' => 'name', 'label' => 'Name'],
        ['value' => 'description', 'label' => 'Description'],
        ['value' => 'created_at', 'label' => 'Created Date'],
        ['value' => 'updated_at', 'label' => 'Updated Date'],
      ],
    ];
  }

  /**
   * Get search suggestions untuk plants
   */
  public function getSearchSuggestions(string $query, int $limit = 5): array
  {
    if (strlen($query) < 2) {
      return [
        'zones' => [],
        'descriptions' => [],
      ];
    }

    return [
      'zones' => $this->getBasicSuggestions(Zone::class, 'name', $query, $limit),
      'descriptions' => $this->getBasicSuggestions(Zone::class, 'description', $query, $limit),
    ];
  }
}
