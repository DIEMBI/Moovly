# Code Optimisé pour la Documentation - ExerciseController

## 📋 Version Finale pour le Mémoire

Ce document contient le code optimisé à inclure dans votre mémoire, avec les bonnes pratiques de documentation académique.

---

## 💻 Code Complet

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use App\Models\UserExercise;
use Illuminate\Http\Request;

class ExerciseController extends Controller
{
    /**
     * Liste des exercices avec recherche et filtres
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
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

    /**
     * Création d'un exercice
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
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

    /**
     * Compléter un exercice (version simplifiée)
     * 
     * @param Request $request
     * @param int $id
     * @return \Illuminate\Http\JsonResponse
     */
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
            ], 403);S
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

```markdown
*Note : Le contrôleur contient également les méthodes CRUD complètes (`show()`, `update()`, `destroy()`). La méthode `complete()` réelle (~190 lignes) inclut une logique métier plus avancée :*

- *Gestion des répétitions avec points réduits (50% pour la deuxième fois, 25% pour la troisième fois et plus)*
- *Calcul automatique de la durée selon le niveau (15 min pour débutant, jusqu'à 60 min pour légende)*
- *Calcul automatique des calories selon le niveau et la catégorie détectée (cardio, musculation, yoga, etc.)*
- *Gestion des messages personnalisés selon le contexte (répétition, niveau atteint, progression)*
- *Mise à jour automatique du niveau utilisateur avec protection si défini manuellement par un admin*
- *Gestion des limitations d'accès selon le type d'abonnement dans la méthode `index()` (Free: 1 exercice/niveau, Basic: 2/niveau, Premium: 3/niveau)*
```

---

## 📄 Version Alternative : Sans Commentaires PHPDoc

Si vous préférez une version plus concise sans les commentaires PHPDoc :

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

## 📊 Statistiques du Code

- **Nombre de lignes :** ~70 lignes (avec commentaires)
- **Nombre de méthodes :** 3 (index, store, complete)
- **Concepts démontrés :**
  - ✅ Requêtes Eloquent avec filtres
  - ✅ Validation des données
  - ✅ Création de ressources
  - ✅ Gestion des erreurs (findOrFail)
  - ✅ Logique métier (vérification de niveau)
  - ✅ Mise à jour de relations (UserExercise)
  - ✅ Réponses JSON structurées

---

## 🎯 Comment Utiliser dans le Mémoire

### Structure Recommandée :

```markdown
#### Exemple de contrôleur Laravel

Le contrôleur `ExerciseController` illustre l'implémentation du pattern MVC dans Laravel. Il gère les opérations CRUD sur les exercices et la logique métier associée.

```php
[Insérer le code ici]
```

*Note : [Insérer la note ici]*
```

### Points à Expliquer dans le Texte :

1. **Méthode `index()`** :
   - Démontre l'utilisation d'Eloquent ORM
   - Montre la gestion des paramètres de requête
   - Illustre les filtres dynamiques

2. **Méthode `store()`** :
   - Démontre la validation des données
   - Montre la création de ressources
   - Illustre les réponses HTTP structurées

3. **Méthode `complete()`** :
   - Démontre la logique métier complexe
   - Montre la gestion des relations (UserExercise)
   - Illustre la mise à jour de plusieurs modèles

---

## ✅ Checklist Avant Inclusion

- [ ] Code formaté correctement (indentation, espaces)
- [ ] Commentaires clairs et pertinents
- [ ] Note enrichie incluse après le code
- [ ] Cohérence avec les autres exemples du mémoire
- [ ] Vérification de la syntaxe PHP
- [ ] Explication textuelle avant/après le code

---

**Date :** 2025-01-XX  
**Version :** 1.0 (Finale)  
**Statut :** ✅ Prêt pour inclusion dans le mémoire

