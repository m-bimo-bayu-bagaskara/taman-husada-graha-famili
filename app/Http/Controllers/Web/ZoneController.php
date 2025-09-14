<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Zone;
use App\Http\Requests\StoreZoneRequest;
use App\Http\Requests\UpdateZoneRequest;
use App\Services\ZoneService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class ZoneController extends Controller
{
    protected $zoneService;

    public function __construct(ZoneService $zoneService)
    {
        $this->zoneService = $zoneService;
    }

    public function index(Request $request)
    {
        $filters = $request->only([
            'search',
            'sort_by',
            'sort_order',
            'per_page',
            'page'
        ]);

        $filters['per_page'] = $filters['per_page'] ?? 15;
        $filters['sort_by'] = $filters['sort_by'] ?? 'created_at';
        $filters['sort_order'] = $filters['sort_order'] ?? 'desc';

        $zones = $this->zoneService->getPaginatedZones($filters);

        $filterOptions = $this->zoneService->getFilterOptions();

        return Inertia::render('Dashboard/Zones/Index', [
            'zones' => $zones,
            'filters' => $filters,
            'filterOptions' => $filterOptions,
            'searchStats' => [
                'total' => $zones->total(),
                'current_page' => $zones->currentPage(),
                'per_page' => $zones->perPage(),
                'has_filters' => !empty(array_filter($filters, function ($value, $key) {
                    return !in_array($key, ['per_page', 'page', 'sort_by', 'sort_order']) && !empty($value);
                }, ARRAY_FILTER_USE_BOTH))
            ]
        ]);
    }

    public function create()
    {
        return Inertia::render('Dashboard/Zones/Create');
    }

    public function store(StoreZoneRequest $request)
    {
        try {
            $this->zoneService->createZone($request->validated());
            return redirect()->route('zones.index')->with('success', 'Zone berhasil dibuat.');
        } catch (\Exception $e) {
            Log::error('Gagal membuat zona: ' . $e->getMessage());
            return back()->withErrors(['error' => 'Gagal membuat zona.']);
        }
    }

    public function show(Zone $zone)
    {
        $zone->load('plants');
        return Inertia::render('Dashboard/Zones/Show', ['zone' => $zone]);
    }

    public function edit(Zone $zone)
    {
        return Inertia::render('Dashboard/Zones/Edit', ['zone' => $zone]);
    }

    public function update(UpdateZoneRequest $request, Zone $zone)
    {
        try {
            $this->zoneService->updateZone($zone, $request->validated());
            return redirect()->route('zones.index')->with('success', 'Zone berhasil diperbarui.');
        } catch (\Exception $e) {
            Log::error('Gagal memperbarui zona: ' . $e->getMessage());
            return back()->withErrors(['error' => 'Gagal memperbarui zona.']);
        }
    }

    public function destroy(Zone $zone)
    {
        try {
            $this->zoneService->deleteZone($zone);
            return redirect()->route('zones.index')->with('success', 'Zone berhasil dihapus.');
        } catch (\Exception $e) {
            Log::error('Gagal menghapus zona: ' . $e->getMessage());
            return back()->withErrors(['error' => 'Gagal menghapus zona.']);
        }
    }
}
