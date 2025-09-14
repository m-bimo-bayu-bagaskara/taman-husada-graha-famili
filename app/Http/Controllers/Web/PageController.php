<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Tag;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Services\CategoryService;
use App\Services\EventService;
use App\Services\PlantService;
use App\Services\TagService;
use App\Services\ZoneService;
use Inertia\Inertia;

class PageController extends Controller
{
    //
    protected $zoneService;
    protected $plantService;
    protected $eventService;
    protected $categoryService;
    protected $tagService;

    public function __construct(
        ZoneService $zoneService,
        PlantService $plantService,
        EventService $eventService,
        CategoryService $categoryService,
        TagService $tagService
    ) {
        $this->zoneService = $zoneService;
        $this->plantService = $plantService;
        $this->eventService = $eventService;
        $this->categoryService = $categoryService;
        $this->tagService = $tagService;
    }

    public function home()
    {
        $user = Auth::user();
        $events = $this->eventService->getLatestEvents(3, [
            'user',
            'comments.user'
        ]);
        $plants = $this->plantService->getLatestPlants(3);
        $zones = $this->zoneService->getAllZones();
        $tagPlants = $this->tagService->getAllTags('plant', [], true);
        $tagEvents = $this->tagService->getAllTags('event', [], true);


        return Inertia::render('Home/Index', [
            'user' => $user,
            'tagPlants' => $tagPlants,
            'tagEvents' => $tagEvents,
            'events' => $events,
            'plants' => $plants,
            'zones' => $zones,
        ]);
    }

    public function about()
    {
        $user = Auth::user();
        $zones = $this->zoneService->getAllZones();
        return Inertia::render('About/Index', [
            'user' => $user,
            'zones' => $zones
        ]);
    }

    /**
     * Public events page with search and filter
     */
    public function events(Request $request)
    {
        $user = Auth::user();
        $filters = $request->only([
            'search',
            'category',
            'tags',
            'status',
            'sort_by',
            'sort_order',
            'per_page',
        ]);

        $filters['per_page'] = $filters['per_page'] ?? 12;
        $filters['sort_by'] = $filters['sort_by'] ?? 'date';
        $filters['sort_order'] = $filters['sort_order'] ?? 'desc';
        $filters['status'] = $filters['status'] ?? 'all'; // all, upcoming, past

        // Get filtered events
        $allEvents = $this->eventService->getPublicEvents($filters, [
            'user:id,name',
            'category:id,name',
            'tags:id,name',
            'comments.user:id,name'
        ]);

        // Get upcoming events (separate from filters)
        $upcomingEvents = $this->eventService->getUpcomingEvents(3, [
            'user:id,name',
            'category:id,name',
            'tags:id,name',
            'comments.user:id,name'
        ]);

        // Get filter options
        $filterOptions = $this->eventService->getPublicFilterOptions();

        $categories = $this->categoryService->getAllCategories();
        $zones = $this->zoneService->getAllZones();

        return Inertia::render('Events/Index', [
            'allEvents' => $allEvents,
            'upcomingEvents' => $upcomingEvents,
            'categories' => $categories,
            'filterOptions' => $filterOptions,
            'filters' => $filters,
            'searchStats' => [
                'total' => count($allEvents),
                'has_filters' => !empty(array_filter($filters, function ($value, $key) {
                    return !in_array($key, ['per_page', 'sort_by', 'sort_order']) && !empty($value);
                }, ARRAY_FILTER_USE_BOTH))
            ],
            'user' => $user,
            'zones' => $zones,
        ]);
    }

    public function eventDetail(String $slug)
    {
        $event = $this->eventService->getEventBySlug($slug, [
            'user',
            'comments.user',
            'category',
            'tags'
        ]);

        $zones = $this->zoneService->getAllZones();
        $user = Auth::user();
        return Inertia::render('Events/Show', [
            'user' => $user,
            'event' => $event,
            'zones' => $zones,
        ]);
    }

    public function plants()
    {
        $user = Auth::user();
        $featuredPlants = $this->plantService->getFeaturedPlants(6);
        $allPlants = $this->plantService->getAllPlants(12);
        $zones = $this->zoneService->getAllZones();

        return Inertia::render('Plants/Index', [
            'allPlants' => $allPlants,
            'featuredPlants' => $featuredPlants,
            'user' => $user,
            'zones' => $zones,
        ]);
    }

    public function plantDetail(String $qrUuid)
    {
        $plant = $this->plantService->getPlantByQrUuid($qrUuid, [
            'comments',
            'commonNames',
            'comments.user',
            'galleries',
            'habitats',
            'medicalUses',
            'partUseds',
            'pharmacologyAspects',
            'pharmacologyAspects.pharmacologyType',
            'species.genus.family.order.class.phylum.kingdom',
            'tags',
            'zone',
        ]);

        $zones =  $this->zoneService->getAllZones();

        $user = Auth::user();
        return Inertia::render('Plants/Show', [
            'plant' => $plant,
            'user' => $user,
            'zones' => $zones,
        ]);
    }


    public function zones()
    {
        $zones =  $this->zoneService->getAllZones(['plants']);
        $user = Auth::user();

        return Inertia::render('Zones/Index', [
            'zones' => $zones,
            'user' => $user,
        ]);
    }

    public function zoneDetail(String $slug)
    {
        $zone = $this->zoneService->getZoneBySlug($slug);

        if (!$zone) {
            abort(404);
        }

        $plants = $this->plantService->getPlantsByZone(
            $zone->id,
            [
                'species',
                'zone',
                'tags'
            ]
        );
        $zones = $this->zoneService->getAllZones();
        $user = Auth::user();
        return Inertia::render('Zones/Show', [
            'zone' => $zone,
            'user' => $user,
            'plants' => $plants,
            'zones' => $zones,
        ]);
    }

    public function tags()
    {
        $tagPlants = $this->tagService->getAllTags('plant');
        $tagEvents = $this->tagService->getAllTags('event');
        if ($tagPlants->isEmpty() && $tagEvents->isEmpty()) {
            abort(404, 'No tags found');
        }
        $user = Auth::user();
        $zones = $this->zoneService->getAllZones();

        return Inertia::render('Tags/Index', [
            'tagPlants' => $tagPlants,
            'tagEvents' => $tagEvents,
            'user' => $user,
            'zones' => $zones,
        ]);
    }

    public function tagDetail(String $slug)
    {
        $tag = $this->tagService->getTagBySlug('plant', $slug);
        if (!$tag) {
            abort(404);
        }
        $plants = $this->plantService->getPlantsByTag($tag->slug, [
            'species',
            'zone',
            'tags'
        ]);
        $zones = $this->zoneService->getAllZones();
        $user = Auth::user();
        return Inertia::render('Tags/Show', [
            'tag' => $tag,
            'user' => $user,
            'plants' => $plants,
            'zones' => $zones,
        ]);
    }
}
