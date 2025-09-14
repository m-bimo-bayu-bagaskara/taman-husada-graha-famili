<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProfileUpdateRequest;
use App\Http\Requests\UpdatePasswordRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{

    /**
     * Display the user's profile index.
     */
    public function index(): Response
    {
        return Inertia::render('Dashboard/Profile/Index', [
            'user' => Auth::user(),
        ]);
    }

    /**
     * Display the user's profile form.
     */
    public function edit(): Response
    {
        return Inertia::render('Dashboard/Profile/Edit', [
            'user' => Auth::user(),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();
        try {
            /**
             * @var User $user 
             */
            $user = Auth::user();
            $imageName = $user->image;
            if ($request->hasFile('image')) {
                if ($user->image) {
                    Storage::disk('public')->delete('images/users/' . $user->image);
                }
                $image = $validatedData['image'];
                $imageName = $validatedData['name'] . '-' . time() . '.' . $validatedData['image']->getClientOriginalExtension();
                $image->storeAs('images/users', $imageName, 'public');
            }
            if ($request->remove_image == true) {
                if ($user->image) {
                    Storage::disk('public')->delete('images/users/' . $user->image);
                }
                $imageName = null;
            }

            $user->update([
                'name' => $validatedData['name'],
                'email' => $validatedData['email'],
                'image' => $imageName,
                'phone' => $validatedData['phone'],
                'address' => $validatedData['address'],
            ]);

            return Redirect::route('profile.index')->with('success', 'Profile updated successfully.');
        } catch (\Exception $e) {
            Log::error('Failed to update profile: ' . $e->getMessage());
            return Redirect::route('profile.edit')->with('error', 'Failed to update profile.');
        }
    }

    /**
     * Display the form to edit the user's password.
     */
    public function editPassword(): Response
    {
        return Inertia::render('Dashboard/Profile/Password', [
            'user' => Auth::user(),
        ]);
    }

    /**
     * Update the user's password.
     */
    public function updatePassword(UpdatePasswordRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();

        /**
         * @var User $user
         */
        $user = Auth::user();

        if (!Hash::check($validatedData['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => ['Kata sandi saat ini tidak cocok.'],
            ]);
        }
        $user->update([
            'password' => Hash::make($validatedData['password']),
        ]);
        return back()->with('status', 'Password updated successfully.');
    }
}
