<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\DestroyGalleryRequest;
use App\Http\Requests\StoreCommonNameRequest;
use App\Http\Requests\StoreGalleryRequest;
use App\Http\Requests\StoreHabitatRequest;
use App\Http\Requests\StoreMedicalUseRequest;
use App\Http\Requests\StorePartUsedRequest;
use App\Http\Requests\StorePharmacologyAspectRequest;
use App\Http\Requests\StorePlantRequest;
use App\Http\Requests\UpdateCommonNameRequest;
use App\Http\Requests\UpdateHabitatRequest;
use App\Http\Requests\UpdateMedicalUseRequest;
use App\Http\Requests\UpdatePartUsedRequest;
use App\Http\Requests\UpdatePharmacologyAspectRequest;
use App\Http\Requests\UpdatePlantRequest;
use App\Services\CommonNameService;
use App\Services\GalleryService;
use App\Services\HabitatService;
use App\Services\MedicalUseService;
use App\Services\PartUsedService;
use App\Services\PharmacologyAspectService;
use App\Services\PharmacologyTypeService;
use App\Services\PlantService;
use App\Services\TagService;
use App\Services\ZoneService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlantController extends Controller
{
    protected $commonNameService;
    protected $galleryService;
    protected $habitatService;
    protected $medicalUseService;
    protected $partUsedService;
    protected $pharmacologyAspectService;
    protected $pharmacologyTypeService;
    protected $plantService;
    protected $tagService;
    protected $zoneService;

    public function __construct(
        CommonNameService $commonNameService,
        GalleryService $galleryService,
        HabitatService $habitatService,
        MedicalUseService $medicalUseService,
        PartUsedService $partUsedService,
        PharmacologyAspectService $pharmacologyAspectService,
        PharmacologyTypeService $pharmacologyTypeService,
        PlantService $plantService,
        TagService $tagService,
        ZoneService $zoneService,
    ) {
        $this->commonNameService = $commonNameService;
        $this->galleryService = $galleryService;
        $this->habitatService = $habitatService;
        $this->medicalUseService = $medicalUseService;
        $this->partUsedService = $partUsedService;
        $this->pharmacologyAspectService = $pharmacologyAspectService;
        $this->pharmacologyTypeService = $pharmacologyTypeService;
        $this->plantService = $plantService;
        $this->tagService = $tagService;
        $this->zoneService = $zoneService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $filters = $request->only([
            'search',
            'zone',
            'tags',
            'species',
            'kingdom',
            'family',
            'genus',
            'chemical_compounds',
            'sort_by',
            'sort_order',
            'per_page',
            'page'
        ]);

        $filters['per_page'] = $filters['per_page'] ?? 15;
        $filters['sort_by'] = $filters['sort_by'] ?? 'created_at';
        $filters['sort_order'] = $filters['sort_order'] ?? 'desc';

        $plants = $this->plantService->getPaginatedPlants($filters, [
            'species.genus.family.order.class.phylum.kingdom',
            'zone',
            'tags'
        ]);

        $filterOptions = $this->plantService->getFilterOptions();

        return Inertia::render('Dashboard/Plants/Index', [
            'plants' => $plants,
            'filters' => $filters,
            'filterOptions' => $filterOptions,
            'searchStats' => [
                'total' => $plants->total(),
                'current_page' => $plants->currentPage(),
                'per_page' => $plants->perPage(),
                'has_filters' => !empty(array_filter($filters, function ($value, $key) {
                    return !in_array($key, ['per_page', 'page', 'sort_by', 'sort_order']) && !empty($value);
                }, ARRAY_FILTER_USE_BOTH))
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Dashboard/Plants/Create', [
            'tags' => $this->tagService->getAllTags('plant'),
            'zones' => $this->zoneService->getAllZones(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePlantRequest $request)
    {
        $validatedData = $request->validated();
        try {
            $this->plantService->store(
                $validatedData,
                $validatedData['thumbnail'] ?? null
            );
            return redirect()->route('plants.index')->with('success', 'Tanaman berhasil disimpan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        $relations = [
            'species.genus.family.order.class.phylum.kingdom',
            'zone',
            'commonNames',
            'medicalUses',
            'partUseds',
            'pharmacologyAspects',
            'pharmacologyAspects.pharmacologyType',
            'tags',
            'comments',
            'comments.user',
            'galleries',
            'habitats'
        ];

        $plant = $this->plantService->getPlantById($id, $relations);

        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }

        return Inertia::render('Dashboard/Plants/Show', [
            'plant' => $plant,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(int $id)
    {
        $plant = $this->plantService->getPlantById($id, [
            'species.genus.family.order.class.phylum.kingdom',
            'zone',
            'tags'
        ]);
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/Edit', [
            'plant' => $plant,
            'tags' => $this->tagService->getAllTags('plant'),
            'zones' => $this->zoneService->getAllZones(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePlantRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {

            $this->plantService->update(
                $id,
                $validatedData,
                $validatedData['thumbnail'] ?? null
            );
            return redirect()->route('plants.index')->with('success', 'Tanaman berhasil diperbarui.');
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
            $this->plantService->destroy($id);
            return redirect()->route('plants.index')->with('success', 'Tanaman berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for creating a common name.
     */
    public function createCommonName(int $id)
    {
        $plant = $this->plantService->getPlantById($id);
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/CommonNames/Create', [
            'plant' => $plant,
        ]);
    }

    /**
     * Store a newly created common name in storage.
     */
    public function storeCommonName(StoreCommonNameRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->commonNameService->store($plant, $validatedData);

            return redirect()->route('plants.show', $plant)->with('success', 'Nama umum berhasil ditambahkan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for editing the specified common name.
     */
    public function editCommonName(int $plantId, int $commonNameId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['commonNames']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $commonName = $this->commonNameService->getCommonNameById($commonNameId);
            if (!$commonName) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Nama umum tidak ditemukan.']);
            }
            return Inertia::render('Dashboard/Plants/CommonNames/Edit', [
                'plant' => $plant,
                'commonName' => $commonName,
            ]);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Update the specified common name in storage.
     */
    public function updateCommonName(UpdateCommonNameRequest $request, int $plantId, int $commonNameId)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($plantId, ['commonNames']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->commonNameService->update($commonNameId, $validatedData);
            return redirect()->route('plants.show', $plant)->with('success', 'Nama umum berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified common name from storage.
     */
    public function destroyCommonName(int $plantId, int $commonNameId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->commonNameService->destroy($commonNameId);
            return redirect()->route('plants.show', $plant)->with('success', 'Nama umum berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for creating a medical use.
     */
    public function createMedicalUse(int $id)
    {
        $plant = $this->plantService->getPlantById($id);
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/MedicalUses/Create', [
            'plant' => $plant,
        ]);
    }

    /**
     * Store a newly created medical use in storage.
     */
    public function storeMedicalUse(StoreMedicalUseRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->medicalUseService->store($plant, $validatedData);

            return redirect()->route('plants.show', $plant)->with('success', 'Penggunaan medis berhasil ditambahkan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for editing the specified medical use.
     */
    public function editMedicalUse(int $plantId, int $medicalUseId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['medicalUses']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $medicalUse = $this->medicalUseService->getMedicalUseByID($medicalUseId);
            if (!$medicalUse) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Penggunaan medis tidak ditemukan.']);
            }
            return Inertia::render('Dashboard/Plants/MedicalUses/Edit', [
                'plant' => $plant,
                'medicalUse' => $medicalUse,
            ]);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Update the specified medical use in storage.
     */
    public function updateMedicalUse(UpdateMedicalUseRequest $request, int $plantId, int $medicalUseId)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($plantId, ['medicalUses']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->medicalUseService->update($medicalUseId, $validatedData);
            return redirect()->route('plants.show', $plant)->with('success', 'Penggunaan medis berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified medical use from storage.
     */
    public function destroyMedicalUse(int $plantId, int $medicalUseId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->medicalUseService->destroy($medicalUseId);
            return redirect()->route('plants.show', $plant)->with('success', 'Penggunaan medis berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for creating a pharmacology aspect.
     */
    public function createPharmacologyAspect(int $id)
    {
        $plant = $this->plantService->getPlantById($id);
        $pharmacologyTypes = $this->pharmacologyTypeService->getAllPharmacologyTypes();
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/PharmacologyAspects/Create', [
            'plant' => $plant,
            'pharmacologyTypes' => $pharmacologyTypes,
        ]);
    }

    /**
     * Store a newly created pharmacology aspect in storage.
     */
    public function storePharmacologyAspect(StorePharmacologyAspectRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->pharmacologyAspectService->store($plant, $validatedData);

            return redirect()->route('plants.show', $plant)->with('success', 'Aspek farmakologi berhasil ditambahkan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for editing the specified pharmacology aspect.
     */
    public function editPharmacologyAspect(int $plantId, int $pharmacologyAspectId)
    {
        try {

            $plant = $this->plantService->getPlantById(
                $plantId,
                [
                    'pharmacologyAspects',
                    'pharmacologyAspects.pharmacologyType'
                ]
            );
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $pharmacologyAspect = $this->pharmacologyAspectService->getPharmacologyAspectById($pharmacologyAspectId);
            if (!$pharmacologyAspect) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Aspek farmakologi tidak ditemukan.']);
            }
            $pharmacologyTypes = $this->pharmacologyTypeService->getAllPharmacologyTypes();
            return Inertia::render('Dashboard/Plants/PharmacologyAspects/Edit', [
                'plant' => $plant,
                'pharmacologyTypes' => $pharmacologyTypes,
                'pharmacology_aspect' => $pharmacologyAspect,
            ]);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Update the specified pharmacology aspect in storage.
     */
    public function updatePharmacologyAspect(UpdatePharmacologyAspectRequest $request, int $plantId, int $pharmacologyAspectId)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($plantId, ['pharmacologyAspects']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $pharmacologyAspect = $this->pharmacologyAspectService->getPharmacologyAspectById($pharmacologyAspectId);
            if (!$pharmacologyAspect) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Aspek farmakologi tidak ditemukan.']);
            }
            $this->pharmacologyAspectService->update($pharmacologyAspect, $validatedData);
            return redirect()->route('plants.show', $plant)->with('success', 'Aspek farmakologi berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified pharmacology aspect from storage.
     */
    public function destroyPharmacologyAspect(int $plantId, int $pharmacologyAspectId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $pharmacologyAspect = $this->pharmacologyAspectService->getPharmacologyAspectById($pharmacologyAspectId);
            if (!$pharmacologyAspect) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Aspek farmakologi tidak ditemukan.']);
            }
            $this->pharmacologyAspectService->destroy($pharmacologyAspect);
            return redirect()->route('plants.show', $plant)->with('success', 'Aspek farmakologi berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for creating a part used.
     */
    public function createPartUsed(int $id)
    {
        $plant = $this->plantService->getPlantById($id);
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/PartUseds/Create', [
            'plant' => $plant,
        ]);
    }

    /**
     * Store a newly created part used in storage.
     */
    public function storePartUsed(StorePartUsedRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->partUsedService->store($plant, $validatedData);
            return redirect()->route('plants.show', $plant)->with('success', 'Bagian tanaman berhasil ditambahkan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for editing the specified part used.
     */
    public function editPartUsed(int $plantId, int $partUsedId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['partUseds']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $partUsed = $this->partUsedService->getPartUsedById($partUsedId);
            if (!$partUsed) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Bagian tanaman tidak ditemukan.']);
            }
            return Inertia::render('Dashboard/Plants/PartUseds/Edit', [
                'plant' => $plant,
                'part_used' => $partUsed,
            ]);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Update the specified part used in storage.
     */
    public function updatePartUsed(UpdatePartUsedRequest $request, int $plantId, int $partUsedId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['partUseds']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $partUsed = $this->partUsedService->getPartUsedById($partUsedId);
            if (!$partUsed) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Bagian tanaman tidak ditemukan.']);
            }
            $this->partUsedService->update($partUsed, $request->validated());
            return redirect()->route('plants.show', $plant)->with('success', 'Bagian tanaman berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified part used from storage.
     */
    public function destroyPartUsed(int $plantId, int $partUsedId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $partUsed = $this->partUsedService->getPartUsedById($partUsedId);
            if (!$partUsed) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Bagian tanaman tidak ditemukan.']);
            }
            $this->partUsedService->destroy($partUsed);
            return redirect()->route('plants.show', $plant)->with('success', 'Bagian tanaman berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for creating a habitat.
     */
    public function createHabitat(int $id)
    {
        $plant = $this->plantService->getPlantById($id);
        if (!$plant) {
            return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        return Inertia::render('Dashboard/Plants/Habitats/Create', [
            'plant' => $plant,
        ]);
    }

    /**
     * Store a newly created habitat in storage.
     */
    public function editHabitat(int $plantId, int $habitatId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['habitats']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $habitat = $this->habitatService->getHabitatById($habitatId);
            if (!$habitat) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Habitat tidak ditemukan.']);
            }
            return Inertia::render('Dashboard/Plants/Habitats/Edit', [
                'plant' => $plant,
                'habitat' => $habitat,
            ]);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Store a newly created habitat in storage.
     */
    public function storeHabitat(StoreHabitatRequest $request, int $id)
    {
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $this->habitatService->store($plant, $request->validated());
            return redirect()->route('plants.show', $plant)->with('success', 'Habitat berhasil ditambahkan.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Update the specified habitat in storage.
     */
    public function updateHabitat(UpdateHabitatRequest $request, int $plantId, int $habitatId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId, ['habitats']);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $habitat = $this->habitatService->getHabitatById($habitatId);
            if (!$habitat) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Habitat tidak ditemukan.']);
            }
            $this->habitatService->update($habitat, $request->validated());
            return redirect()->route('plants.show', $plant)->with('success', 'Habitat berhasil diperbarui.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Remove the specified habitat from storage.
     */
    public function destroyHabitat(int $plantId, int $habitatId)
    {
        try {
            $plant = $this->plantService->getPlantById($plantId);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }
            $habitat = $this->habitatService->getHabitatById($habitatId);
            if (!$habitat) {
                return redirect()->route('plants.show', $plant)->withErrors(['error' => 'Habitat tidak ditemukan.']);
            }
            $this->habitatService->destroy($habitat);
            return redirect()->route('plants.show', $plant)->with('success', 'Habitat berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Show the form for uploading images.
     */
    public function storeImages(StoreGalleryRequest $request, int $id)
    {
        $validatedData = $request->validated();
        try {
            $plant = $this->plantService->getPlantById($id);
            if (!$plant) {
                return redirect()->route('plants.index')->withErrors(['error' => 'Tanaman tidak ditemukan.']);
            }

            $message = $this->galleryService->store($validatedData['images'], $plant);
            return redirect()->route('plants.show', $plant)->with('success', $message);
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Delete single image
     */
    public function destroyImage(int $plantId, int $galleryId)
    {
        $plant = $this->plantService->getPlantById($plantId);
        if (!$plant) {
            return back()->withErrors(['error' => 'Tanaman tidak ditemukan.']);
        }
        $image = $this->galleryService->getGalleryById($galleryId);
        if (!$image) {
            return back()->withErrors(['error' => 'Gambar tidak ditemukan.']);
        }

        $this->galleryService->destroy($image);
        return back()->with('success', 'Gambar berhasil dihapus.');
    }

    public function destroyBulk(DestroyGalleryRequest $request)
    {
        $validatedData = $request->validated();
        try {
            $galleries = $this->galleryService->getGalleriesByIds($validatedData['gallery_ids']);
            if (count($galleries) === 0) {
                return back()->withErrors(['error' => 'Gambar tidak ditemukan.']);
            }

            $this->galleryService->destroyBulk($galleries);
            return back()->with('success', 'Gambar berhasil dihapus.');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
