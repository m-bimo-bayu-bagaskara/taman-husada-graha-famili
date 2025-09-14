<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEventRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'excerpt' => 'nullable|string',
            'date' => 'required|date',
            'time' => 'nullable|string',
            'status' => 'required|in:draft,published',
            'thumbnail' => 'nullable|image|max:2048',
            'remove_thumbnail' => 'nullable|boolean',
            'category_id' => 'nullable|integer|exists:categories,id',
            'new_category' => 'nullable|string|max:255',
            'existing_tags' => 'nullable|array',
            'existing_tags.*' => 'integer|exists:tags,id',
            'new_tags' => 'nullable|array',
            'new_tags.*' => 'string|max:255',
        ];
    }

    /**
     * Get the validation error messages.
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Judul tidak boleh kosong.',
            'title.max' => 'Judul tidak boleh lebih dari 255 karakter.',
            'excerpt.max' => 'Ringkasan tidak boleh lebih dari 500 karakter.',
            'date.required' => 'Tanggal tidak boleh kosong.',
            'date.date' => 'Tanggal harus dalam format yang valid.',
            'time.date_format' => 'Waktu harus dalam format HH:MM.',
            'status.required' => 'Status tidak boleh kosong.',
            'status.in' => 'Status harus salah satu dari draft atau published.',
            'thumbnail.image' => 'Thumbnail harus berupa gambar.',
            'thumbnail.max' => 'Thumbnail tidak boleh lebih dari 2MB.',
            'category_id.exists' => 'Kategori yang dipilih tidak valid.',
            'existing_tags.*.exists' => 'Tag yang dipilih tidak valid.',
            'new_category.max' => 'Nama kategori tidak boleh lebih dari 255 karakter.',
            'new_tags.*.max' => 'Nama tag tidak boleh lebih dari 255 karakter.',
        ];
    }
}
