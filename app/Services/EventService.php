<?php

namespace App\Services;

use App\Models\Event;
use App\Traits\Searchable;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Carbon\Carbon;

class EventService
{
  use Searchable;

  protected $categoryService;
  protected $tagService;

  public function __construct(CategoryService $categoryService, TagService $tagService)
  {
    $this->categoryService = $categoryService;
    $this->tagService = $tagService;
  }
  protected function getAllowedSorts(): array
  {
    return ['date', 'title', 'created_at', 'updated_at'];
  }
  /**
   * Mengambil semua event dengan relasi user dan kategori.
   *
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function getAllEvents(int $limit = 10, array $relations = []): Collection
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    return Event::with($relations)
      ->latest()
      ->take($limit)
      ->get();
  }

  public function getUpcomingEvents(int $limit = 10, array $relations = []): Collection
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    return Event::with($relations)
      ->where('date', '>', now())
      ->latest()
      ->take($limit)
      ->get();
  }

  /**
   * Mengambil event terbaru dengan relasi user, kategori, dan tags.
   *
   * @param int $limit
   * @param array $relations
   * @return \Illuminate\Database\Eloquent\Collection
   */
  public function getLatestEvents(int $limit = 3, array $relations = []): Collection
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    return Event::with($relations)
      ->orderBy('date', 'desc')
      ->take($limit)
      ->get();
  }

  /**
   * Mengambil event berdasarkan slug dengan relasi user dan kategori.
   *
   * @param string $slug
   * @return \App\Models\Event|null
   */
  public function getEventBySlug(string $slug, array $relations = []): ?Event
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    return Event::with($relations)
      ->where('slug', $slug)
      ->first();
  }

  /**
   * Mengambil event berdasarkan ID dengan relasi user dan kategori.
   *
   * @param int $id
   * @return \App\Models\Event|null
   */
  public function getEventById(int $id, array $relations = []): ?Event
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    return Event::with($relations)
      ->where('id', $id)
      ->first();
  }

  /**
   * Mengambil daftar event dengan filter dan paginasi yang ditingkatkan.
   *
   * @param array $filters
   * @param array $relations
   * @return \Illuminate\Pagination\LengthAwarePaginator
   */
  public function getPaginatedEvents(array $filters = [], array $relations = []): LengthAwarePaginator
  {
    $defaultRelations = ['user', 'category', 'tags'];
    $relations = !empty($relations) ? $relations : $defaultRelations;

    $query = Event::with($relations);

    // Search filter - Advanced search
    if (!empty($filters['search'])) {
      $searchFields = [
        'title',
        'content',
        'excerpt',
        'user.name',
        'category.name',
        'tags.name'
      ];
      $this->applySearchFilter($query, $filters['search'], $searchFields);
    }

    // Category filter
    if (!empty($filters['category'])) {
      if (is_array($filters['category'])) {
        $query->whereIn('category_id', $filters['category']);
      } else {
        $query->where('category_id', $filters['category']);
      }
    }

    // Tags filter
    if (!empty($filters['tags'])) {
      $tagIds = is_array($filters['tags']) ? $filters['tags'] : [$filters['tags']];
      $query->whereHas('tags', function ($tagQuery) use ($tagIds) {
        $tagQuery->whereIn('tags.id', $tagIds);
      });
    }

    // Status filter
    if (!empty($filters['status'])) {
      $query->where('status', $filters['status']);
    }

    // Date range filter
    if (!empty($filters['date_from'])) {
      $query->where('date', '>=', $filters['date_from']);
    }
    if (!empty($filters['date_to'])) {
      $query->where('date', '<=', $filters['date_to']);
    }

    // Date filter presets
    if (!empty($filters['date_preset'])) {
      $this->applyDatePreset($query, $filters['date_preset']);
    }

    // Author filter
    if (!empty($filters['author'])) {
      if (is_array($filters['author'])) {
        $query->whereIn('user_id', $filters['author']);
      } else {
        $query->where('user_id', $filters['author']);
      }
    }

    // Month filter
    if (!empty($filters['month'])) {
      $month = $filters['month'];
      $year = $filters['year'] ?? date('Y');
      $query->whereMonth('date', $month)
        ->whereYear('date', $year);
    }

    // Year filter
    if (!empty($filters['year']) && empty($filters['month'])) {
      $query->whereYear('date', $filters['year']);
    }

    // Time-based filters
    if (!empty($filters['upcoming'])) {
      $query->where('date', '>', now());
    }

    if (!empty($filters['past'])) {
      $query->where('date', '<', now());
    }

    if (!empty($filters['today'])) {
      $query->whereDate('date', today());
    }

    if (!empty($filters['this_week'])) {
      $query->whereBetween('date', [
        now()->startOfWeek(),
        now()->endOfWeek()
      ]);
    }

    if (!empty($filters['this_month'])) {
      $query->whereMonth('date', now()->month)
        ->whereYear('date', now()->year);
    }

    $this->applySorting(
      $query,
      $filters['sort_by'] ?? 'date',
      $filters['sort_order'] ?? 'desc'
    );

    // Pagination
    $perPage = $filters['per_page'] ?? 10;
    $perPage = min($perPage, 50); // Limit max items per page

    return $query->paginate($perPage)->withQueryString();
  }

  /**
   * Apply date preset filters
   */
  private function applyDatePreset($query, string $preset): void
  {
    $now = now();

    switch ($preset) {
      case 'today':
        $query->whereDate('date', $now->toDateString());
        break;
      case 'tomorrow':
        $query->whereDate('date', $now->addDay()->toDateString());
        break;
      case 'this_week':
        $query->whereBetween('date', [
          $now->startOfWeek()->toDateString(),
          $now->endOfWeek()->toDateString()
        ]);
        break;
      case 'next_week':
        $startOfNextWeek = $now->addWeek()->startOfWeek();
        $query->whereBetween('date', [
          $startOfNextWeek->toDateString(),
          $startOfNextWeek->copy()->endOfWeek()->toDateString()
        ]);
        break;
      case 'this_month':
        $query->whereMonth('date', $now->month)
          ->whereYear('date', $now->year);
        break;
      case 'next_month':
        $nextMonth = $now->addMonth();
        $query->whereMonth('date', $nextMonth->month)
          ->whereYear('date', $nextMonth->year);
        break;
      case 'upcoming':
        $query->where('date', '>', $now->toDateString());
        break;
      case 'past':
        $query->where('date', '<', $now->toDateString());
        break;
    }
  }

  /**
   * Get search suggestions based on partial input
   */
  public function getSearchSuggestions(string $query, int $limit = 5): array
  {
    if (strlen($query) < 2) {
      return [
        'events' => [],
        'categories' => [],
        'tags' => [],
        'authors' => [],
      ];
    }

    try {
      // Event titles
      $eventTitles = Event::where('title', 'like', "%{$query}%")
        ->pluck('title')
        ->take($limit)
        ->toArray();

      // Categories
      $categories = DB::table('categories')
        ->where('name', 'like', "%{$query}%")
        ->pluck('name')
        ->take($limit)
        ->toArray();

      // Tags
      $tags = DB::table('tags')
        ->where('name', 'like', "%{$query}%")
        ->where('type', 'event')
        ->pluck('name')
        ->take($limit)
        ->toArray();

      // Authors
      $authors = DB::table('users')
        ->join('events', 'users.id', '=', 'events.user_id')
        ->where('users.name', 'like', "%{$query}%")
        ->distinct()
        ->pluck('users.name')
        ->take($limit)
        ->toArray();

      return [
        'events' => $eventTitles,
        'categories' => $categories,
        'tags' => $tags,
        'authors' => $authors,
      ];
    } catch (\Exception $e) {
      Log::error('EventService search suggestions error: ' . $e->getMessage());

      return [
        'events' => [],
        'categories' => [],
        'tags' => [],
        'authors' => [],
      ];
    }
  }

  /**
   * Get filter options for frontend
   */
  public function getFilterOptions(): array
  {
    return [
      'categories' => $this->categoryService->getAllCategories(),
      'tags' => $this->tagService->getAllTags('event'),
      'users' => DB::table('users')
        ->join('events', 'users.id', '=', 'events.user_id')
        ->distinct()
        ->select('users.id', 'users.name')
        ->orderBy('users.name')
        ->get(),
      'years' => DB::table('events')
        ->selectRaw('YEAR(date) as year')
        ->distinct()
        ->orderBy('year', 'desc')
        ->pluck('year'),
      'months' => collect(range(1, 12))->map(function ($month) {
        return [
          'value' => $month,
          'label' => Carbon::create()->month($month)->format('F'),
        ];
      }),
      'statuses' => [
        ['value' => 'published', 'label' => 'Published'],
        ['value' => 'draft', 'label' => 'Draft'],
      ],
      'sort_options' => [
        ['value' => 'date', 'label' => 'Event Date'],
        ['value' => 'title', 'label' => 'Title'],
        ['value' => 'created_at', 'label' => 'Created Date'],
        ['value' => 'updated_at', 'label' => 'Updated Date'],
      ],
      'date_presets' => [
        ['value' => 'today', 'label' => 'Today'],
        ['value' => 'tomorrow', 'label' => 'Tomorrow'],
        ['value' => 'this_week', 'label' => 'This Week'],
        ['value' => 'next_week', 'label' => 'Next Week'],
        ['value' => 'this_month', 'label' => 'This Month'],
        ['value' => 'next_month', 'label' => 'Next Month'],
        ['value' => 'upcoming', 'label' => 'All Upcoming'],
        ['value' => 'past', 'label' => 'Past Events'],
      ],
    ];
  }

  /**
   * Get events statistics for dashboard
   */
  public function getEventsStats(): array
  {
    $now = now();

    return [
      'total' => Event::count(),
      'published' => Event::where('status', 'published')->count(),
      'draft' => Event::where('status', 'draft')->count(),
      'upcoming' => Event::where('date', '>', $now)->count(),
      'today' => Event::whereDate('date', $now->toDateString())->count(),
      'this_week' => Event::whereBetween('date', [
        $now->startOfWeek()->toDateString(),
        $now->endOfWeek()->toDateString()
      ])->count(),
      'this_month' => Event::whereMonth('date', $now->month)
        ->whereYear('date', $now->year)
        ->count(),
    ];
  }

  // ... rest of existing methods remain the same ...

  /**
   * Membuat event baru beserta relasinya.
   *
   * @param array $data Data yang sudah divalidasi.
   * @param \Illuminate\Http\UploadedFile|null $thumbnailFile File thumbnail yang diupload.
   * @return \App\Models\Event
   * @throws \Exception
   */
  public function store(array $data, ?UploadedFile $thumbnailFile): Event
  {
    DB::beginTransaction();
    try {
      $slug = $this->generateSlug($data['title']);
      $thumbnailName = $this->handleThumbnailUpload($thumbnailFile, $slug);
      if ($data['new_category']) {
        $data['category_id'] = $this->categoryService->store([
          'name' => $data['new_category'],
          'slug' => $this->generateSlug($data['new_category']),
        ])->id;
      } else {
        $data['category_id'] = $data['category_id'] ?? null;
      }
      if ($data['status'] === 'published') {
        $data['published_at'] = now();
      }

      $eventData = [
        'user_id' => Auth::id(),
        'category_id' => $data['category_id'],
        'title' => $data['title'],
        'content' => $data['content'],
        'slug' => $slug,
        'excerpt' => $data['excerpt'],
        'published_at' => $data['published_at'] ?? null,
        'date' => $data['date'],
        'time' => $data['time'],
        'thumbnail' => $thumbnailName,
        'status' => $data['status'],
      ];

      $event = Event::create($eventData);

      $allTagIds = $this->tagService->syncTags(
        $data['existing_tags'] ?? [],
        $data['new_tags'] ?? [],
        'event'
      );
      $event->tags()->sync($allTagIds);
      DB::commit();
      return $event;
    } catch (\Exception $e) {
      DB::rollBack();
      Log::error('Gagal membuat event: ' . $e->getMessage());
      throw new \Exception('Terjadi kesalahan saat membuat event.');
    }
  }

  /**
   * Memperbarui data event.
   *
   * @param int $id
   * @param array $data
   * @param \Illuminate\Http\UploadedFile|null $thumbnailFile
   * @return \App\Models\Event
   * @throws \Exception
   */
  public function update(int $id, array $data, ?UploadedFile $thumbnailFile): Event
  {
    DB::beginTransaction();
    try {
      $event = $this->getEventById($id);
      if (!$event) {
        throw new \Exception('Event tidak ditemukan.');
      }

      $slug = $this->generateSlug($data['title']);
      $thumbnailName = $this->handleThumbnailUpload($thumbnailFile, $slug, $event->thumbnail, $data['remove_thumbnail'] ?? false);

      if ($data['new_category']) {
        $data['category_id'] = $this->categoryService->store([
          'name' => $data['new_category'],
          'slug' => $this->generateSlug($data['new_category']),
        ])->id;
      } else {
        $data['category_id'] = $data['category_id'] ?? null;
      }

      if ($data['status'] === 'published' && is_null($event->published_at)) {
        $data['published_at'] = now();
      } elseif ($data['status'] === 'draft') {
        $data['published_at'] = null;
      }

      $eventData = [
        'title' => $data['title'],
        'category_id' => $data['category_id'],
        'content' => $data['content'],
        'slug' => $slug,
        'excerpt' => $data['excerpt'],
        'published_at' => $data['published_at'] ?? $event->published_at,
        'date' => $data['date'],
        'time' => $data['time'],
        'thumbnail' => $thumbnailName,
        'status' => $data['status'],
      ];

      $event->update($eventData);

      $allTagIds = $this->tagService->syncTags(
        $data['existing_tags'] ?? [],
        $data['new_tags'] ?? [],
        'event'
      );
      $event->tags()->sync($allTagIds);

      DB::commit();
      return $event;
    } catch (\Exception $e) {
      DB::rollBack();
      Log::error('Gagal memperbarui event: ' . $e->getMessage());
      throw new \Exception('Terjadi kesalahan saat memperbarui event.');
    }
  }

  /**
   * Menghapus event beserta thumbnailnya.
   *
   * @param int $id
   * @return void
   */
  public function delete(int $id): void
  {
    $event = $this->getEventById($id);
    if (!$event) {
      throw new \Exception('Event tidak ditemukan.');
    }
    if ($event->thumbnail) {
      Storage::disk('public')->delete('images/events/' . $event->thumbnail);
    }
    $event->delete();
  }

  /**
   * Get public events with filtering and search
   */
  public function getPublicEvents(array $filters = [], array $relations = []): Collection
  {
    $query = Event::query();

    // Only show published events for public
    $query->where('status', 'published');

    // Load relations
    if (!empty($relations)) {
      $query->with($relations);
    }

    // Apply search filter
    if (!empty($filters['search'])) {
      $this->applySearchFilter($query, $filters['search'], [
        'title',
        'content',
        'excerpt',
      ]);
    }

    // Apply category filter
    if (!empty($filters['category'])) {
      $query->where('category_id', $filters['category']);
    }

    // Apply tags filter (array)
    if (!empty($filters['tags']) && is_array($filters['tags'])) {
      $query->whereHas('tags', function ($q) use ($filters) {
        $q->whereIn('tags.id', $filters['tags']);
      });
    }

    // Apply status filter (upcoming, past, all)
    if (!empty($filters['status']) && $filters['status'] !== 'all') {
      $now = now();

      if ($filters['status'] === 'upcoming') {
        $query->where('date', '>=', $now->toDateString());
      } elseif ($filters['status'] === 'past') {
        $query->where('date', '<', $now->toDateString());
      }
    }

    // Apply sorting
    $this->applySorting(
      $query,
      $filters['sort_by'] ?? 'date',
      $filters['sort_order'] ?? 'desc'
    );

    // Get all results (no pagination for public view)
    return $query->get();
  }

  /**
   * Get filter options for public events
   */
  public function getPublicFilterOptions(): array
  {
    return [
      'categories' => DB::table('categories')
        ->select('id', 'name')
        ->whereIn('id', function ($query) {
          $query->select('category_id')
            ->from('events')
            ->where('status', 'published')
            ->whereNotNull('category_id');
        })
        ->orderBy('name')
        ->get(),
      'tags' => DB::table('tags')
        ->select('id', 'name')
        ->where('type', 'event')
        ->whereIn('id', function ($query) {
          $query->select('tag_id')
            ->from('taggables') // Updated table name for polymorphic
            ->where('taggable_type', 'App\\Models\\Event')
            ->whereIn('taggable_id', function ($subQuery) {
              $subQuery->select('id')
                ->from('events')
                ->where('status', 'published');
            });
        })
        ->orderBy('name')
        ->get(),
      'statuses' => [
        ['value' => 'all', 'label' => 'Semua Event'],
        ['value' => 'upcoming', 'label' => 'Event Mendatang'],
        ['value' => 'past', 'label' => 'Event Sebelumnya'],
      ]
    ];
  }
  /**
   * Helper untuk mengelola upload thumbnail.
   */
  private function handleThumbnailUpload(?UploadedFile $newFile, string $slug, ?string $oldFileName = null, bool $remove = false): ?string
  {
    if ($remove) {
      if ($oldFileName) {
        Storage::disk('public')->delete('images/events/' . $oldFileName);
      }
      return null;
    }

    if ($newFile) {
      if ($oldFileName) {
        Storage::disk('public')->delete('images/events/' . $oldFileName);
      }
      $newFileName = $slug . '-' . time() . '.' . $newFile->getClientOriginalExtension();
      $newFile->storeAs('images/events', $newFileName, 'public');
      return $newFileName;
    }

    return $oldFileName;
  }
  /**
   * Helper untuk membuat slug.
   */
  private function generateSlug(string $title): string
  {
    return Str::slug($title);
  }
}
