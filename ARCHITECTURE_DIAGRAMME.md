# 📊 Diagramme d'Architecture - Moovly

## Vue Simplifiée des Communications

```
┌─────────────────────────────────────────────────────────────────────┐
│                         UTILISATEUR                                  │
│                    (Navigateur Web)                                  │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
                                │ Interaction
                                │ (Clics, Formulaires)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    FRONTEND REACT                                   │
│  📦 moovly-form/                                                    │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Composants React                                             │   │
│  │ • Dashboard.js                                               │   │
│  │ • Videos.js                                                  │   │
│  │ • Nutrition.js                                               │   │
│  │ • Exercise.js                                                │   │
│  └─────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Configuration API (api.js)                                   │   │
│  │ • URL: http://localhost:8000/api                             │   │
│  │ • Gestion tokens (localStorage)                              │   │
│  │ • Requêtes HTTP (fetch)                                      │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────┬─────────────────────────────────────┘
                                │
                                │ HTTP/HTTPS
                                │ JSON
                                │ Authorization: Bearer {token}
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    BACKEND LARAVEL API                              │
│  📦 moovly-backend/                                                 │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Routes API (routes/api.php)                                  │   │
│  │ • POST /api/login                                            │   │
│  │ • GET /api/videos                                            │   │
│  │ • POST /api/nutrition/analyze                                │   │
│  └───────────────────────┬─────────────────────────────────────┘   │
│                          │                                          │
│  ┌───────────────────────▼─────────────────────────────────────┐   │
│  │ Middleware                                                  │   │
│  │ • auth:sanctum (Vérification token)                         │   │
│  │ • CORS (Cross-Origin)                                       │   │
│  │ • admin (Vérification droits)                              │   │
│  └───────────────────────┬─────────────────────────────────────┘   │
│                          │                                          │
│  ┌───────────────────────▼─────────────────────────────────────┐   │
│  │ Controllers (app/Http/Controllers/Api/)                      │   │
│  │ • AuthController                                             │   │
│  │ • VideoController                                            │   │
│  │ • NutritionController                                        │   │
│  │ • ExerciseController                                         │   │
│  └───────┬───────────────────────────────┬─────────────────────┘   │
│          │                               │                          │
│          │                               │                          │
│  ┌───────▼───────────────┐   ┌───────────▼─────────────────────┐   │
│  │ Models (Eloquent)     │   │ Services                        │   │
│  │ • User                │   │ • EdamamService                │   │
│  │ • Video               │   │   (API Nutrition)               │   │
│  │ • Exercise            │   │                                 │   │
│  │ • Subscription        │   │                                 │   │
│  └───────┬───────────────┘   └───────────┬─────────────────────┘   │
│          │                               │                          │
│          │                               │                          │
└──────────┼───────────────────────────────┼──────────────────────────┘
           │                               │
           │ Eloquent ORM                  │ HTTPS
           │ SQL Queries                   │ JSON
           │                               │ API Keys
           ▼                               ▼
┌───────────────────────┐   ┌───────────────────────────────────────┐
│   BASE DE DONNÉES     │   │      API EXTERNE                     │
│   MySQL               │   │      Edamam                          │
│   moovly_db           │   │      (Nutrition Analysis)             │
│                       │   │                                       │
│   Tables:             │   │   • Analyse nutritionnelle           │
│   • users             │   │   • Recherche d'aliments             │
│   • videos            │   │   • Suggestions de repas            │
│   • exercises         │   │                                       │
│   • subscriptions     │   │                                       │
│   • notifications     │   │                                       │
│   • meal_analyses     │   │                                       │
└───────────────────────┘   └───────────────────────────────────────┘
```

---

## 🔄 Flux de Données Détaillé

### **1. Authentification (Connexion)**

```
Utilisateur
    │
    │ Saisit username/password
    ▼
Frontend (LoginForm.js)
    │
    │ api.post('/login', {username, password})
    ▼
Backend (AuthController::login)
    │
    │ Vérifie credentials
    │ User::where('username', $username)->first()
    ▼
Base de Données (MySQL)
    │
    │ Retourne User
    ▼
Backend
    │
    │ Génère token (Sanctum)
    │ Retourne {token, user}
    ▼
Frontend
    │
    │ Stocke token dans localStorage
    │ Redirige vers Dashboard
    ▼
Utilisateur (Connecté)
```

