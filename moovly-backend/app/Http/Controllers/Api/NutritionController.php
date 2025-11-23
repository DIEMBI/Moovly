<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\NutritionPlan;
use App\Models\MealAnalysis;
use App\Services\EdamamService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NutritionController extends Controller
{
    protected $edamamService;

    public function __construct(EdamamService $edamamService)
    {
        $this->edamamService = $edamamService;
    }
    /**
     * Afficher la liste des plans nutritionnels de l'utilisateur
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $query = NutritionPlan::where('user_id', $user->id);

        // Filtres optionnels
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        if ($request->has('current') && $request->current) {
            $query->current();
        }

        $plans = $query->orderBy('start_date', 'desc')->get();

        return response()->json($plans);
    }

    /**
     * Créer un nouveau plan nutritionnel
     */
    public function store(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'type' => 'nullable|in:weight_loss,muscle_gain,maintenance,performance,custom',
            'target_calories' => 'nullable|integer|min:800|max:5000',
            'target_protein' => 'nullable|integer|min:0|max:500',
            'target_carbs' => 'nullable|integer|min:0|max:1000',
            'target_fats' => 'nullable|integer|min:0|max:300',
            'meals' => 'nullable|array',
            'daily_meals' => 'nullable|array',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after:start_date',
            'duration_weeks' => 'nullable|integer|min:1|max:52',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $plan = NutritionPlan::create([
            'user_id' => $user->id,
            'title' => $request->title,
            'description' => $request->description,
            'type' => $request->type ?? 'custom',
            'status' => 'active',
            'target_calories' => $request->target_calories,
            'target_protein' => $request->target_protein,
            'target_carbs' => $request->target_carbs,
            'target_fats' => $request->target_fats,
            'meals' => $request->meals,
            'daily_meals' => $request->daily_meals,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'duration_weeks' => $request->duration_weeks,
            'notes' => $request->notes,
        ]);

        return response()->json([
            'message' => 'Plan nutritionnel créé avec succès',
            'plan' => $plan->load('user:id,name,email'),
        ], 201);
    }

    /**
     * Afficher un plan nutritionnel spécifique
     */
    public function show(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = NutritionPlan::where('user_id', $user->id)->findOrFail($id);

        return response()->json($plan->load('user:id,name,email'));
    }

    /**
     * Mettre à jour un plan nutritionnel
     */
    public function update(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = NutritionPlan::where('user_id', $user->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'type' => 'nullable|in:weight_loss,muscle_gain,maintenance,performance,custom',
            'status' => 'nullable|in:active,completed,archived',
            'target_calories' => 'nullable|integer|min:800|max:5000',
            'target_protein' => 'nullable|integer|min:0|max:500',
            'target_carbs' => 'nullable|integer|min:0|max:1000',
            'target_fats' => 'nullable|integer|min:0|max:300',
            'meals' => 'nullable|array',
            'daily_meals' => 'nullable|array',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after:start_date',
            'duration_weeks' => 'nullable|integer|min:1|max:52',
            'progress' => 'nullable|array',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $plan->update($request->only([
            'title',
            'description',
            'type',
            'status',
            'target_calories',
            'target_protein',
            'target_carbs',
            'target_fats',
            'meals',
            'daily_meals',
            'start_date',
            'end_date',
            'duration_weeks',
            'progress',
            'notes',
        ]));

        return response()->json([
            'message' => 'Plan nutritionnel mis à jour avec succès',
            'plan' => $plan->load('user:id,name,email'),
        ]);
    }

    /**
     * Supprimer un plan nutritionnel
     */
    public function destroy(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = NutritionPlan::where('user_id', $user->id)->findOrFail($id);
        $plan->delete();

        return response()->json([
            'message' => 'Plan nutritionnel supprimé avec succès',
        ]);
    }

    /**
     * Mettre à jour la progression d'un plan
     */
    public function updateProgress(Request $request, string $id)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $plan = NutritionPlan::where('user_id', $user->id)->findOrFail($id);

        $validator = Validator::make($request->all(), [
            'progress' => 'required|array',
            'date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $currentProgress = $plan->progress ?? [];
        $date = $request->date ?? now()->toDateString();
        
        // Ajouter ou mettre à jour la progression pour la date
        $currentProgress[$date] = $request->progress;

        $plan->update([
            'progress' => $currentProgress,
        ]);

        return response()->json([
            'message' => 'Progression mise à jour avec succès',
            'plan' => $plan->load('user:id,name,email'),
        ]);
    }

    /**
     * Obtenir les statistiques nutritionnelles de l'utilisateur
     */
    public function statistics(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $totalPlans = NutritionPlan::where('user_id', $user->id)->count();
        $activePlans = NutritionPlan::where('user_id', $user->id)->where('status', 'active')->count();
        $completedPlans = NutritionPlan::where('user_id', $user->id)->where('status', 'completed')->count();
        $currentPlans = NutritionPlan::where('user_id', $user->id)->current()->count();

        // Calculer la moyenne des calories cibles
        $avgCalories = NutritionPlan::where('user_id', $user->id)
            ->whereNotNull('target_calories')
            ->avg('target_calories');

        return response()->json([
            'total_plans' => $totalPlans,
            'active_plans' => $activePlans,
            'completed_plans' => $completedPlans,
            'current_plans' => $currentPlans,
            'average_target_calories' => $avgCalories ? round($avgCalories, 0) : null,
            'completion_rate' => $totalPlans > 0 ? round(($completedPlans / $totalPlans) * 100, 2) : 0,
        ]);
    }

    /**
     * Générer un plan alimentaire personnalisé sur 7 jours
     */
    public function generateWeeklyPlan(Request $request)
    {
        $user = $request->user();
        
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'target_calories' => 'required|integer|min:1200|max:4000',
            'target_protein' => 'nullable|integer|min:50|max:300',
            'target_carbs' => 'nullable|integer|min:100|max:600',
            'target_fats' => 'nullable|integer|min:30|max:150',
            'preferences' => 'nullable|array',
            'allergies' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Calculer les macros si non fournis
        $targetCalories = $request->target_calories;
        $targetProtein = $request->target_protein ?? round($targetCalories * 0.25 / 4); // 25% de calories en protéines
        $targetCarbs = $request->target_carbs ?? round($targetCalories * 0.45 / 4); // 45% en glucides
        $targetFats = $request->target_fats ?? round($targetCalories * 0.30 / 9); // 30% en lipides

        // Générer un plan sur 7 jours
        $weeklyPlan = $this->generateMealPlan($targetCalories, $targetProtein, $targetCarbs, $targetFats, $request->preferences ?? [], $request->allergies ?? []);

        return response()->json([
            'message' => 'Plan alimentaire généré avec succès',
            'weekly_plan' => $weeklyPlan,
            'targets' => [
                'calories' => $targetCalories,
                'protein' => $targetProtein,
                'carbs' => $targetCarbs,
                'fats' => $targetFats,
            ],
        ]);
    }

    /**
     * Obtenir des suggestions de repas alternatifs
     */
    public function getMealSuggestions(Request $request)
    {
        $user = $request->user();
        
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'meal_type' => 'required|in:breakfast,lunch,dinner,snack',
            'calories' => 'required|integer|min:100|max:1000',
            'protein' => 'nullable|integer|min:0|max:100',
            'preferences' => 'nullable|array',
            'allergies' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        $suggestions = $this->getAlternativeMeals(
            $request->meal_type,
            $request->calories,
            $request->protein,
            $request->preferences ?? [],
            $request->allergies ?? []
        );

        return response()->json([
            'suggestions' => $suggestions,
        ]);
    }

    /**
     * Obtenir le tableau de bord de suivi nutritionnel
     */
    public function getDashboard(Request $request)
    {
        $user = $request->user();
        
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La nutrition avancée est réservée aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        // Récupérer le plan actif
        $activePlan = NutritionPlan::where('user_id', $user->id)
            ->where('status', 'active')
            ->current()
            ->first();

        $dashboard = [
            'active_plan' => $activePlan ? [
                'id' => $activePlan->id,
                'title' => $activePlan->title,
                'target_calories' => $activePlan->target_calories,
                'target_protein' => $activePlan->target_protein,
                'target_carbs' => $activePlan->target_carbs,
                'target_fats' => $activePlan->target_fats,
            ] : null,
            'weekly_summary' => $this->getWeeklySummary($user->id),
            'progress_trend' => $this->getProgressTrend($user->id),
            'macro_distribution' => $this->getMacroDistribution($user->id),
        ];

        return response()->json($dashboard);
    }

    /**
     * Générer un plan de repas pour 7 jours avec Edamam
     */
    private function generateMealPlan($calories, $protein, $carbs, $fats, $preferences = [], $allergies = [])
    {
        // Repas de fallback si Edamam échoue
        $fallbackMeals = [
            'breakfast' => [
                ['name' => 'Oeufs brouillés avec légumes', 'calories' => 350, 'protein' => 25, 'carbs' => 15, 'fats' => 20],
                ['name' => 'Porridge aux fruits', 'calories' => 300, 'protein' => 12, 'carbs' => 50, 'fats' => 8],
                ['name' => 'Toast avocat et œuf', 'calories' => 400, 'protein' => 18, 'carbs' => 35, 'fats' => 22],
            ],
            'lunch' => [
                ['name' => 'Poulet grillé avec riz et légumes', 'calories' => 550, 'protein' => 45, 'carbs' => 60, 'fats' => 15],
                ['name' => 'Salade de quinoa et légumineuses', 'calories' => 450, 'protein' => 20, 'carbs' => 65, 'fats' => 12],
                ['name' => 'Saumon avec patate douce', 'calories' => 500, 'protein' => 35, 'carbs' => 45, 'fats' => 18],
            ],
            'dinner' => [
                ['name' => 'Dinde avec légumes rôtis', 'calories' => 400, 'protein' => 40, 'carbs' => 30, 'fats' => 12],
                ['name' => 'Poisson blanc avec quinoa', 'calories' => 450, 'protein' => 35, 'carbs' => 50, 'fats' => 15],
                ['name' => 'Légumes sautés au tofu', 'calories' => 350, 'protein' => 25, 'carbs' => 40, 'fats' => 10],
            ],
            'snack' => [
                ['name' => 'Yaourt grec avec fruits', 'calories' => 150, 'protein' => 15, 'carbs' => 20, 'fats' => 3],
                ['name' => 'Noix et fruits secs', 'calories' => 200, 'protein' => 8, 'carbs' => 15, 'fats' => 12],
                ['name' => 'Smoothie protéiné', 'calories' => 250, 'protein' => 20, 'carbs' => 30, 'fats' => 5],
            ],
        ];

        $weeklyPlan = [];
        $days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

        // Calculer les calories par repas (approximatif)
        $caloriesPerMeal = [
            'breakfast' => round($calories * 0.25), // 25% pour le petit-déjeuner
            'lunch' => round($calories * 0.35),     // 35% pour le déjeuner
            'dinner' => round($calories * 0.30),     // 30% pour le dîner
            'snack' => round($calories * 0.10),      // 10% pour la collation
        ];

        $proteinPerMeal = [
            'breakfast' => round($protein * 0.25),
            'lunch' => round($protein * 0.35),
            'dinner' => round($protein * 0.30),
            'snack' => round($protein * 0.10),
        ];

        for ($i = 0; $i < 7; $i++) {
            $dayPlan = [];
            $dayCalories = 0;
            $dayProtein = 0;
            $dayCarbs = 0;
            $dayFats = 0;

            foreach (['breakfast', 'lunch', 'dinner', 'snack'] as $mealType) {
                $targetCal = $caloriesPerMeal[$mealType];
                $targetProt = $proteinPerMeal[$mealType];
                
                // Essayer d'obtenir des repas depuis Edamam
                $mealOptions = $this->edamamService->searchMealsByMacros(
                    $mealType,
                    $targetCal,
                    $targetProt,
                    $preferences
                );

                // Si Edamam ne retourne pas de résultats, utiliser les repas de fallback
                if (empty($mealOptions)) {
                    $mealOptions = $fallbackMeals[$mealType] ?? [];
                }

                if (!empty($mealOptions)) {
                    $selectedMeal = $mealOptions[array_rand($mealOptions)];
                    
                    // Ajuster les valeurs pour correspondre aux objectifs du jour
                    $calorieRatio = $targetCal / max($selectedMeal['calories'], 1);
                    
                    $dayPlan[$mealType] = [
                        'name' => $selectedMeal['name'],
                        'calories' => round($selectedMeal['calories'] * $calorieRatio),
                        'protein' => round($selectedMeal['protein'] * $calorieRatio),
                        'carbs' => round($selectedMeal['carbs'] * $calorieRatio),
                        'fats' => round($selectedMeal['fats'] * $calorieRatio),
                        'image' => $selectedMeal['image'] ?? null,
                        'brand' => $selectedMeal['brand'] ?? null,
                    ];
                } else {
                    // Fallback ultime
                    $fallback = $fallbackMeals[$mealType][0] ?? [
                        'name' => 'Repas équilibré',
                        'calories' => $targetCal,
                        'protein' => $targetProt,
                        'carbs' => round($targetCal * 0.4 / 4),
                        'fats' => round($targetCal * 0.3 / 9),
                    ];
                    
                    $dayPlan[$mealType] = $fallback;
                }

                $dayCalories += $dayPlan[$mealType]['calories'];
                $dayProtein += $dayPlan[$mealType]['protein'];
                $dayCarbs += $dayPlan[$mealType]['carbs'];
                $dayFats += $dayPlan[$mealType]['fats'];
            }

            // Ajustement final pour correspondre exactement aux objectifs
            $calorieRatio = $calories / max($dayCalories, 1);
            $proteinRatio = $protein / max($dayProtein * 7, 1);
            $carbsRatio = $carbs / max($dayCarbs * 7, 1);
            $fatsRatio = $fats / max($dayFats * 7, 1);

            foreach ($dayPlan as $mealType => $meal) {
                $dayPlan[$mealType] = [
                    'name' => $meal['name'],
                    'calories' => round($meal['calories'] * $calorieRatio),
                    'protein' => round($meal['protein'] * $proteinRatio),
                    'carbs' => round($meal['carbs'] * $carbsRatio),
                    'fats' => round($meal['fats'] * $fatsRatio),
                    'image' => $meal['image'] ?? null,
                    'brand' => $meal['brand'] ?? null,
                ];
            }

            $weeklyPlan[$days[$i]] = [
                'date' => now()->addDays($i)->format('Y-m-d'),
                'meals' => $dayPlan,
                'total' => [
                    'calories' => array_sum(array_column($dayPlan, 'calories')),
                    'protein' => array_sum(array_column($dayPlan, 'protein')),
                    'carbs' => array_sum(array_column($dayPlan, 'carbs')),
                    'fats' => array_sum(array_column($dayPlan, 'fats')),
                ],
            ];
        }

        return $weeklyPlan;
    }

    /**
     * Obtenir des repas alternatifs avec Edamam
     */
    private function getAlternativeMeals($mealType, $calories, $protein, $preferences = [], $allergies = [])
    {
        // Essayer d'obtenir des suggestions depuis Edamam
        $suggestions = $this->edamamService->searchMealsByMacros(
            $mealType,
            $calories,
            $protein,
            $preferences
        );

        // Si Edamam ne retourne pas assez de résultats, utiliser les fallbacks
        if (count($suggestions) < 3) {
            $fallbackAlternatives = [
                'breakfast' => [
                    ['name' => 'Oeufs brouillés avec légumes', 'calories' => 350, 'protein' => 25, 'carbs' => 15, 'fats' => 20],
                    ['name' => 'Porridge aux fruits', 'calories' => 300, 'protein' => 12, 'carbs' => 50, 'fats' => 8],
                    ['name' => 'Toast avocat et œuf', 'calories' => 400, 'protein' => 18, 'carbs' => 35, 'fats' => 22],
                    ['name' => 'Smoothie bowl', 'calories' => 320, 'protein' => 15, 'carbs' => 45, 'fats' => 10],
                ],
                'lunch' => [
                    ['name' => 'Poulet grillé avec riz', 'calories' => 550, 'protein' => 45, 'carbs' => 60, 'fats' => 15],
                    ['name' => 'Salade de quinoa', 'calories' => 450, 'protein' => 20, 'carbs' => 65, 'fats' => 12],
                    ['name' => 'Saumon avec patate douce', 'calories' => 500, 'protein' => 35, 'carbs' => 45, 'fats' => 18],
                    ['name' => 'Wrap au thon', 'calories' => 480, 'protein' => 30, 'carbs' => 50, 'fats' => 16],
                ],
                'dinner' => [
                    ['name' => 'Dinde avec légumes', 'calories' => 400, 'protein' => 40, 'carbs' => 30, 'fats' => 12],
                    ['name' => 'Poisson blanc avec quinoa', 'calories' => 450, 'protein' => 35, 'carbs' => 50, 'fats' => 15],
                    ['name' => 'Légumes sautés au tofu', 'calories' => 350, 'protein' => 25, 'carbs' => 40, 'fats' => 10],
                    ['name' => 'Pâtes complètes au poulet', 'calories' => 520, 'protein' => 38, 'carbs' => 55, 'fats' => 14],
                ],
                'snack' => [
                    ['name' => 'Yaourt grec avec fruits', 'calories' => 150, 'protein' => 15, 'carbs' => 20, 'fats' => 3],
                    ['name' => 'Noix et fruits secs', 'calories' => 200, 'protein' => 8, 'carbs' => 15, 'fats' => 12],
                    ['name' => 'Smoothie protéiné', 'calories' => 250, 'protein' => 20, 'carbs' => 30, 'fats' => 5],
                    ['name' => 'Barre protéinée', 'calories' => 180, 'protein' => 18, 'carbs' => 20, 'fats' => 4],
                ],
            ];

            $fallbackSuggestions = $fallbackAlternatives[$mealType] ?? [];
            
            // Filtrer les fallbacks par calories
            $fallbackSuggestions = array_filter($fallbackSuggestions, function($meal) use ($calories) {
                return abs($meal['calories'] - $calories) <= 100;
            });

            // Combiner avec les suggestions Edamam
            $suggestions = array_merge($suggestions, $fallbackSuggestions);
        }

        // Trier par similarité de calories et protéines
        usort($suggestions, function($a, $b) use ($calories, $protein) {
            $calorieDiffA = abs($a['calories'] - $calories);
            $calorieDiffB = abs($b['calories'] - $calories);
            
            if ($calorieDiffA !== $calorieDiffB) {
                return $calorieDiffA <=> $calorieDiffB;
            }
            
            $proteinDiffA = abs($a['protein'] - $protein);
            $proteinDiffB = abs($b['protein'] - $protein);
            return $proteinDiffA <=> $proteinDiffB;
        });

        return array_slice($suggestions, 0, 3); // Retourner les 3 meilleures suggestions
    }

    /**
     * Obtenir le résumé hebdomadaire
     */
    private function getWeeklySummary($userId)
    {
        $plan = NutritionPlan::where('user_id', $userId)
            ->where('status', 'active')
            ->current()
            ->first();

        if (!$plan || !$plan->progress) {
            return null;
        }

        $progress = $plan->progress;
        $last7Days = [];
        
        for ($i = 6; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            if (isset($progress[$date])) {
                $last7Days[] = [
                    'date' => $date,
                    'calories' => $progress[$date]['calories_consumed'] ?? 0,
                    'protein' => $progress[$date]['protein'] ?? 0,
                    'carbs' => $progress[$date]['carbs'] ?? 0,
                    'fats' => $progress[$date]['fats'] ?? 0,
                ];
            }
        }

        return $last7Days;
    }

    /**
     * Obtenir la tendance de progression
     */
    private function getProgressTrend($userId)
    {
        $plan = NutritionPlan::where('user_id', $userId)
            ->where('status', 'active')
            ->current()
            ->first();

        if (!$plan || !$plan->progress) {
            return null;
        }

        $progress = $plan->progress;
        $targetCalories = $plan->target_calories ?? 2000;
        
        $trend = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            if (isset($progress[$date])) {
                $consumed = $progress[$date]['calories_consumed'] ?? 0;
                $trend[] = [
                    'date' => $date,
                    'consumed' => $consumed,
                    'target' => $targetCalories,
                    'percentage' => $targetCalories > 0 ? round(($consumed / $targetCalories) * 100) : 0,
                ];
            }
        }

        return $trend;
    }

    /**
     * Obtenir la distribution des macros
     */
    private function getMacroDistribution($userId)
    {
        $plan = NutritionPlan::where('user_id', $userId)
            ->where('status', 'active')
            ->current()
            ->first();

        if (!$plan || !$plan->progress) {
            return null;
        }

        $progress = $plan->progress;
        $totalProtein = 0;
        $totalCarbs = 0;
        $totalFats = 0;
        $days = 0;

        foreach ($progress as $date => $data) {
            if (strtotime($date) >= strtotime('-7 days')) {
                $totalProtein += $data['protein'] ?? 0;
                $totalCarbs += $data['carbs'] ?? 0;
                $totalFats += $data['fats'] ?? 0;
                $days++;
            }
        }

        if ($days === 0) {
            return null;
        }

        $avgProtein = round($totalProtein / $days);
        $avgCarbs = round($totalCarbs / $days);
        $avgFats = round($totalFats / $days);

        return [
            'protein' => $avgProtein,
            'carbs' => $avgCarbs,
            'fats' => $avgFats,
            'target_protein' => $plan->target_protein,
            'target_carbs' => $plan->target_carbs,
            'target_fats' => $plan->target_fats,
        ];
    }

    /**
     * Analyser un repas saisi par l'utilisateur
     * Retourne les informations nutritionnelles, avantages et inconvénients
     */
    public function analyzeNutrition(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'L\'analyse nutritionnelle est réservée aux abonnés Premium. Veuillez mettre à niveau votre abonnement.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'ingredients' => 'required|array|min:1',
            'ingredients.*' => 'required|string|max:500', // Augmenté pour supporter les formats avec quantités
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            // Analyser les ingrédients avec Edamam
            $ingredients = $request->ingredients;
            
            // Vérifier que les ingrédients ne sont pas vides
            $ingredients = array_filter($ingredients, function($ing) {
                return !empty(trim($ing));
            });
            
            if (empty($ingredients)) {
                return response()->json([
                    'message' => 'Veuillez fournir au moins un ingrédient valide.',
                ], 422);
            }
            
            // Réindexer le tableau
            $ingredients = array_values($ingredients);
            
            \Log::info('Analyse nutritionnelle - Ingrédients reçus: ' . json_encode($ingredients));
            
            $analysis = $this->edamamService->analyzeNutrition($ingredients);

            // Vérifier si c'est une erreur de type "no_valid_ingredients"
            if (is_array($analysis) && isset($analysis['error']) && $analysis['error'] === 'no_valid_ingredients') {
                return response()->json([
                    'message' => $analysis['message'],
                    'excluded_ingredients' => $analysis['excluded_ingredients'] ?? [],
                    'error_type' => 'no_valid_ingredients',
                ], 422);
            }

            if (!$analysis) {
                \Log::error('Analyse nutritionnelle - Edamam a retourné null pour les ingrédients: ' . json_encode($ingredients));
                return response()->json([
                    'message' => 'Impossible d\'analyser les ingrédients. Vérifiez que les ingrédients sont correctement saisis (ex: "poulet", "200g de riz", "légumes").',
                    'debug' => config('app.debug') ? 'Edamam API a retourné null' : null,
                ], 500);
            }

            // Générer les avantages et inconvénients basés sur les valeurs nutritionnelles
            $insights = $this->generateNutritionInsights($analysis);
            
            // Préparer la réponse avec les informations sur les ingrédients exclus
            $response = [
                'nutrition' => $analysis,
                'insights' => $insights,
                'ingredients' => $ingredients,
            ];
            
            // Ajouter les informations sur les ingrédients exclus si présents
            if (isset($analysis['excluded_ingredients'])) {
                $response['excluded_ingredients'] = $analysis['excluded_ingredients'];
                $response['excluded_count'] = $analysis['excluded_count'] ?? count($analysis['excluded_ingredients']);
            }

            return response()->json($response);
        } catch (\Exception $e) {
            \Log::error('Erreur lors de l\'analyse nutritionnelle: ' . $e->getMessage());
            \Log::error('Stack trace: ' . $e->getTraceAsString());
            return response()->json([
                'message' => 'Erreur lors de l\'analyse nutritionnelle',
                'error' => config('app.debug') ? $e->getMessage() : 'Une erreur est survenue lors de l\'analyse',
            ], 500);
        }
    }

    /**
     * Sauvegarder une analyse de repas
     */
    public function saveMealAnalysis(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La sauvegarde d\'analyses est réservée aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'nullable|string|max:255',
            'ingredients' => 'required|array|min:1',
            'nutrition' => 'required|array',
            'insights' => 'required|array',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Erreur de validation',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            $mealAnalysis = MealAnalysis::create([
                'user_id' => $user->id,
                'title' => $request->title ?? 'Analyse du ' . now()->format('d/m/Y à H:i'),
                'ingredients' => $request->ingredients,
                'nutrition' => $request->nutrition,
                'insights' => $request->insights,
                'notes' => $request->notes,
            ]);

            return response()->json([
                'message' => 'Analyse sauvegardée avec succès',
                'analysis' => $mealAnalysis,
            ], 201);
        } catch (\Exception $e) {
            \Log::error('Erreur lors de la sauvegarde de l\'analyse: ' . $e->getMessage());
            return response()->json([
                'message' => 'Erreur lors de la sauvegarde',
                'error' => config('app.debug') ? $e->getMessage() : 'Une erreur est survenue',
            ], 500);
        }
    }

    /**
     * Récupérer les analyses sauvegardées de l'utilisateur
     */
    public function getMealAnalyses(Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'L\'accès aux analyses est réservé aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        try {
            $analyses = MealAnalysis::where('user_id', $user->id)
                ->orderBy('created_at', 'desc')
                ->paginate($request->get('per_page', 10));

            return response()->json($analyses);
        } catch (\Exception $e) {
            \Log::error('Erreur lors de la récupération des analyses: ' . $e->getMessage());
            return response()->json([
                'message' => 'Erreur lors de la récupération',
                'error' => config('app.debug') ? $e->getMessage() : 'Une erreur est survenue',
            ], 500);
        }
    }

    /**
     * Récupérer une analyse spécifique
     */
    public function getMealAnalysis($id, Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'L\'accès aux analyses est réservé aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        try {
            $analysis = MealAnalysis::where('user_id', $user->id)
                ->findOrFail($id);

            return response()->json($analysis);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Analyse non trouvée',
            ], 404);
        }
    }

    /**
     * Supprimer une analyse
     */
    public function deleteMealAnalysis($id, Request $request)
    {
        $user = $request->user();
        
        // Vérifier l'accès à la nutrition avancée
        if (!$user->canAccessAdvancedNutrition()) {
            return response()->json([
                'message' => 'La suppression d\'analyses est réservée aux abonnés Premium.',
                'upgrade_required' => true,
            ], 403);
        }

        try {
            $analysis = MealAnalysis::where('user_id', $user->id)
                ->findOrFail($id);

            $analysis->delete();

            return response()->json([
                'message' => 'Analyse supprimée avec succès',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Analyse non trouvée',
            ], 404);
        }
    }

    /**
     * Générer des insights (avantages et inconvénients) basés sur l'analyse nutritionnelle
     */
    private function generateNutritionInsights($analysis)
    {
        $advantages = [];
        $disadvantages = [];
        $recommendations = [];

        $calories = $analysis['calories'] ?? 0;
        $protein = $analysis['protein'] ?? 0;
        $carbs = $analysis['carbs'] ?? 0;
        $fats = $analysis['fats'] ?? 0;
        $fiber = $analysis['fiber'] ?? 0;
        $sugar = $analysis['sugar'] ?? 0;

        // Calculer les pourcentages de macros
        $proteinCalories = $protein * 4;
        $carbsCalories = $carbs * 4;
        $fatsCalories = $fats * 9;
        $totalMacroCalories = $proteinCalories + $carbsCalories + $fatsCalories;
        
        $proteinPercent = $totalMacroCalories > 0 ? ($proteinCalories / $totalMacroCalories) * 100 : 0;
        $carbsPercent = $totalMacroCalories > 0 ? ($carbsCalories / $totalMacroCalories) * 100 : 0;
        $fatsPercent = $totalMacroCalories > 0 ? ($fatsCalories / $totalMacroCalories) * 100 : 0;

        // Analyser les protéines
        if ($protein >= 30) {
            $advantages[] = '💪 Excellente source de protéines pour la construction musculaire';
        } elseif ($protein >= 20) {
            $advantages[] = '💪 Bonne teneur en protéines';
        } elseif ($protein >= 10) {
            $advantages[] = '💪 Teneur modérée en protéines';
        } else {
            $disadvantages[] = '⚠️ TROP FAIBLE EN PROTÉINES - Ajoutez des sources de protéines (viande, poisson, œufs, légumineuses)';
        }

        // Analyser les glucides
        if ($carbs >= 60) {
            $advantages[] = '⚡ Excellente source d\'énergie pour l\'activité physique';
        } elseif ($carbs >= 40) {
            $advantages[] = '⚡ Bonne source d\'énergie';
        } elseif ($carbs < 20) {
            $disadvantages[] = '⚠️ TROP FAIBLE EN GLUCIDES - Peut causer de la fatigue et des baisses d\'énergie';
        } elseif ($carbs > 100) {
            $disadvantages[] = '⚠️ TROP DE GLUCIDES - Réduisez les portions de féculents (riz, pâtes, pain)';
        }

        // Analyser les lipides (graisses)
        if ($fats > 50) {
            $disadvantages[] = '⚠️ TROP DE GRAISSES - Ce repas est très riche en lipides, consommez avec modération';
            $recommendations[] = '💡 Réduisez les matières grasses (huile, beurre, fromage) ou choisissez des alternatives plus légères';
        } elseif ($fats > 40) {
            $disadvantages[] = '⚠️ TENEUR ÉLEVÉE EN GRAISSES - Surveillez votre consommation totale de lipides dans la journée';
        } elseif ($fats >= 10 && $fats <= 30) {
            $advantages[] = '🥑 Teneur en lipides équilibrée';
        } elseif ($fats < 5) {
            $disadvantages[] = '⚠️ TROP FAIBLE EN GRAISSES - Les lipides sont essentiels pour l\'absorption des vitamines';
        }

        // Analyser le pourcentage de graisses
        if ($fatsPercent > 45) {
            $disadvantages[] = '⚠️ TROP DE GRAISSES dans la répartition - Plus de 45% des calories viennent des lipides';
        } elseif ($fatsPercent < 15) {
            $disadvantages[] = '⚠️ TROP PEU DE GRAISSES dans la répartition - Moins de 15% des calories viennent des lipides';
        }

        // Analyser les fibres
        if ($fiber >= 8) {
            $advantages[] = '🌾 Excellente teneur en fibres pour la digestion et la satiété';
        } elseif ($fiber >= 5) {
            $advantages[] = '🌾 Bonne teneur en fibres';
        } elseif ($fiber < 3) {
            $disadvantages[] = '⚠️ TROP FAIBLE EN FIBRES - Ajoutez des légumes, fruits ou céréales complètes';
        }

        // Analyser les sucres
        if ($sugar > 40) {
            $disadvantages[] = '⚠️ TROP DE SUCRES - Teneur très élevée en sucres, à consommer avec modération';
            $recommendations[] = '💡 Réduisez les sucres ajoutés et les aliments sucrés pour une meilleure santé';
        } elseif ($sugar > 30) {
            $disadvantages[] = '⚠️ TENEUR ÉLEVÉE EN SUCRES - Surveillez votre consommation de sucre';
        } elseif ($sugar <= 10) {
            $advantages[] = '✅ Faible teneur en sucres - excellent pour la santé';
        }

        // Analyser les calories
        if ($calories >= 400 && $calories <= 600) {
            $advantages[] = '🔥 Portion calorique équilibrée pour un repas principal';
        } elseif ($calories > 1000) {
            $disadvantages[] = '⚠️ REPAS TRÈS CALORIQUE - Plus de 1000 kcal, adaptez la portion selon vos objectifs';
            $recommendations[] = '💡 Pour perdre du poids, réduisez la portion ou divisez ce repas en deux';
        } elseif ($calories > 800) {
            $disadvantages[] = '⚠️ Repas calorique - Plus de 800 kcal, adaptez selon vos besoins';
        } elseif ($calories < 200) {
            $advantages[] = '✅ Repas léger - parfait pour une collation';
        }

        // Ratio protéines/calories
        if ($calories > 0) {
            $proteinRatio = ($protein * 4) / $calories * 100;
            if ($proteinRatio >= 30) {
                $advantages[] = '💪 Excellent ratio protéines/calories (≥30%) - idéal pour la construction musculaire';
            } elseif ($proteinRatio >= 20) {
                $advantages[] = '💪 Bon ratio protéines/calories';
            } elseif ($proteinRatio < 10) {
                $disadvantages[] = '⚠️ RATIO PROTÉINES/CALORIES TROP FAIBLE - Ajoutez des protéines pour équilibrer';
            }
        }

        // Évaluation globale basée sur tous les critères
        $score = 50; // Score de base
        
        // Points positifs
        $score += count($advantages) * 8;
        
        // Points négatifs
        $score -= count($disadvantages) * 10;
        
        // Ajustements selon les valeurs critiques
        if ($fats > 50) $score -= 15;
        if ($sugar > 40) $score -= 15;
        if ($calories > 1000) $score -= 10;
        if ($protein < 10) $score -= 10;
        if ($fiber >= 8) $score += 5;
        if ($sugar <= 10) $score += 5;
        
        $score = max(0, min(100, $score));

        return [
            'advantages' => $advantages,
            'disadvantages' => $disadvantages,
            'recommendations' => $recommendations,
            'score' => $score,
            'summary' => $this->generateSummary($score, $advantages, $disadvantages),
            'macro_distribution' => [
                'protein_percent' => round($proteinPercent, 1),
                'carbs_percent' => round($carbsPercent, 1),
                'fats_percent' => round($fatsPercent, 1),
            ],
        ];
    }

    /**
     * Générer un résumé basé sur le score et les insights
     */
    private function generateSummary($score, $advantages, $disadvantages)
    {
        if ($score >= 80) {
            return 'Excellent repas équilibré ! 🎉';
        } elseif ($score >= 60) {
            return 'Bon repas avec quelques améliorations possibles 👍';
        } elseif ($score >= 40) {
            return 'Repas acceptable mais peut être amélioré 📊';
        } else {
            return 'Repas à optimiser pour une meilleure nutrition ⚠️';
        }
    }
}
