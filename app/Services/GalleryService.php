<?php

namespace App\Services;

use App\Models\Plant;
use App\Models\Gallery;
use Illuminate\Support\Facades\Storage;

class GalleryService
{

  /**
   * Get image by ID.
   *
   * @param int $id
   * @return Gallery|null
   */
  public function getGalleryById(int $id): ?Gallery
  {
    return Gallery::find($id);
  }

  /**
   * Get images by IDs.
   *
   * @param array $ids
   * @return array
   */
  public function getGalleriesByIds(array $ids): array
  {
    return Gallery::whereIn('id', $ids)->get()->toArray();
  }

  /**
   * Store images for a given plant.
   *
   * @param array $images
   * @param Plant $plant
   * @return string
   */
  public function store($images, Plant $plant): string
  {
    $uploadedImages = [];
    foreach ($images as $image) {
      $filename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
      $image->storeAs('images/plants/galleries/', $filename, 'public');
      $Gallery = $plant->galleries()->create([
        'image_url' => $filename,
      ]);
      $uploadedImages[] = $Gallery;
    }

    return count($uploadedImages) . ' gambar berhasil diunggah.';
  }

  /**
   * Delete a plant image.
   *
   * @param Gallery $Gallery
   * @return void
   */
  public function destroy(Gallery $Gallery)
  {
    Storage::disk('public')->delete('images/plants/galleries/' . $Gallery->image_url);
    $Gallery->delete();
  }

  public function destroyBulk(array $galleries): string
  {
    $deletedCount = 0;
    foreach ($galleries as $gallery) {
      $gallery = $this->getGalleryById($gallery['id']);
      if ($gallery) {
        Storage::disk('public')->delete('images/plants/galleries/' . $gallery->image_url);
        $gallery->delete();
        $deletedCount++;
      }
    }
    return "$deletedCount gambar berhasil dihapus.";
  }
}
