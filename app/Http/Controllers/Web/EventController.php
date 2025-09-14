<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEventRequest;
use App\Http\Requests\UpdateEventRequest;
use App\Services\CategoryService;
use App\Services\EventService;
use App\Services\TagService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    protected $eventService;
    protected $categoryService;
    protected $tagService;

    /**
     * Inject EventService melalui constructor.
     */
    public function __construct(
        EventService $eventService,
        CategoryService $categoryService,
        TagService $tagService
    ) {
        $this->eventService = $eventService;
        $this->categoryService = $categoryService;
        $this->tagService = $tagService;
    }

    /**
     * Display a listing of the resource with advanced filtering.
     */
    public function index(Request $request)
    {
        // Validate filters
        $validatedFilters = $request->validate([
            'search' => 'nullable|string|max:255',
            'category' => 'nullable|array',
            'category.*' => 'integer|exists:categories,id',
            'tags' => 'nullable|array',
            'tags.*' => 'integer|exists:tags,id',
            'status' => 'nullable|in:published,draft',
            'author' => 'nullable|array|exists:users,id',
            'date_from' => 'nullable|date',
            'date_to' => 'nullable|date|after_or_equal:date_from',
            'date_preset' => 'nullable|in:today,tomorrow,this_week,next_week,this_month,next_month,upcoming,past',
            'month' => 'nullable|integer|between:1,12',
            'year' => 'nullable|integer|min:2020|max:2030',
            'sort_by' => 'nullable|in:date,title,created_at,updated_at',
            'sort_order' => 'nullable|in:asc,desc',
            'per_page' => 'nullable|integer|min:5|max:50',
        ]);

        $events = $this->eventService->getPaginatedEvents($validatedFilters, [
            'user:id,name',
            'category:id,name',
            'tags:id,name',
        ]);

        // Get filter options for frontend
        $filterOptions = $this->eventService->getFilterOptions();

        // Get statistics
        $stats = $this->eventService->getEventsStats();

        return Inertia::render('Dashboard/Events/Index', [
            'events' => $events,
            'filters' => $validatedFilters,
            'filterOptions' => $filterOptions,
            'stats' => $stats,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = $this->categoryService->getAllCategories();
        $tags = $this->tagService->getAllTags('event');
        return Inertia::render('Dashboard/Events/Create', [
            'categories' => $categories,
            'tags' => $tags,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreEventRequest $request)
    {
        try {
            $this->eventService->store(
                $request->validated(),
                $request->file('thumbnail')
            );
            return redirect()->route('events.index')->with('success', 'Event berhasil dibuat.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $event = $this->eventService->getEventById($id, [
            'user',
            'category',
            'tags',
            'comments.user',
        ]);
        if (!$event) {
            return redirect()->route('events.index')->withErrors(['error' => 'Event tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Events/Show', [
            'event' => $event,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id)
    {
        $event = $this->eventService->getEventById($id, [
            'user',
            'category',
            'tags',
        ]);

        if (!$event) {
            return redirect()->route('events.index')->withErrors(['error' => 'Event tidak ditemukan.']);
        }
        $tags = $this->tagService->getAllTags('event');
        $categories = $this->categoryService->getAllCategories();
        return Inertia::render('Dashboard/Events/Edit', [
            'event' => $event,
            'categories' => $categories,
            'tags' => $tags,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEventRequest $request, int $id)
    {
        try {
            $this->eventService->update(
                $id,
                $request->validated(),
                $request->file('thumbnail')
            );
            return redirect()->route('events.index')->with('success', 'Event berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id)
    {
        try {
            $this->eventService->delete($id);
            return redirect()->route('events.index')->with('success', 'Event berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Gagal menghapus event.']);
        }
    }
}