### **2. Consultation de Vidéos**

```
Utilisateur
    │
    │ Clique sur "Vidéos"
    ▼
Frontend (Videos.js)
    │
    │ api.get('/videos')
    │ Headers: Authorization: Bearer {token}
    ▼
Backend (routes/api.php)
    │
    │ Route::get('/videos', VideoController::index)
    │ Middleware: auth:sanctum
    ▼
Backend (VideoController::index)
    │
    │ Video::where('is_active', true)->get()
    ▼
Base de Données (MySQL)
    │
    │ Retourne liste de vidéos
    ▼
Backend
    │
    │ Retourne JSON: {videos: [...]}
    ▼
Frontend
    │
    │ Affiche les vidéos (Ant Design)
    ▼
Utilisateur (Voit les vidéos)
```

### **3. Analyse Nutritionnelle (Premium)**

```
Utilisateur
    │
    │ Saisit ingrédients: "100g poulet, 200g riz"
    │ Clique sur "Analyser"
    ▼
Frontend (Nutrition.js)
    │
    │ api.post('/nutrition/analyze', {ingredients: [...]})
    │ Headers: Authorization: Bearer {token}
    ▼
Backend (routes/api.php)
    │
    │ Route::post('/nutrition/analyze', NutritionController::analyze)
    │ Middleware: auth:sanctum
    ▼
Backend (NutritionController::analyze)
    │
    │ Vérifie abonnement Premium
    │ EdamamService::analyzeNutrition($ingredients)
    ▼
Backend (EdamamService)
    │
    │ POST https://api.edamam.com/api/nutrition-details
    │ Headers: app_id, app_key
    │ Body: {ingr: ["100g poulet", "200g riz"]}
    ▼
API Externe (Edamam)
    │
    │ Analyse nutritionnelle
    │ Retourne JSON: {calories, protein, carbs, fats, ...}
    ▼
Backend (EdamamService)
    │
    │ Formate les données
    │ Retourne résultat formaté
    ▼
Backend (NutritionController)
    │
    │ MealAnalysis::create({user_id, nutrition, ...})
    │ Sauvegarde dans la base de données
    ▼
Base de Données (MySQL)
    │
    │ Enregistre l'analyse
    ▼
Backend
    │
    │ Retourne JSON: {nutrition: {...}, saved: true}
    ▼
Frontend
    │
    │ Affiche les résultats nutritionnels
    ▼
Utilisateur (Voit l'analyse)
```

---

## 🔐 Sécurité et Authentification

```
┌─────────────────────────────────────────────────────────────┐
│                    AUTHENTIFICATION                          │
└─────────────────────────────────────────────────────────────┘

1. CONNEXION
   Frontend → POST /api/login
   Backend → Vérifie credentials → Génère token
   Frontend → Stocke token (localStorage)

2. REQUÊTES PROTÉGÉES
   Frontend → Requête avec header:
              Authorization: Bearer {token}
   Backend → Middleware auth:sanctum
             → Vérifie token
             → Si valide: Traite requête
             → Si invalide: 401 Unauthorized

3. DÉCONNEXION
   Frontend → POST /api/logout
   Backend → Révoque token
   Frontend → Supprime token (localStorage)
```

---

## 📡 Protocoles et Formats

| Communication | Protocole | Format | Port |
|--------------|-----------|--------|------|
| **Frontend ↔ Backend** | HTTP/HTTPS | JSON | 3000 ↔ 8000 |
| **Backend ↔ Base de Données** | MySQL | SQL | 3306 |
| **Backend ↔ API Edamam** | HTTPS | JSON | 443 |

---

## 🎯 Résumé

**Architecture :** Client-Serveur (Frontend/Backend séparés)

**Frontend :**
- React + Ant Design
- Communication via API REST
- Authentification par tokens

**Backend :**
- Laravel API (MVC)
- Authentification Sanctum
- Base de données MySQL
- Intégration API externe (Edamam)

**Communication :**
- HTTP/HTTPS avec JSON
- Tokens Bearer pour authentification
- CORS configuré pour cross-origin

