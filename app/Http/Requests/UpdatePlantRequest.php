<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePlantRequest extends FormRequest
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
            'name' => 'nullable|string|max:255',
            'scientific_name' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'distribution' => 'nullable|string',
            'habitat_description' => 'nullable|string',
            'cultivation_info' => 'nullable|string',
            'chemical_compounds' => 'nullable|string',
            'zone_id' => 'required|exists:zones,id',
            'kingdom' => 'required',
            'phylum' => 'required',
            'class' => 'required',
            'order' => 'required',
            'family' => 'required',
            'genus' => 'required',
            'species' => 'required',
            'remove_thumbnail' => 'nullable|boolean',
            'existing_tags' => 'nullable|array',
            'existing_tags.*' => 'exists:tags,id',
            'new_tags' => 'nullable|array',
            'new_tags.*' => 'string|max:255',
        ];
    }
}
