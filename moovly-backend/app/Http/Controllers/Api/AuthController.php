<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Notifications\EmailVerification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users,username',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6|confirmed',
        ], [
            'firstName.required' => 'Le prénom est requis.',
            'lastName.required' => 'Le nom est requis.',
            'username.required' => 'Le nom d\'utilisateur est requis.',
            'username.unique' => 'Ce nom d\'utilisateur est déjà pris. Veuillez en choisir un autre.',
            'email.required' => 'L\'email est requis.',
            'email.email' => 'Veuillez entrer un email valide.',
            'email.unique' => 'Cet email est déjà utilisé. Veuillez utiliser un autre email.',
            'password.required' => 'Le mot de passe est requis.',
            'password.min' => 'Le mot de passe doit contenir au moins 6 caractères.',
            'password.confirmed' => 'Les mots de passe ne correspondent pas.',
        ]);

        // Vérifier si l'utilisateur est un admin (par email ou autre critère)
        // Les admins ont leur email automatiquement vérifié
        $isAdmin = false;
        $adminEmails = ['diembidaniel@gmail.com']; // Liste des emails admin
        
        if (in_array(strtolower($request->email), array_map('strtolower', $adminEmails))) {
            $isAdmin = true;
        }

        // Générer un code de vérification à 6 chiffres (seulement pour les non-admins)
        $verificationCode = $isAdmin ? null : str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
        $verificationCodeExpiresAt = $isAdmin ? null : now()->addMinutes(15);
        $emailVerifiedAt = $isAdmin ? now() : null;

        $user = User::create([
            'first_name' => $request->firstName,
            'last_name' => $request->lastName,
            'name' => $request->firstName . ' ' . $request->lastName,
            'username' => $request->username,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'level' => 'beginner',
            'points' => 0,
            'progress' => 0,
            'status' => 'Actif',
            'role' => $isAdmin ? 'admin' : 'user',
            'verification_code' => $verificationCode,
            'verification_code_expires_at' => $verificationCodeExpiresAt,
            'email_verified_at' => $emailVerifiedAt,
        ]);

        // Envoyer l'email de vérification seulement si ce n'est pas un admin
        if (!$isAdmin) {
            try {
                $user->notify(new EmailVerification($verificationCode));
                Log::info('Email de vérification envoyé', ['user_id' => $user->id, 'email' => $user->email]);
            } catch (\Exception $e) {
                Log::error('Erreur lors de l\'envoi de l\'email de vérification', [
                    'user_id' => $user->id,
                    'email' => $user->email,
                    'error' => $e->getMessage()
                ]);
            }
        } else {
            Log::info('Utilisateur admin créé - email automatiquement vérifié', ['user_id' => $user->id, 'email' => $user->email]);
        }

        return response()->json([
            'message' => $isAdmin 
                ? 'Inscription réussie. Votre compte admin a été créé et votre email est vérifié.' 
                : 'Inscription réussie. Un code de vérification a été envoyé à votre adresse email.',
            'user' => $user,
            'requires_verification' => !$isAdmin,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)
                    ->orWhere('email', $request->username)
                    ->first();

        if (!$user) {
            return response()->json([
                'message' => 'Identifiants incorrects. Vérifiez votre nom d\'utilisateur/email et votre mot de passe.',
            ], 401);
        }

        if (!Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Identifiants incorrects. Le mot de passe est invalide.',
            ], 401);
        }

        // Vérifier si l'email est vérifié
        if (!$user->email_verified_at) {
            return response()->json([
                'message' => 'Votre email n\'a pas été vérifié. Veuillez vérifier votre email avant de vous connecter.',
                'requires_verification' => true,
                'user_id' => $user->id,
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie',
        ]);
    }

    public function verifyEmail(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required|string|size:6',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'Aucun utilisateur trouvé avec cet email.',
            ], 404);
        }

        // Vérifier si l'email est déjà vérifié
        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'Cet email est déjà vérifié.',
            ], 400);
        }

        // Vérifier le code
        if ($user->verification_code !== $request->code) {
            return response()->json([
                'message' => 'Code de vérification incorrect.',
            ], 400);
        }

        // Vérifier si le code a expiré
        if ($user->verification_code_expires_at && now()->greaterThan($user->verification_code_expires_at)) {
            return response()->json([
                'message' => 'Le code de vérification a expiré. Veuillez demander un nouveau code.',
            ], 400);
        }

        // Vérifier l'email
        $user->email_verified_at = now();
        $user->verification_code = null;
        $user->verification_code_expires_at = null;
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Email vérifié avec succès !',
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function resendVerificationCode(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'Aucun utilisateur trouvé avec cet email.',
            ], 404);
        }

        // Vérifier si l'email est déjà vérifié
        if ($user->email_verified_at) {
            return response()->json([
                'message' => 'Cet email est déjà vérifié.',
            ], 400);
        }

        // Générer un nouveau code
        $verificationCode = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
        $verificationCodeExpiresAt = now()->addMinutes(15);

        $user->verification_code = $verificationCode;
        $user->verification_code_expires_at = $verificationCodeExpiresAt;
        $user->save();

        // Envoyer l'email de vérification
        try {
            $user->notify(new EmailVerification($verificationCode));
            Log::info('Code de vérification renvoyé', ['user_id' => $user->id, 'email' => $user->email]);
        } catch (\Exception $e) {
            Log::error('Erreur lors de l\'envoi du code de vérification', [
                'user_id' => $user->id,
                'email' => $user->email,
                'error' => $e->getMessage()
            ]);
            return response()->json([
                'message' => 'Erreur lors de l\'envoi de l\'email. Veuillez réessayer plus tard.',
            ], 500);
        }

        return response()->json([
            'message' => 'Un nouveau code de vérification a été envoyé à votre adresse email.',
        ]);
    }

    public function user(Request $request)
    {
        $user = $request->user();
        
        if (!$user) {
            return response()->json(['message' => 'Non authentifié'], 401);
        }
        
        // Ajouter les informations de progression
        $userData = $user->toArray();
        $userData['level_progress'] = $user->getLevelProgressInfo();
        
        return response()->json($userData);
    }
}
