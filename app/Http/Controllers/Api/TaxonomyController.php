<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Resources\TaxonomyResource;
use App\Models\Kingdom;
use App\Models\Phylum;
use App\Models\Order;
use App\Models\Family;
use App\Models\Genus;
use App\Models\PlantClass;
use App\Models\Species;


class TaxonomyController extends Controller
{
    public function getKingdoms(Request $request)
    {
        $query = $request->get('query');
        $kingdoms = Kingdom::where('name', 'like', "%{$query}%")->get();
        return TaxonomyResource::collection($kingdoms);
    }

    public function getPhylums(Request $request)
    {
        $kingdomId = $request->get('kingdom_id');
        $query = $request->get('query');
        $phylums = Phylum::where('kingdom_id', $kingdomId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($phylums);
    }

    public function getClasses(Request $request)
    {
        $phylumId = $request->get('phylum_id');
        $query = $request->get('query');
        $classes = PlantClass::where('phylum_id', $phylumId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($classes);
    }

    public function getOrders(Request $request)
    {
        $classId = $request->get('class_id');
        $query = $request->get('query');
        $orders = Order::where('class_id', $classId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($orders);
    }

    public function getFamilies(Request $request)
    {
        $orderId = $request->get('order_id');
        $query = $request->get('query');
        $families = Family::where('order_id', $orderId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($families);
    }

    public function getGenera(Request $request)
    {
        $familyId = $request->get('family_id');
        $query = $request->get('query');
        $genera = Genus::where('family_id', $familyId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($genera);
    }

    public function getSpecies(Request $request)
    {
        $genusId = $request->get('genus_id');
        $query = $request->get('query');
        $species = Species::where('genus_id', $genusId)
            ->where('name', 'like', "%{$query}%")
            ->get();

        return TaxonomyResource::collection($species);
    }
}
