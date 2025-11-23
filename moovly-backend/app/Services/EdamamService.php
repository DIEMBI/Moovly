<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use GuzzleHttp\Client;

class EdamamService
{
    protected $appId;
    protected $appKey;
    protected $foodDatabaseUrl;
    protected $nutritionAnalysisUrl;
    protected $recipeSearchUrl;

    public function __construct()
    {
        $this->appId = config('services.edamam.app_id');
        $this->appKey = config('services.edamam.app_key');
        $this->foodDatabaseUrl = config('services.edamam.food_database_url');
        $this->nutritionAnalysisUrl = config('services.edamam.nutrition_analysis_url');
        $this->recipeSearchUrl = config('services.edamam.recipe_search_url');
    }

    /**
     * Rechercher un aliment dans la base de données Edamam
     * Utilise la Nutrition Analysis API car la Food Database API n'est pas disponible
     */
    public function searchFood($query, $limit = 20)
    {
        try {
            $cacheKey = 'edamam_food_' . md5($query . $limit);
            
            return Cache::remember($cacheKey, 3600, function () use ($query, $limit) {
                // Utiliser la Nutrition Analysis API avec "100g" comme quantité standard
                $ingredient = "100g " . $query;
                
                $payload = [
                    'title' => $query,
                    'ingr' => [$ingredient],
                ];

                $response = Http::withoutVerifying()->withHeaders([
                    'Content-Type' => 'application/json',
                ])->post($this->nutritionAnalysisUrl . '?app_id=' . $this->appId . '&app_key=' . $this->appKey, $payload);

                if ($response->successful()) {
                    $data = $response->json();
                    $formatted = $this->formatNutritionAnalysisAsFood($data, $query);
                    return $formatted ? [$formatted] : [];
                }

                Log::error('Edamam API Error: ' . $response->status() . ' - ' . $response->body());
                return [];
            });
        } catch (\Exception $e) {
            Log::error('Edamam Service Error: ' . $e->getMessage());
            return [];
        }
    }

    /**
     * Obtenir les informations nutritionnelles d'un aliment
     * Utilise la Nutrition Analysis API
     */
    public function getFoodNutrition($foodId)
    {
        try {
            $cacheKey = 'edamam_nutrition_' . md5($foodId);
            
            return Cache::remember($cacheKey, 86400, function () use ($foodId) {
                // Utiliser la Nutrition Analysis API avec "100g" comme quantité standard
                $ingredient = "100g " . $foodId;
                
                $payload = [
                    'title' => $foodId,
                    'ingr' => [$ingredient],
                ];

                $response = Http::withoutVerifying()->withHeaders([
                    'Content-Type' => 'application/json',
                ])->post($this->nutritionAnalysisUrl . '?app_id=' . $this->appId . '&app_key=' . $this->appKey, $payload);

                if ($response->successful()) {
                    $data = $response->json();
                    return $this->formatNutritionAnalysisAsFood($data, $foodId);
                }

                Log::error('Edamam Nutrition Error: ' . $response->status() . ' - ' . $response->body());
                return null;
            });
        } catch (\Exception $e) {
            Log::error('Edamam Nutrition Error: ' . $e->getMessage());
            return null;
        }
    }

