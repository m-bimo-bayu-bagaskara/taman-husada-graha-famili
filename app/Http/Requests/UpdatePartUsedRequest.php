<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePartUsedRequest extends FormRequest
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
            'part' => 'required|string|max:255',
            'usage' => 'required|string|max:500',
        ];
    }

    public function messages(): array
    {
        return [
            'part.required' => 'Bagian tanaman tidak boleh kosong.',
            'part.string' => 'Bagian tanaman harus berupa teks.',
            'part.max' => 'Bagian tanaman tidak boleh lebih dari 255 karakter.',
            'usage.required' => 'Penggunaan bagian tanaman tidak boleh kosong.',
            'usage.string' => 'Penggunaan harus berupa teks.',
            'usage.max' => 'Penggunaan tidak boleh lebih dari 500 karakter.',
        ];
    }
}
