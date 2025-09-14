<?php

namespace App\Services;

use App\Models\Tag;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Str;

class TagService
{

  /**
   * Mengambil semua tag yang ada di database.
   *
   * @param string $type
   * @param array $relations
   * @param bool $withCount
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function getAllTags(string $type, array $relations = [], bool $withCount = true): Collection
  {
    $query = Tag::with($relations)->select('id', 'name', 'slug', 'type');

    if ($type) {
      $query->where('type', $type);
    }

    // Add withCount based on tag type
    if ($withCount) {
      if ($type === 'plant') {
        $query->withCount([
          'taggables as plants_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Plant');
          }
        ]);
      } elseif ($type === 'event') {
        $query->withCount([
          'taggables as events_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Event');
          }
        ]);
      } else {
        // If no specific type, count both
        $query->withCount([
          'taggables as plants_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Plant');
          },
          'taggables as events_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Event');
          }
        ]);
      }
    }

    return $query->orderBy('name', 'asc')->get();
  }

  /**
   * Mengambil tag berdasarkan slug.
   *
   * @param string $type
   * @param string $slug
   * @param array $relations
   * @param bool $withCount
   * @return \App\Models\Tag|null
   */
  public function getTagBySlug(string $type, string $slug, array $relations = [], bool $withCount = false): ?Tag
  {
    $query = Tag::with($relations)->where('slug', $slug);

    if ($type) {
      $query->where('type', $type);
    }

    // Add withCount if requested
    if ($withCount) {
      if ($type === 'plant') {
        $query->withCount([
          'taggables as plants_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Plant');
          }
        ]);
      } elseif ($type === 'event') {
        $query->withCount([
          'taggables as events_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Event');
          }
        ]);
      } else {
        $query->withCount([
          'taggables as plants_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Plant');
          },
          'taggables as events_count' => function ($query) {
            $query->where('taggable_type', 'App\\Models\\Event');
          }
        ]);
      }
    }

    return $query->first();
  }

  /**
   * Mengambil tag populer berdasarkan jumlah penggunaan
   *
   * @param string $type
   * @param int $limit
   * @param array $relations
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function getPopularTags(string $type, int $limit = 10, array $relations = []): Collection
  {
    $query = Tag::with($relations)->select('id', 'name', 'slug', 'type');

    if ($type) {
      $query->where('type', $type);
    }

    if ($type === 'plant') {
      $query->withCount([
        'taggables as plants_count' => function ($query) {
          $query->where('taggable_type', 'App\\Models\\Plant');
        }
      ])->having('plants_count', '>', 0)
        ->orderBy('plants_count', 'desc');
    } elseif ($type === 'event') {
      $query->withCount([
        'taggables as events_count' => function ($query) {
          $query->where('taggable_type', 'App\\Models\\Event');
        }
      ])->having('events_count', '>', 0)
        ->orderBy('events_count', 'desc');
    } else {
      $query->withCount([
        'taggables as total_count'
      ])->having('total_count', '>', 0)
        ->orderBy('total_count', 'desc');
    }

    return $query->limit($limit)->get();
  }

  /**
   * Menerima daftar ID tag yang sudah ada dan nama tag baru,
   * lalu mengembalikan array gabungan dari semua ID tag.
   *
   * @param array $existingTagIds
   * @param array $newTagNames
   * @param string $type
   * @return array
   */
  public function syncTags(array $existingTagIds = [], array $newTagNames = [], string $type): array
  {
    $newTagIds = [];
    foreach ($newTagNames as $name) {
      if (!empty($name)) {
        $tag = Tag::firstOrCreate(
          ['slug' => $this->generateSlug($name), 'type' => $type],
          [
            'name' => $name,
            'type' => $type
          ]
        );
        $newTagIds[] = $tag->id;
      }
    }

    return array_merge($existingTagIds, $newTagIds);
  }
  /**
   * Mencari tag berdasarkan nama atau slug
   *
   * @param string $search
   * @param string|null $type
   * @param int $limit
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function searchTags(string $search, ?string $type = null, int $limit = 10): Collection
  {
    $query = Tag::select('id', 'name', 'slug', 'type')
      ->where(function ($q) use ($search) {
        $q->where('name', 'like', "%{$search}%")
          ->orWhere('slug', 'like', "%{$search}%");
      });

    if ($type) {
      $query->where('type', $type);
    }

    return $query->limit($limit)->orderBy('name', 'asc')->get();
  }
  /**
   * Helper untuk membuat slug.
   */
  private function generateSlug(string $name): string
  {
    return Str::slug($name);
  }
}
