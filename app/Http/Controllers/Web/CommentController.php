<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Services\CommentService;
use App\Services\PlantService;
use App\Services\EventService;
use App\Http\Requests\StoreCommentRequest;
use Illuminate\Http\RedirectResponse;

class CommentController extends Controller
{
  protected $commentService;
  protected $plantService;
  protected $eventService;

  public function __construct(
    CommentService $commentService,
    PlantService $plantService,
    EventService $eventService
  ) {
    $this->commentService = $commentService;
    $this->plantService = $plantService;
    $this->eventService = $eventService;
  }

  public function storePlant(StoreCommentRequest $request, $plantId): RedirectResponse
  {
    try {
      $plant = $this->plantService->getPlantById($plantId);
      $comment = $this->commentService->store($request->validated(), $plant);

      return back()->with([
        'success' => 'Komentar berhasil ditambahkan',
        'comment' => $comment->toArray()
      ]);
    } catch (\Exception $e) {
      return back()->withErrors([
        'message' => 'Gagal menambahkan komentar: ' . $e->getMessage()
      ]);
    }
  }

  public function storeEvent(StoreCommentRequest $request, $eventId): RedirectResponse
  {
    try {
      $event = $this->eventService->getEventById($eventId);
      $comment = $this->commentService->store($request->validated(), $event);

      return back()->with([
        'success' => 'Komentar berhasil ditambahkan',
        'comment' => $comment->toArray()
      ]);
    } catch (\Exception $e) {
      return back()->withErrors([
        'message' => 'Gagal menambahkan komentar: ' . $e->getMessage()
      ]);
    }
  }
}
