# Code Prêt à Copier-Coller pour la Documentation

## 📋 Code Final Optimisé

Copiez-collez directement ce code dans votre mémoire :

---

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use App\Models\UserExercise;
use Illuminate\Http\Request;

class ExerciseController extends Controller
{
    public function index(Request $request)
    {
        $query = Exercise::query();

        // Recherche par titre
        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        // Filtre par niveau
        if ($request->has('level')) {
            $query->where('level', $request->level);
        }

        $exercises = $query->orderBy('created_at', 'asc')->get();
        return response()->json($exercises);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'level' => 'required|in:beginner,intermediate,advanced,elite,legend',
            'category' => 'nullable|string',
            'location' => 'nullable|string|max:255',
            'youtube_url' => 'nullable|string',
            'points_reward' => 'nullable|integer|min:0',
        ]);

        $exercise = Exercise::create($validated);

        return response()->json([
            'message' => 'Exercice créé avec succès',
            'exercise' => $exercise,
        ], 201);
    }

    public function complete(Request $request, $id)
    {
        $user = $request->user();
        $exercise = Exercise::findOrFail($id);

        // Vérifier si l'utilisateur peut compléter cet exercice selon son niveau
        if (!$user->canCompleteExerciseLevel($exercise->level)) {
            return response()->json([
                'message' => 'Niveau insuffisant pour compléter cet exercice',
                'user_level' => $user->level,
                'required_level' => $exercise->level,
            ], 403);
        }

        // Créer l'enregistrement de complétion
        $userExercise = UserExercise::create([
            'user_id' => $user->id,
            'exercise_id' => $id,
            'completed_at' => now()->toDateString(),
            'points_earned' => $exercise->points_reward,
        ]);

        // Mettre à jour les statistiques de l'utilisateur
        $user->increment('points', $exercise->points_reward);
        $user->increment('exercises_completed');
        $user->updateLevelFromPoints();

        return response()->json([
            'message' => 'Exercice complété avec succès',
            'points_earned' => $exercise->points_reward,
            'user' => $user,
        ]);
    }
}
```

---

## 📝 Note à Ajouter Après le Code

Copiez-collez cette note juste après le code :

```
*Note : Le contrôleur contient également les méthodes CRUD complètes (`show()`, `update()`, `destroy()`). La méthode `complete()` réelle (~190 lignes) inclut une logique métier plus avancée : gestion des répétitions avec points réduits (50% pour la deuxième fois, 25% pour la troisième fois et plus), calcul automatique de la durée selon le niveau (15 min pour débutant, jusqu'à 60 min pour légende), calcul automatique des calories selon le niveau et la catégorie détectée (cardio, musculation, yoga, etc.), gestion des messages personnalisés selon le contexte (répétition, niveau atteint, progression), mise à jour automatique du niveau utilisateur avec protection si défini manuellement par un admin, et gestion des limitations d'accès selon le type d'abonnement dans la méthode `index()` (Free: 1 exercice/niveau, Basic: 2/niveau, Premium: 3/niveau).*
```

---

## 📊 Résumé

- **3 méthodes** : `index()`, `store()`, `complete()`
- **~70 lignes** de code
- **Concepts démontrés** : Eloquent, Validation, Logique métier, Relations
- **Note enrichie** : Mentionne les fonctionnalités avancées

✅ **Prêt à être inclus dans votre mémoire !**

