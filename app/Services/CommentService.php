<?php

namespace App\Services;

use App\Models\Comment;
use App\Models\Plant;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\Eloquent\Model;


class CommentService
{
  public function getAllComments(): Collection
  {
    return Comment::select(
      'id',
      'content',
      'commentable_id',
      'commentable_type',
      'user_id',
      'created_at',
      'updated_at'
    )->with(['user:id,name,email'])->latest()->get();
  }


  public function getCommentsByCommentable(Model $commentable): Collection
  {
    return $commentable->comments()
      ->with(['user:id,name,email'])
      ->latest()
      ->get();
  }

  public function store(array $data, Model $commentable): Comment
  {
    $data['user_id'] = Auth::id();
    $data['commentable_id'] = $commentable->id;
    $data['commentable_type'] = get_class($commentable);
    $data['content'] = strip_tags($data['content']);

    $comment = Comment::create($data);
    return $comment->load(['user:id,name,email']);
  }
}
