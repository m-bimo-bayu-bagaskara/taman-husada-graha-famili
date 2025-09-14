<?php

namespace App\Services;

use App\Models\Category;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

class CategoryService
{
  public function getAllCategories(): Collection
  {
    return Category::select('id', 'name', 'slug')->get();
  }

  public function getCategoryById(int $id): ?Category
  {
    return Category::find($id);
  }

  public function store(array $data): Category
  {
    return Category::create([
      'name' => $data['name'],
      'slug' => $this->generateSlug($data['name']),
      'description' => $data['description'] ?? null,
    ]);
  }

  /**
   * Helper untuk membuat slug.
   */
  private function generateSlug(string $title): string
  {
    return Str::slug($title);
  }
}
