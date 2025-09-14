<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePartUsedRequest extends FormRequest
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
            'usage' => 'required|string',
        ];
    }

    public function messages(): array
    {
        return [
            'part.required' => 'Bagian tanaman tidak boleh kosong.',
            'part.string' => 'Bagian tanaman harus berupa teks.',
            'usage.required' => 'Penggunaan bagian tanaman tidak boleh kosong.',
            'usage.string' => 'Penggunaan harus berupa teks.',
        ];
    }
}
