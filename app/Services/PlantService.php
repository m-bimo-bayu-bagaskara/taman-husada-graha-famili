<?php

namespace App\Services;

use App\Models\Family;
use App\Models\Genus;
use App\Models\Plant;
use App\Models\Kingdom;
use App\Models\Phylum;
use App\Models\Order;
use App\Models\PlantClass;
use App\Models\Species;
use App\Services\TagService;
use App\Traits\Searchable;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Encoding\Encoding;
use Endroid\QrCode\ErrorCorrectionLevel;
use Endroid\QrCode\RoundBlockSizeMode;
use Endroid\QrCode\Writer\PngWriter;

class PlantService
{
  use Searchable;

  protected $tagService;

  public function __construct(TagService $tagService)
  {
    $this->tagService = $tagService;
  }

  private $defaultRelations = [
    'species.genus.family.order.class.phylum.kingdom',
    'zone',
    'tags',
  ];

  /**
   * Get allowed sort fields for plants
   */
  protected function getAllowedSorts(): array
  {
    return ['name', 'scientific_name', 'created_at', 'updated_at'];
  }

  /**
   * Mengambil semua tanaman dengan relasi yang diperlukan.
   */
  public function getAllPlants(int $limit = 10, array $relations = []): Collection
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)->latest()->take($limit)->get();
  }

  /**
   * Mengambil tanaman berdasarkan slug.
   */
  public function getPlantsBySlug(string $slug, array $relations = []): ?Plant
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->where('slug', $slug)
      ->first();
  }

  /**
   * Mengambil tanaman berdasarkan QR UUID.
   */
  public function getPlantByQrUuid(string $qrUuid, array $relations = []): ?Plant
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->where('qr_uuid', $qrUuid)
      ->first();
  }

  /**
   * Mengambil tanaman berdasarkan ID.
   */
  public function getPlantById(int $id, array $relations = []): ?Plant
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->where('id', $id)
      ->first();
  }

  /**
   * Mengambil tanaman berdasarkan zona.
   */
  public function getPlantsByZone(int $zoneId, array $relations = []): Collection
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->where('zone_id', $zoneId)
      ->latest()
      ->get();
  }

  /**
   * Mengambil tanaman berdasarkan tag slug.
   */
  public function getPlantsByTag(string $tagSlug, array $relations = []): Collection
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->whereHas('tags', function ($query) use ($tagSlug) {
        $query->where('slug', $tagSlug);
      })
      ->latest()
      ->get();
  }

  /**
   * Mengambil tanaman terbaru.
   */
  public function getLatestPlants(int $limit = 3, array $relations = []): Collection
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::with($relations)
      ->latest()
      ->take($limit)
      ->get();
  }

  /**
   * Mengambil tanaman yang paling banyak dikomentari.
   */
  public function getFeaturedPlants(int $limit = 3, array $relations = []): Collection
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    return Plant::withCount('comments')
      ->orderBy('comments_count', 'desc')
      ->with($relations)
      ->take($limit)
      ->get();
  }

  /**
   * Mengambil daftar tanaman dengan filter dan paginasi yang ditingkatkan.
   */
  public function getPaginatedPlants(array $filters = [], array $relations = []): LengthAwarePaginator
  {
    $relations = !empty($relations) ? $relations : $this->defaultRelations;

    $query = Plant::with($relations);

    // Search filter using Searchable trait
    if (!empty($filters['search'])) {
      $searchFields = [
        'name',
        'scientific_name',
        'description',
        'distribution',
        'habitat_description',
        'cultivation_info',
        'chemical_compounds',
        'species.name',
        'zone.name',
        'tags.name'
      ];
      $this->applySearchFilter($query, $filters['search'], $searchFields);
    }

    // Zone filter
    if (!empty($filters['zone'])) {
      if (is_array($filters['zone'])) {
        $query->whereIn('zone_id', $filters['zone']);
      } else {
        $query->where('zone_id', $filters['zone']);
      }
    }

    // Tags filter
    if (!empty($filters['tags'])) {
      $tagIds = is_array($filters['tags']) ? $filters['tags'] : [$filters['tags']];
      $query->whereHas('tags', function ($tagQuery) use ($tagIds) {
        $tagQuery->whereIn('tags.id', $tagIds);
      });
    }

    // Species filter
    if (!empty($filters['species'])) {
      if (is_array($filters['species'])) {
        $query->whereIn('species_id', $filters['species']);
      } else {
        $query->where('species_id', $filters['species']);
      }
    }

    // Taxonomy filters
    if (!empty($filters['kingdom'])) {
      $query->whereHas('species.genus.family.order.class.phylum.kingdom', function ($q) use ($filters) {
        $q->where('id', $filters['kingdom']);
      });
    }

    if (!empty($filters['family'])) {
      $query->whereHas('species.genus.family', function ($q) use ($filters) {
        $q->where('id', $filters['family']);
      });
    }

    if (!empty($filters['genus'])) {
      $query->whereHas('species.genus', function ($q) use ($filters) {
        $q->where('id', $filters['genus']);
      });
    }

    // Chemical compounds filter
    if (!empty($filters['chemical_compounds'])) {
      $query->where('chemical_compounds', 'like', "%{$filters['chemical_compounds']}%");
    }

    // Apply sorting using Searchable trait
    $this->applySorting(
      $query,
      $filters['sort_by'] ?? 'created_at',
      $filters['sort_order'] ?? 'desc'
    );

    // Pagination
    $perPage = $filters['per_page'] ?? 15;
    $perPage = min($perPage, 50); // Limit max items per page

    return $query->paginate($perPage)->withQueryString();
  }

  /**
   * Menyimpan data tanaman baru.
   */
  public function store(array $data, ?UploadedFile $thumbnaillFile): Plant
  {
    DB::beginTransaction();
    try {
      // 1. Sync tags
      $allTagIds = $this->tagService->syncTags(
        $data['existing_tags'] ?? [],
        $data['new_tags'] ?? [],
        'plant'
      );

      // 2. Sync taxonomy
      $species = $this->syncTaxonomy($data);

      // 3. Handle thumbnail upload
      $slug = Str::slug($data['name']);
      $thumbnailName = $this->handleThumbnailUpload($thumbnaillFile, $slug);

      // 4. Create Plant
      $plant = Plant::create([
        'name' => $data['name'],
        'scientific_name' => $data['scientific_name'],
        'description' => $data['description'],
        'distribution' => $data['distribution'] ?? null,
        'habitat_description' => $data['habitat_description'] ?? null,
        'cultivation_info' => $data['cultivation_info'] ?? null,
        'zone_id' => $data['zone_id'] ?? null,
        'chemical_compounds' => $data['chemical_compounds'] ?? null,
        'thumbnail' => $thumbnailName,
        'slug' => $slug,
        'qr_uuid' => Str::uuid()->toString(),
        'species_id' => $species->id,
      ]);

      // 5. Sync tags relation
      $plant->tags()->sync($allTagIds);

      // 6. Generate QR Code
      $this->generateQrCode($plant);

      DB::commit();
      return $plant;
    } catch (\Exception $e) {
      DB::rollBack();
      Log::error('Error storing plant: ' . $e->getMessage(), [
        'exception' => $e,
        'data' => $data
      ]);
      throw new \Exception('Terjadi kesalahan saat menyimpan data tanaman: ' . $e->getMessage());
    }
  }

  /**
   * Update data tanaman berdasarkan ID.
   */
  public function update(int $id, array $data, ?UploadedFile $thumbnaillFile): Plant
  {
    $plant = $this->getPlantById($id);
    if (!$plant) {
      throw new \Exception('Tanaman tidak ditemukan.');
    }

    DB::beginTransaction();
    try {
      // 1. Sync tags
      $allTagIds = $this->tagService->syncTags(
        $data['existing_tags'] ?? [],
        $data['new_tags'] ?? [],
        'plant'
      );

      // 2. Sync taxonomy
      $species = $this->syncTaxonomy($data);

      // 3. Handle thumbnail upload
      $slug = Str::slug($data['name']);
      $thumbnailName = $this->handleThumbnailUpload(
        $thumbnaillFile,
        $slug,
        $plant->thumbnail,
        $data['remove_thumbnail'] ?? false
      );

      // 4. Update plant
      $plant->update([
        'name' => $data['name'],
        'scientific_name' => $data['scientific_name'],
        'description' => $data['description'],
        'distribution' => $data['distribution'] ?? $plant->distribution,
        'habitat_description' => $data['habitat_description'] ?? $plant->habitat_description,
        'cultivation_info' => $data['cultivation_info'] ?? $plant->cultivation_info,
        'zone_id' => $data['zone_id'] ?? $plant->zone_id,
        'chemical_compounds' => $data['chemical_compounds'] ?? $plant->chemical_compounds,
        'thumbnail' => $thumbnailName,
        'slug' => $slug,
        'species_id' => $species->id,
      ]);

      // 5. Sync tags relation
      $plant->tags()->sync($allTagIds);

      DB::commit();
      return $plant;
    } catch (\Exception $e) {
      DB::rollBack();
      Log::error('Error updating plant: ' . $e->getMessage(), [
        'exception' => $e,
        'plant_id' => $id,
        'data' => $data
      ]);
      throw new \Exception('Terjadi kesalahan saat memperbarui data tanaman: ' . $e->getMessage());
    }
  }

  /**
   * Menghapus tanaman berdasarkan ID.
   */
  public function destroy(int $id): bool
  {
    DB::beginTransaction();
    try {
      $plant = $this->getPlantById($id);
      if (!$plant) {
        throw new \Exception('Tanaman tidak ditemukan.');
      }

      // Delete thumbnail
      if ($plant->thumbnail) {
        Storage::disk('public')->delete('images/plants/' . $plant->thumbnail);
      }

      // Delete QR code image
      if ($plant->qr_image) {
        Storage::disk('public')->delete('images/plants/qr_codes/' . $plant->qr_image);
      }

      // Detach tags
      $plant->tags()->detach();

      // Delete plant
      $result = $plant->delete();

      DB::commit();
      return $result;
    } catch (\Exception $e) {
      DB::rollBack();
      Log::error('Error deleting plant: ' . $e->getMessage(), [
        'exception' => $e,
        'plant_id' => $id
      ]);
      throw new \Exception('Terjadi kesalahan saat menghapus data tanaman: ' . $e->getMessage());
    }
  }

  /**
   * Get search suggestions untuk plants
   */
  public function getSearchSuggestions(string $query, int $limit = 5): array
  {
    if (strlen($query) < 2) {
      return [
        'plants' => [],
        'scientific_names' => [],
        'zones' => [],
        'tags' => [],
      ];
    }

    return [
      'plants' => $this->getBasicSuggestions(Plant::class, 'name', $query, $limit),
      'scientific_names' => $this->getBasicSuggestions(Plant::class, 'scientific_name', $query, $limit),
      'zones' => DB::table('zones')
        ->where('name', 'like', "%{$query}%")
        ->pluck('name')
        ->take($limit)
        ->toArray(),
      'tags' => DB::table('tags')
        ->where('name', 'like', "%{$query}%")
        ->where('type', 'plant')
        ->pluck('name')
        ->take($limit)
        ->toArray(),
    ];
  }

  /**
   * Get filter options for frontend
   */
  public function getFilterOptions(): array
  {
    return [
      'zones' => DB::table('zones')
        ->select('id', 'name')
        ->orderBy('name')
        ->get(),
      'tags' => $this->tagService->getAllTags('plant'),
      'kingdoms' => DB::table('kingdoms')
        ->select('id', 'name')
        ->orderBy('name')
        ->get(),
      'families' => DB::table('families')
        ->select('id', 'name')
        ->orderBy('name')
        ->get(),
      'genera' => DB::table('genera')
        ->select('id', 'name')
        ->orderBy('name')
        ->get(),
      'species' => DB::table('species')
        ->select('id', 'name')
        ->orderBy('name')
        ->get(),
      'sort_options' => [
        ['value' => 'name', 'label' => 'Name'],
        ['value' => 'scientific_name', 'label' => 'Scientific Name'],
        ['value' => 'created_at', 'label' => 'Created Date'],
        ['value' => 'updated_at', 'label' => 'Updated Date'],
      ],
    ];
  }

  /**
   * Get plants statistics for dashboard
   */
  public function getPlantsStats(): array
  {
    return [
      'total_plants' => Plant::count(),
      'total_species' => Species::count(),
      'total_families' => Family::count(),
      'plants_by_zone' => DB::table('plants')
        ->join('zones', 'plants.zone_id', '=', 'zones.id')
        ->select('zones.name', DB::raw('count(*) as total'))
        ->groupBy('zones.id', 'zones.name')
        ->orderBy('total', 'desc')
        ->get(),
      'recent_plants' => $this->getLatestPlants(5, ['zone']),
    ];
  }

  // Private helper methods

  private function syncTaxonomy(array $data): Species
  {
    $kingdom = $this->getOrCreate(Kingdom::class, $data['kingdom']);
    $phylum = $this->getOrCreate(Phylum::class, $data['phylum'], 'kingdom_id', $kingdom->id);
    $class = $this->getOrCreate(PlantClass::class, $data['class'], 'phylum_id', $phylum->id);
    $order = $this->getOrCreate(Order::class, $data['order'], 'class_id', $class->id);
    $family = $this->getOrCreate(Family::class, $data['family'], 'order_id', $order->id);
    $genus = $this->getOrCreate(Genus::class, $data['genus'], 'family_id', $family->id);
    return $this->getOrCreate(Species::class, $data['species'], 'genus_id', $genus->id);
  }

  private function getOrCreate($model, $value, $parentKey = null, $parentId = null)
  {
    if (is_numeric($value)) {
      return $model::find($value);
    }

    $attributes = ['name' => $value];
    if ($parentKey && $parentId) {
      $attributes[$parentKey] = $parentId;
    }

    return $model::firstOrCreate($attributes);
  }

  private function handleThumbnailUpload(?UploadedFile $file, string $name, ?string $oldFile = null, bool $remove = false): ?string
  {
    $path = 'images/plants';

    if ($remove) {
      if ($oldFile) {
        Storage::disk('public')->delete("$path/$oldFile");
      }
      return null;
    }

    if ($file) {
      if ($oldFile) {
        Storage::disk('public')->delete("$path/$oldFile");
      }

      $fileName = $name . '_thumbnail_' . time() . '.' . $file->getClientOriginalExtension();
      $file->storeAs($path, $fileName, 'public');
      return $fileName;
    }

    return $oldFile;
  }

  private function generateQrCode(Plant $plant): void
  {
    try {
      $qrCodeData = route('plants.detail', $plant->qr_uuid);
      $qrCodeName = 'plant_' . $plant->qr_uuid . '.png';
      $path = public_path('storage/images/plants/qr_codes/');

      if (!file_exists($path)) {
        mkdir($path, 0755, true);
      }

      $builder = new Builder(
        writer: new PngWriter(),
        writerOptions: [],
        validateResult: false,
        data: $qrCodeData,
        encoding: new Encoding('UTF-8'),
        errorCorrectionLevel: ErrorCorrectionLevel::High,
        size: 200,
        margin: 10,
        roundBlockSizeMode: RoundBlockSizeMode::Margin
      );

      $result = $builder->build();
      $result->saveToFile($path . $qrCodeName);

      $plant->update(['qr_image' => $qrCodeName]);
    } catch (\Exception $e) {
      Log::error('Error generating QR code: ' . $e->getMessage(), [
        'plant_id' => $plant->id,
        'qr_uuid' => $plant->qr_uuid
      ]);
    }
  }
}
