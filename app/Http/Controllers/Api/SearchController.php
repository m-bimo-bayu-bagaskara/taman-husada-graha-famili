<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PlantService;
use App\Services\EventService;
use App\Services\ZoneService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class SearchController extends Controller
{
    protected $eventService;
    protected $plantService;
    protected $zoneService;

    public function __construct(
        EventService $eventService,
        PlantService $plantService,
        ZoneService $zoneService
    ) {
        $this->eventService = $eventService;
        $this->plantService = $plantService;
        $this->zoneService = $zoneService;
    }

    /**
     * Get search suggestions
     */
    public function suggestions(Request $request): JsonResponse
    {
        try {
            $query = $request->get('q', '');
            $type = $request->get('type', 'all');
            $limit = min($request->get('limit', 5), 10);

            if (strlen($query) < 2) {
                return response()->json([
                    'suggestions' => $this->getEmptySuggestions($type),
                    'query' => $query,
                    'type' => $type
                ]);
            }

            $suggestions = $this->fetchSuggestionsByType($type, $query, $limit);

            return response()->json([
                'suggestions' => $suggestions,
                'query' => $query,
                'type' => $type
            ]);
        } catch (\Exception $e) {
            Log::error('Search suggestions error: ' . $e->getMessage(), [
                'query' => $request->get('q'),
                'type' => $request->get('type'),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'error' => 'Failed to fetch suggestions',
                'message' => config('app.debug') ? $e->getMessage() : 'Internal server error',
                'suggestions' => $this->getEmptySuggestions($request->get('type', 'all'))
            ], 500);
        }
    }

    /**
     * Get filter options
     */
    public function filterOptions(Request $request): JsonResponse
    {
        try {
            $type = $request->get('type', 'plants');

            $options = match ($type) {
                'plants' => $this->plantService->getFilterOptions(),
                'events' => $this->eventService->getFilterOptions(),
                default => []
            };

            return response()->json([
                'filter_options' => $options,
                'type' => $type
            ]);
        } catch (\Exception $e) {
            Log::error('Filter options error: ' . $e->getMessage());

            return response()->json([
                'error' => 'Failed to fetch filter options',
                'message' => config('app.debug') ? $e->getMessage() : 'Internal server error',
                'filter_options' => []
            ], 500);
        }
    }

    /**
     * Fetch suggestions based on type
     */
    private function fetchSuggestionsByType(string $type, string $query, int $limit): array
    {
        switch ($type) {
            case 'events':
                return $this->eventService->getSearchSuggestions($query, $limit);

            case 'plants':
                return $this->plantService->getSearchSuggestions($query, $limit);
            case 'zones':
                return [
                    'zones' => $this->zoneService->getSearchSuggestions($query, $limit),
                ];
            case 'all':
            default:
                return [
                    'events' => $this->eventService->getSearchSuggestions($query, $limit),
                    'plants' => $this->plantService->getSearchSuggestions($query, $limit),
                    'zones' => $this->zoneService->getSearchSuggestions($query, $limit),
                ];
        }
    }

    /**
     * Get empty suggestions structure
     */
    private function getEmptySuggestions(string $type): array
    {
        switch ($type) {
            case 'events':
                return [
                    'events' => [],
                    'categories' => [],
                    'tags' => [],
                    'authors' => [],
                ];

            case 'plants':
                return [
                    'plants' => [],
                    'scientific_names' => [],
                    'zones' => [],
                    'tags' => [],
                ];

            case 'all':
            default:
                return [
                    'events' => [
                        'events' => [],
                        'categories' => [],
                        'tags' => [],
                        'authors' => [],
                    ],
                    'plants' => [
                        'plants' => [],
                        'scientific_names' => [],
                        'zones' => [],
                        'tags' => [],
                    ]
                ];
        }
    }
}
