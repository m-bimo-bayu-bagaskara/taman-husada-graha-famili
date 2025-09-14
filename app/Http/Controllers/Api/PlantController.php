<?php

namespace App\Http\Controllers\Api;

use App\Services\PlantService;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Log;

class PlantController extends Controller
{
    protected $plantService;

    public function __construct(
        PlantService $plantService,

    ) {
        $this->plantService = $plantService;
    }

    /**
     * Get plants with pagination for load more functionality
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'per_page' => 'integer|min:1|max:50',
                'page' => 'integer|min:1',
                'search' => 'string|max:255',
                'zone' => 'array',
                'zone.*' => 'integer|exists:zones,id',
                'tags' => 'array',
                'tags.*' => 'integer|exists:tags,id',
                'species' => 'array',
                'species.*' => 'integer|exists:species,id',
                'kingdom' => 'integer|exists:kingdoms,id',
                'family' => 'integer|exists:families,id',
                'genus' => 'integer|exists:genera,id',
                'chemical_compounds' => 'string|max:255',
                'sort_by' => 'string|in:name,scientific_name,created_at,updated_at',
                'sort_order' => 'string|in:asc,desc',
            ]);

            $filters = [
                'per_page' => $validated['per_page'] ?? 15,
                'search' => $validated['search'] ?? null,
                'zone' => $validated['zone'] ?? null,
                'tags' => $validated['tags'] ?? null,
                'species' => $validated['species'] ?? null,
                'kingdom' => $validated['kingdom'] ?? null,
                'family' => $validated['family'] ?? null,
                'genus' => $validated['genus'] ?? null,
                'chemical_compounds' => $validated['chemical_compounds'] ?? null,
                'sort_by' => $validated['sort_by'] ?? 'created_at',
                'sort_order' => $validated['sort_order'] ?? 'desc',
            ];

            $filters = array_filter($filters, function ($value) {
                return $value !== null && $value !== '';
            });

            $plants = $this->plantService->getPaginatedPlants($filters);


            $response = [
                'success' => true,
                'data' => $plants->items(),
                'pagination' => [
                    'current_page' => $plants->currentPage(),
                    'last_page' => $plants->lastPage(),
                    'per_page' => $plants->perPage(),
                    'total' => $plants->total(),
                    'has_more' => $plants->hasMorePages(),
                    'from' => $plants->firstItem(),
                    'to' => $plants->lastItem(),
                ],
                'filters' => $filters,
                'meta' => [
                    'total_results' => $plants->total(),
                    'search_term' => $validated['search'] ?? null,
                    'active_filters_count' => count(array_filter($filters, function ($value, $key) {
                        return !in_array($key, ['per_page', 'sort_by', 'sort_order']) &&
                            $value !== null && $value !== '';
                    }, ARRAY_FILTER_USE_BOTH))
                ]
            ];

            return response()->json(data: $response);
        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            Log::error('API Plants Error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memuat data tanaman',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Get initial plants data (untuk initial load tanpa filter)
     */
    public function initial(Request $request): JsonResponse
    {
        try {
            $limit = $request->get('limit', 15);

            $plants = $this->plantService->getLatestPlants($limit);

            return response()->json([
                'success' => true,
                'data' => $plants,
                'total' => $plants->count()
            ]);
        } catch (\Exception $e) {
            Log::error('API Initial Plants Error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memuat data awal tanaman',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Get filter options for frontend
     */
    public function filterOptions(): JsonResponse
    {
        try {
            $options = $this->plantService->getFilterOptions();

            return response()->json([
                'success' => true,
                'data' => $options
            ]);
        } catch (\Exception $e) {
            Log::error('Filter Options Error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memuat opsi filter'
            ], 500);
        }
    }
}