    /**
     * Analyser la valeur nutritionnelle d'une recette/ingrédient
     */
    public function analyzeNutrition($ingredients)
    {
        try {
            $ingredientsArray = is_array($ingredients) ? $ingredients : [$ingredients];
            
            // Filtrer les ingrédients vides
            $ingredientsArray = array_filter($ingredientsArray, function($ing) {
                return !empty(trim($ing));
            });
            
            if (empty($ingredientsArray)) {
                Log::error('Edamam Analysis: Aucun ingrédient valide fourni');
                return null;
            }
            
            // Réindexer le tableau
            $ingredientsArray = array_values($ingredientsArray);
            
            $cacheKey = 'edamam_analysis_' . md5(json_encode($ingredientsArray));
            
            return Cache::remember($cacheKey, 3600, function () use ($ingredientsArray) {
                // Vérifier que les clés API sont configurées
                if (empty($this->appId) || empty($this->appKey)) {
                    Log::error('Edamam Analysis: Clés API non configurées');
                    return null;
                }
                
                // Normaliser les ingrédients : améliorer le format pour Edamam
                // L'API Edamam fonctionne mieux avec des quantités et des noms d'aliments en anglais ou français standard
                $normalizedIngredients = array_map(function($ing) {
                    $ing = trim($ing);
                    
                    // Vérifier que l'ingrédient est assez long (au moins 2 caractères)
                    if (strlen($ing) < 2) {
                        return null;
                    }
                    
                    // Nettoyer et normaliser le format
                    // Convertir les unités en minuscules
                    $ing = preg_replace('/\bDE\b/i', 'de', $ing); // "DE" -> "de"
                    $ing = preg_replace('/\bG\b/i', 'g', $ing); // "G" -> "g"
                    $ing = preg_replace('/\bKG\b/i', 'kg', $ing); // "KG" -> "kg"
                    $ing = preg_replace('/\bML\b/i', 'ml', $ing); // "ML" -> "ml"
                    
                    // Convertir tout en minuscules pour meilleure compatibilité avec Edamam
                    $ing = mb_strtolower($ing, 'UTF-8');
                    
                    // Si l'ingrédient ne contient pas de nombre ou d'unité (g, kg, ml, cup, etc.)
                    // Ajouter "100g" par défaut pour que l'API puisse l'analyser
                    if (!preg_match('/\d+\s*(g|kg|ml|l|cup|cups|tbsp|tsp|oz|lb|piece|pieces|unit|units)/i', $ing)) {
                        // Pas de quantité détectée, ajouter "100g" par défaut
                        $ing = '100g ' . $ing;
                    }
                    
                    // Liste des ingrédients à exclure (eau, sel, épices sans valeur nutritionnelle)
                    $excludedIngredients = ['eau', 'water', 'sel', 'salt', 'poivre', 'pepper', 'sucre', 'sugar'];
                    $ingredientName = preg_replace('/\d+\s*(g|kg|ml|l|cup|cups|tbsp|tsp|oz|lb)\s*/i', '', $ing);
                    $ingredientName = trim($ingredientName);
                    
                    if (in_array(strtolower($ingredientName), $excludedIngredients)) {
                        Log::info('Edamam Analysis: Ingrédient exclu (sans valeur nutritionnelle): ' . $ingredientName);
                        return null; // Exclure l'eau et autres ingrédients sans valeur nutritionnelle
                    }
                    
                    // Améliorer les noms d'aliments pour qu'ils soient mieux reconnus par Edamam
                    // Utiliser des noms plus spécifiques en anglais
                    $foodImprovements = [
                        // Céréales et féculents
                        '/\briz\b/i' => 'white rice',
                        '/\briz blanc\b/i' => 'white rice',
                        '/\briz complet\b/i' => 'brown rice',
                        '/\bpates?\b/i' => 'pasta',
                        '/\bpain\b/i' => 'white bread',
                        '/\bpain complet\b/i' => 'whole wheat bread',
                        '/\bpomme de terre\b/i' => 'potato',
                        '/\bpatate\b/i' => 'potato',
                        
                        // Viandes
                        '/\bpoulet\b/i' => 'chicken breast',
                        '/\bpo\b/i' => 'chicken breast', // Si quelqu'un tape juste "po"
                        '/\bboeuf\b/i' => 'beef',
                        '/\bporc\b/i' => 'pork',
                        '/\bviande\b/i' => 'beef',
                        
                        // Fruits
                        '/\bpomme\b/i' => 'apple raw',
                        '/\bpommes\b/i' => 'apple raw',
                        '/\bbanane\b/i' => 'banana raw',
                        '/\bbananes\b/i' => 'banana raw',
                        '/\borange\b/i' => 'orange raw',
                        '/\boranges\b/i' => 'orange raw',
                        '/\bfraise\b/i' => 'strawberry raw',
                        '/\bfraises\b/i' => 'strawberry raw',
                        
                        // Légumes
                        '/\btomate\b/i' => 'tomato raw',
                        '/\btomates\b/i' => 'tomato raw',
                        '/\bcarotte\b/i' => 'carrot raw',
                        '/\bcarottes\b/i' => 'carrot raw',
                        '/\boignon\b/i' => 'onion raw',
                        '/\boignons\b/i' => 'onion raw',
                        '/\bsalade\b/i' => 'lettuce raw',
                        '/\bconcombre\b/i' => 'cucumber raw',
                        '/\bconcombres\b/i' => 'cucumber raw',
                        '/\bcourgette\b/i' => 'zucchini raw',
                        '/\bcourgettes\b/i' => 'zucchini raw',
                        
                        // Produits laitiers
                        '/\blait\b/i' => 'whole milk',
                        '/\bfromage\b/i' => 'cheese',
                        '/\byaourt\b/i' => 'yogurt plain',
                        '/\byogourt\b/i' => 'yogurt plain',
                        '/\byaourts\b/i' => 'yogurt plain',
                        
                        // Œufs (gérer les caractères spéciaux)
                        '/\boeuf\b/i' => 'egg',
                        '/\boeufs\b/i' => 'eggs',
                        '/\bœuf\b/u' => 'egg', // Avec le caractère œ
                        '/\bœufs\b/u' => 'eggs', // Avec le caractère œ
                        '/\bœuf\b/i' => 'egg', // Fallback
                        '/\bœufs\b/i' => 'eggs', // Fallback
                    ];
                    
                    // Appliquer les améliorations
                    foreach ($foodImprovements as $pattern => $replacement) {
                        $ing = preg_replace($pattern, $replacement, $ing);
                    }
                    
                    return $ing;
                }, $ingredientsArray);
                
                // Séparer les ingrédients valides et ceux qui ont été exclus
                $validIngredients = [];
                $excludedIngredients = [];
                
                foreach ($normalizedIngredients as $index => $ing) {
                    if ($ing === null) {
                        // Récupérer l'ingrédient original pour le message d'erreur
                        $originalIng = $ingredientsArray[$index] ?? 'inconnu';
                        $excludedIngredients[] = $originalIng;
                    } else {
                        $validIngredients[] = $ing;
                    }
                }
                
                // Réindexer
                $validIngredients = array_values($validIngredients);
                
                // Vérifier qu'il reste au moins un ingrédient
                if (empty($validIngredients)) {
                    Log::error('Edamam Analysis: Aucun ingrédient valide après normalisation');
                    // Retourner un objet avec les informations sur les ingrédients exclus
                    return [
                        'error' => 'no_valid_ingredients',
                        'excluded_ingredients' => $excludedIngredients,
                        'message' => 'Aucun ingrédient valide n\'a pu être analysé. Les ingrédients suivants ont été exclus : ' . implode(', ', $excludedIngredients),
                    ];
                }
                
                // Si certains ingrédients ont été exclus, on les note pour le retour
                $excludedInfo = !empty($excludedIngredients) ? [
                    'excluded_ingredients' => $excludedIngredients,
                    'excluded_count' => count($excludedIngredients),
                ] : null;
                
                // L'API Nutrition Analysis nécessite un format JSON avec title et ingr
                $payload = [
                    'title' => 'Nutrition Analysis',
                    'ingr' => $validIngredients,
                ];

                Log::info('Edamam Analysis Request - Ingrédients valides: ' . json_encode($validIngredients));
                if (!empty($excludedIngredients)) {
                    Log::info('Edamam Analysis Request - Ingrédients exclus: ' . json_encode($excludedIngredients));
                }
                Log::info('Edamam Analysis Request - URL: ' . $this->nutritionAnalysisUrl);
                Log::info('Edamam Analysis Request - App ID: ' . $this->appId);

                try {
                    $url = $this->nutritionAnalysisUrl . '?app_id=' . $this->appId . '&app_key=' . $this->appKey;
                    
                    // Utiliser curl directement pour éviter les problèmes SSL
                    $ch = curl_init();
                    curl_setopt($ch, CURLOPT_URL, $url);
                    curl_setopt($ch, CURLOPT_POST, true);
                    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
                    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);
                    curl_setopt($ch, CURLOPT_HTTPHEADER, [
                        'Content-Type: application/json',
                        'Accept: application/json'
                    ]);
                    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
                    
                    $responseBody = curl_exec($ch);
                    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
                    $curlError = curl_error($ch);
                    curl_close($ch);
                    
                    if ($curlError) {
                        Log::error('Edamam Analysis cURL Error: ' . $curlError);
                        return null;
                    }
                    
                    // Vérifier si la réponse est réussie
                    if ($httpCode >= 200 && $httpCode < 300) {
                        $data = json_decode($responseBody, true);
                        if (json_last_error() !== JSON_ERROR_NONE) {
                            Log::error('Edamam Analysis: Erreur de décodage JSON - ' . json_last_error_msg());
                            Log::error('Edamam Analysis: Body reçu: ' . substr($responseBody, 0, 500));
                            return null;
                        }
                        
                        // Vérifier si Edamam a retourné une erreur dans le JSON
                        if (isset($data['error'])) {
                            Log::error('Edamam Analysis Error - API Error: ' . $data['error']);
                            Log::error('Edamam Analysis Error - Ingrédients: ' . json_encode($validIngredients));
                            
                            // Si l'erreur est "low_quality", essayer de retirer les ingrédients problématiques
                            if ($data['error'] === 'low_quality') {
                                Log::info('Edamam Analysis: Tentative en retirant les ingrédients potentiellement problématiques');
                                
                                // Retirer les ingrédients qui pourraient causer des problèmes
                                // (eau, épices, etc.)
                                $filteredIngredients = array_filter($validIngredients, function($ing) {
                                    $lowerIng = strtolower($ing);
                                    // Exclure les ingrédients sans valeur nutritionnelle
                                    $excluded = ['eau', 'water', 'sel', 'salt', 'poivre', 'pepper'];
                                    foreach ($excluded as $excl) {
                                        if (strpos($lowerIng, $excl) !== false) {
                                            return false;
                                        }
                                    }
                                    return true;
                                });
                                
                                // Si on a encore des ingrédients valides, réessayer
                                if (count($filteredIngredients) > 0 && count($filteredIngredients) < count($validIngredients)) {
                                    $filteredIngredients = array_values($filteredIngredients);
                                    Log::info('Edamam Analysis: Réessai avec ' . count($filteredIngredients) . ' ingrédients filtrés');
                                    
                                    $payloadFiltered = [
                                        'title' => 'Nutrition Analysis',
                                        'ingr' => $filteredIngredients,
                                    ];
                                    
                                    $ch2 = curl_init();
                                    curl_setopt($ch2, CURLOPT_URL, $url);
                                    curl_setopt($ch2, CURLOPT_POST, true);
                                    curl_setopt($ch2, CURLOPT_POSTFIELDS, json_encode($payloadFiltered));
                                    curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
                                    curl_setopt($ch2, CURLOPT_SSL_VERIFYPEER, false);
                                    curl_setopt($ch2, CURLOPT_SSL_VERIFYHOST, false);
                                    curl_setopt($ch2, CURLOPT_HTTPHEADER, [
                                        'Content-Type: application/json',
                                        'Accept: application/json'
                                    ]);
                                    curl_setopt($ch2, CURLOPT_TIMEOUT, 30);
                                    
                                    $responseBody2 = curl_exec($ch2);
                                    $httpCode2 = curl_getinfo($ch2, CURLINFO_HTTP_CODE);
                                    curl_close($ch2);
                                    
                                    if ($httpCode2 >= 200 && $httpCode2 < 300) {
                                        $data2 = json_decode($responseBody2, true);
                                        if (!isset($data2['error']) && json_last_error() === JSON_ERROR_NONE) {
                                            Log::info('Edamam Analysis Response - Success après filtrage');
                                            return $this->formatNutritionAnalysis($data2);
                                        }
                                    }
                                }
                                
                                // Si ça ne fonctionne toujours pas, essayer avec format simplifié
                                Log::info('Edamam Analysis: Tentative avec format simplifié');
                                $simplifiedIngredients = array_map(function($ing) {
                                    // Enlever "de" et simplifier
                                    $ing = preg_replace('/\s+de\s+/i', ' ', $ing);
                                    $ing = preg_replace('/\s+/', ' ', $ing);
                                    return trim($ing);
                                }, $validIngredients);
                                
                                // Réessayer avec les ingrédients simplifiés
                                $payloadSimplified = [
                                    'title' => 'Nutrition Analysis',
                                    'ingr' => $simplifiedIngredients,
                                ];
                                
                                $ch3 = curl_init();
                                curl_setopt($ch3, CURLOPT_URL, $url);
                                curl_setopt($ch3, CURLOPT_POST, true);
                                curl_setopt($ch3, CURLOPT_POSTFIELDS, json_encode($payloadSimplified));
                                curl_setopt($ch3, CURLOPT_RETURNTRANSFER, true);
                                curl_setopt($ch3, CURLOPT_SSL_VERIFYPEER, false);
                                curl_setopt($ch3, CURLOPT_SSL_VERIFYHOST, false);
                                curl_setopt($ch3, CURLOPT_HTTPHEADER, [
                                    'Content-Type: application/json',
                                    'Accept: application/json'
                                ]);
                                curl_setopt($ch3, CURLOPT_TIMEOUT, 30);
                                
                                $responseBody3 = curl_exec($ch3);
                                $httpCode3 = curl_getinfo($ch3, CURLINFO_HTTP_CODE);
                                curl_close($ch3);
                                
                                if ($httpCode3 >= 200 && $httpCode3 < 300) {
                                    $data3 = json_decode($responseBody3, true);
                                    if (!isset($data3['error']) && json_last_error() === JSON_ERROR_NONE) {
                                        Log::info('Edamam Analysis Response - Success avec format simplifié');
                                        return $this->formatNutritionAnalysis($data3);
                                    }
                                }
                            }
                            
                            return null;
                        }
                        
                        Log::info('Edamam Analysis Response - Success');
                        $formatted = $this->formatNutritionAnalysis($data);
                        
                        // Ajouter les informations sur les ingrédients exclus si présents
                        if (isset($excludedInfo) && $excludedInfo) {
                            $formatted['excluded_ingredients'] = $excludedInfo['excluded_ingredients'];
                            $formatted['excluded_count'] = $excludedInfo['excluded_count'];
                        }
                        
                        return $formatted;
                    } else {
                        Log::error('Edamam Analysis Error - Status: ' . $httpCode);
                        Log::error('Edamam Analysis Error - Body: ' . substr($responseBody, 0, 500));
                        return null;
                    }
                } catch (\Exception $e) {
                    Log::error('Edamam Analysis HTTP Error: ' . $e->getMessage());
                    Log::error('Edamam Analysis Stack: ' . $e->getTraceAsString());
                    return null;
                }

                // Le traitement de la réponse est maintenant fait dans le bloc try/catch ci-dessus
                // Cette partie ne devrait plus être atteinte, mais on la garde pour sécurité
                return null;
            });
        } catch (\Exception $e) {
            Log::error('Edamam Analysis Service Error: ' . $e->getMessage());
            Log::error('Edamam Analysis Service Stack: ' . $e->getTraceAsString());
            return null;
        }
    }

    /**
     * Rechercher des recettes selon des critères nutritionnels
     */
    public function searchRecipes($params = [])
    {
        try {
            $defaultParams = [
                'type' => 'public',
                'app_id' => $this->appId,
                'app_key' => $this->appKey,
            ];

            $queryParams = array_merge($defaultParams, $params);
            
            $cacheKey = 'edamam_recipes_' . md5(json_encode($queryParams));
            
            return Cache::remember($cacheKey, 3600, function () use ($queryParams) {
                $response = Http::get($this->recipeSearchUrl, $queryParams);

                if ($response->successful()) {
                    return $this->formatRecipeResults($response->json());
                }

                Log::error('Edamam Recipe Search Error: ' . $response->body());
                return [];
            });
        } catch (\Exception $e) {
            Log::error('Edamam Recipe Search Service Error: ' . $e->getMessage());
            return [];
        }
    }

    /**
     * Rechercher des repas selon le type et les macros cibles
     */
    public function searchMealsByMacros($mealType, $targetCalories, $targetProtein = null, $preferences = [])
    {
        $mealTypeQueries = [
            'breakfast' => ['eggs', 'oatmeal', 'cereal', 'yogurt', 'toast'],
            'lunch' => ['chicken', 'salad', 'rice', 'quinoa', 'pasta'],
            'dinner' => ['fish', 'salmon', 'vegetables', 'protein', 'turkey'],
            'snack' => ['yogurt', 'nuts', 'fruit', 'smoothie', 'protein bar'],
        ];

        $queries = $mealTypeQueries[$mealType] ?? ['food'];
        $results = [];
        $seenNames = []; // Pour éviter les doublons

        foreach ($queries as $query) {
            try {
                $foods = $this->searchFood($query, 10);
                
                foreach ($foods as $food) {
                    // Éviter les doublons
                    if (in_array($food['name'], $seenNames)) {
                        continue;
                    }
                    
                    // Filtrer par calories (tolérance de ±200 kcal pour plus de flexibilité)
                    if (abs($food['calories'] - $targetCalories) <= 200) {
                        // Si target_protein est spécifié, vérifier la similarité
                        if ($targetProtein === null || abs($food['protein'] - $targetProtein) <= 20) {
                            $results[] = $food;
                            $seenNames[] = $food['name'];
                        }
                    }
                }

                if (count($results) >= 5) {
                    break;
                }
            } catch (\Exception $e) {
                // Continuer avec la prochaine requête en cas d'erreur
                continue;
            }
        }

        // Trier par similarité de calories et protéines
        usort($results, function($a, $b) use ($targetCalories, $targetProtein) {
            $calorieDiffA = abs($a['calories'] - $targetCalories);
            $calorieDiffB = abs($b['calories'] - $targetCalories);
            
            if ($calorieDiffA !== $calorieDiffB) {
                return $calorieDiffA <=> $calorieDiffB;
            }
            
            if ($targetProtein !== null) {
                $proteinDiffA = abs($a['protein'] - $targetProtein);
                $proteinDiffB = abs($b['protein'] - $targetProtein);
                return $proteinDiffA <=> $proteinDiffB;
            }
            
            return 0;
        });

        return array_slice($results, 0, 5);
    }

    /**
     * Formater les résultats de recherche d'aliments
     */
    private function formatFoodResults($data)
    {
        $formatted = [];

        if (isset($data['hints'])) {
            foreach ($data['hints'] as $hint) {
                $food = $hint['food'] ?? null;
                $measures = $hint['measures'] ?? [];

                if ($food) {
                    $nutrition = $this->extractNutrition($food);
                    
                    // Les valeurs nutritionnelles sont pour 100g par défaut dans Edamam
                    // On les garde telles quelles car elles seront ajustées lors de la génération du plan
                    $formatted[] = [
                        'id' => $food['foodId'] ?? null,
                        'name' => $food['label'] ?? 'Unknown',
                        'brand' => $food['brand'] ?? null,
                        'category' => $food['category'] ?? null,
                        'categoryLabel' => $food['categoryLabel'] ?? null,
                        'image' => $food['image'] ?? null,
                        'calories' => round($nutrition['calories'] ?? 0),
                        'protein' => round($nutrition['protein'] ?? 0),
                        'carbs' => round($nutrition['carbs'] ?? 0),
                        'fats' => round($nutrition['fats'] ?? 0),
                        'fiber' => round($nutrition['fiber'] ?? 0),
                        'sugar' => round($nutrition['sugar'] ?? 0),
                        'serving_size' => $this->getServingSize($measures),
                    ];
                }
            }
        } elseif (isset($data['text']) && isset($data['parsed'])) {
            // Format alternatif de l'API Edamam
            foreach ($data['parsed'] as $parsed) {
                $food = $parsed['food'] ?? null;
                if ($food) {
                    $nutrition = $this->extractNutrition($food);
                    $formatted[] = [
                        'id' => $food['foodId'] ?? null,
                        'name' => $food['label'] ?? 'Unknown',
                        'brand' => $food['brand'] ?? null,
                        'category' => $food['categoryLabel'] ?? null,
                        'image' => $food['image'] ?? null,
                        'calories' => round($nutrition['calories'] ?? 0),
                        'protein' => round($nutrition['protein'] ?? 0),
                        'carbs' => round($nutrition['carbs'] ?? 0),
                        'fats' => round($nutrition['fats'] ?? 0),
                        'fiber' => round($nutrition['fiber'] ?? 0),
                        'sugar' => round($nutrition['sugar'] ?? 0),
                    ];
                }
            }
        }

        return $formatted;
    }

    /**
     * Extraire les informations nutritionnelles
     */
    private function extractNutrition($food)
    {
        $nutrients = $food['nutrients'] ?? [];
        
        return [
            'calories' => $nutrients['ENERC_KCAL'] ?? 0,
            'protein' => $nutrients['PROCNT'] ?? 0, // Protéines en grammes
            'carbs' => $nutrients['CHOCDF'] ?? 0, // Glucides en grammes
            'fats' => $nutrients['FAT'] ?? 0, // Lipides en grammes
            'fiber' => $nutrients['FIBTG'] ?? 0, // Fibres en grammes
            'sugar' => $nutrients['SUGAR'] ?? 0, // Sucres en grammes
        ];
    }

    /**
     * Obtenir la taille de portion standard
     */
    private function getServingSize($measures)
    {
        // Chercher une portion de 100g ou la première mesure disponible
        foreach ($measures as $measure) {
            if (isset($measure['label']) && strpos(strtolower($measure['label']), '100') !== false) {
                return $measure;
            }
        }
        
        return $measures[0] ?? null;
    }

    /**
     * Formater les données nutritionnelles
     */
    private function formatNutritionData($data)
    {
        if (!isset($data['food'])) {
            return null;
        }

        $food = $data['food'];
        $nutrition = $this->extractNutrition($food);

        return [
            'id' => $food['foodId'] ?? null,
            'name' => $food['label'] ?? 'Unknown',
            'brand' => $food['brand'] ?? null,
            'category' => $food['categoryLabel'] ?? null,
            'image' => $food['image'] ?? null,
            'calories' => round($nutrition['calories']),
            'protein' => round($nutrition['protein']),
            'carbs' => round($nutrition['carbs']),
            'fats' => round($nutrition['fats']),
            'fiber' => round($nutrition['fiber']),
            'sugar' => round($nutrition['sugar']),
        ];
    }

    /**
     * Formater l'analyse nutritionnelle comme un aliment
     */
    private function formatNutritionAnalysisAsFood($data, $query)
    {
        // La Nutrition Analysis API retourne les données dans ingredients[0].parsed[0].nutrients
        $nutrients = [];
        
        if (isset($data['ingredients'][0]['parsed'][0]['nutrients'])) {
            $nutrients = $data['ingredients'][0]['parsed'][0]['nutrients'];
        } elseif (isset($data['totalNutrients'])) {
            $nutrients = $data['totalNutrients'];
        }
        
        return [
            'id' => md5($query),
            'name' => ucfirst($query),
            'calories' => round($nutrients['ENERC_KCAL']['quantity'] ?? $data['calories'] ?? 0),
            'protein' => round($nutrients['PROCNT']['quantity'] ?? 0),
            'carbs' => round($nutrients['CHOCDF']['quantity'] ?? 0),
            'fats' => round($nutrients['FAT']['quantity'] ?? 0),
            'fiber' => round($nutrients['FIBTG']['quantity'] ?? 0),
            'sugar' => round($nutrients['SUGAR']['quantity'] ?? 0),
            'serving_size' => '100g',
        ];
    }

    /**
     * Formater l'analyse nutritionnelle
     */
    private function formatNutritionAnalysis($data)
    {
        try {
            // La Nutrition Analysis API peut retourner les données de plusieurs façons:
        // 1. Dans totalNutrients (pour plusieurs ingrédients)
            // 2. Dans ingredients[].parsed[].nutrients (pour un ou plusieurs ingrédients)
            // 3. Dans ingredients[].parsed[0].nutrients (format alternatif)
        
        $totalNutrients = [];
        $totalCalories = 0;
        
            // Vérifier si les données sont valides
            if (empty($data) || !is_array($data)) {
                Log::error('Edamam formatNutritionAnalysis: Données vides ou invalides');
                return null;
            }
            
            // Format 1: totalNutrients (format standard pour plusieurs ingrédients)
            if (isset($data['totalNutrients']) && is_array($data['totalNutrients'])) {
            $totalNutrients = $data['totalNutrients'];
            $totalCalories = $data['calories'] ?? 0;
                
                Log::info('Edamam formatNutritionAnalysis: Utilisation de totalNutrients');
            } 
            // Format 2: ingredients avec parsed
            elseif (isset($data['ingredients']) && is_array($data['ingredients']) && count($data['ingredients']) > 0) {
                Log::info('Edamam formatNutritionAnalysis: Utilisation de ingredients, count: ' . count($data['ingredients']));
                
                foreach ($data['ingredients'] as $index => $ingredient) {
                    // Format: ingredients[].parsed[0].nutrients
                    if (isset($ingredient['parsed']) && is_array($ingredient['parsed']) && count($ingredient['parsed']) > 0) {
                if (isset($ingredient['parsed'][0]['nutrients'])) {
                    $ingNutrients = $ingredient['parsed'][0]['nutrients'];
                            
                            // Extraire les valeurs (peuvent être des objets avec 'quantity' ou directement des nombres)
                            $calories = is_array($ingNutrients['ENERC_KCAL'] ?? null) 
                                ? ($ingNutrients['ENERC_KCAL']['quantity'] ?? 0) 
                                : ($ingNutrients['ENERC_KCAL'] ?? 0);
                            
                            $totalCalories += $calories;
                    
                    // Additionner les nutriments
                            $protein = is_array($ingNutrients['PROCNT'] ?? null) 
                                ? ($ingNutrients['PROCNT']['quantity'] ?? 0) 
                                : ($ingNutrients['PROCNT'] ?? 0);
                            
                            $carbs = is_array($ingNutrients['CHOCDF'] ?? null) 
                                ? ($ingNutrients['CHOCDF']['quantity'] ?? 0) 
                                : ($ingNutrients['CHOCDF'] ?? 0);
                            
                            $fats = is_array($ingNutrients['FAT'] ?? null) 
                                ? ($ingNutrients['FAT']['quantity'] ?? 0) 
                                : ($ingNutrients['FAT'] ?? 0);
                            
                            $fiber = is_array($ingNutrients['FIBTG'] ?? null) 
                                ? ($ingNutrients['FIBTG']['quantity'] ?? 0) 
                                : ($ingNutrients['FIBTG'] ?? 0);
                            
                            $sugar = is_array($ingNutrients['SUGAR'] ?? null) 
                                ? ($ingNutrients['SUGAR']['quantity'] ?? 0) 
                                : ($ingNutrients['SUGAR'] ?? 0);
                            
                            $totalNutrients['PROCNT']['quantity'] = ($totalNutrients['PROCNT']['quantity'] ?? 0) + $protein;
                            $totalNutrients['CHOCDF']['quantity'] = ($totalNutrients['CHOCDF']['quantity'] ?? 0) + $carbs;
                            $totalNutrients['FAT']['quantity'] = ($totalNutrients['FAT']['quantity'] ?? 0) + $fats;
                            $totalNutrients['FIBTG']['quantity'] = ($totalNutrients['FIBTG']['quantity'] ?? 0) + $fiber;
                            $totalNutrients['SUGAR']['quantity'] = ($totalNutrients['SUGAR']['quantity'] ?? 0) + $sugar;
                        }
                    }
                }
            } else {
                Log::error('Edamam formatNutritionAnalysis: Format de données non reconnu');
                Log::error('Edamam formatNutritionAnalysis: Structure: ' . json_encode(array_keys($data)));
                return null;
            }
            
            // Si aucune donnée nutritionnelle n'a été trouvée
            if (empty($totalNutrients) && $totalCalories == 0) {
                Log::error('Edamam formatNutritionAnalysis: Aucune donnée nutritionnelle trouvée');
                return null;
        }
        
        $totalDaily = $data['totalDaily'] ?? [];

            $result = [
            'calories' => round($totalCalories),
            'protein' => round($totalNutrients['PROCNT']['quantity'] ?? 0),
            'carbs' => round($totalNutrients['CHOCDF']['quantity'] ?? 0),
            'fats' => round($totalNutrients['FAT']['quantity'] ?? 0),
            'fiber' => round($totalNutrients['FIBTG']['quantity'] ?? 0),
            'sugar' => round($totalNutrients['SUGAR']['quantity'] ?? 0),
            'total_daily' => $totalDaily,
        ];
            
            Log::info('Edamam formatNutritionAnalysis: Résultat: ' . json_encode($result));
            
            return $result;
        } catch (\Exception $e) {
            Log::error('Edamam formatNutritionAnalysis Error: ' . $e->getMessage());
            Log::error('Edamam formatNutritionAnalysis Stack: ' . $e->getTraceAsString());
            return null;
        }
    }

    /**
     * Formater les résultats de recherche de recettes
     */
    private function formatRecipeResults($data)
    {
        $formatted = [];

        if (isset($data['hits'])) {
            foreach ($data['hits'] as $hit) {
                $recipe = $hit['recipe'] ?? null;
                
                if ($recipe) {
                    $nutrition = $this->extractRecipeNutrition($recipe);
                    
                    $formatted[] = [
                        'id' => $recipe['uri'] ?? null,
                        'name' => $recipe['label'] ?? 'Unknown',
                        'image' => $recipe['image'] ?? null,
                        'url' => $recipe['url'] ?? null,
                        'source' => $recipe['source'] ?? null,
                        'calories' => round($nutrition['calories']),
                        'protein' => round($nutrition['protein']),
                        'carbs' => round($nutrition['carbs']),
                        'fats' => round($nutrition['fats']),
                        'ingredients' => $recipe['ingredientLines'] ?? [],
                        'servings' => $recipe['yield'] ?? 1,
                    ];
                }
            }
        }

        return $formatted;
    }

    /**
     * Extraire la nutrition d'une recette
     */
    private function extractRecipeNutrition($recipe)
    {
        $totalNutrients = $recipe['totalNutrients'] ?? [];
        
        return [
            'calories' => round($recipe['calories'] ?? 0),
            'protein' => round($totalNutrients['PROCNT']['quantity'] ?? 0),
            'carbs' => round($totalNutrients['CHOCDF']['quantity'] ?? 0),
            'fats' => round($totalNutrients['FAT']['quantity'] ?? 0),
        ];
    }
}

