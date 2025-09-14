<?php

namespace App\Traits;

trait Searchable
{
  /**
   * Apply search filters to query
   */
  protected function applySearchFilter($query, string $search, array $searchFields = [])
  {
    if (empty($search) || empty($searchFields)) {
      return $query;
    }

    return $query->where(function ($q) use ($search, $searchFields) {
      foreach ($searchFields as $field) {
        if (str_contains($field, '.')) {
          // Relationship field
          [$relation, $column] = explode('.', $field, 2);
          $q->orWhereHas($relation, function ($relationQuery) use ($search, $column) {
            $relationQuery->where($column, 'like', "%{$search}%");
          });
        } else {
          // Direct field
          $q->orWhere($field, 'like', "%{$search}%");
        }
      }
    });
  }

  /**
   * Apply sorting to query
   */
  protected function applySorting($query, string $sortBy = 'created_at', string $sortOrder = 'desc')
  {
    $allowedSorts = $this->getAllowedSorts() ?? ['created_at', 'updated_at'];

    if (!in_array($sortBy, $allowedSorts)) {
      $sortBy = 'created_at';
    }

    if (!in_array(strtolower($sortOrder), ['asc', 'desc'])) {
      $sortOrder = 'desc';
    }

    return $query->orderBy($sortBy, $sortOrder);
  }

  /**
   * Get basic search suggestions
   */
  protected function getBasicSuggestions(string $model, string $field, string $query, int $limit = 5): array
  {
    return $model::where($field, 'like', "%{$query}%")
      ->pluck($field)
      ->take($limit)
      ->toArray();
  }

  /**
   * Override this method in each service to define allowed sort fields
   */
  protected function getAllowedSorts(): array
  {
    return ['created_at', 'updated_at'];
  }
}
