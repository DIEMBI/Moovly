# 🏗️ Architecture du Projet Moovly

## Vue d'ensemble

Le projet Moovly est une application de fitness et sport basée sur une **architecture client-serveur** avec séparation frontend/backend.

---

## 📐 Architecture Globale

```
┌─────────────────────────────────────────────────────────────────┐
│                        UTILISATEUR                              │
│                    (Navigateur Web)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                             │
│  📁 moovly-form/                                                │
│  • React 19.1.1                                                 │
│  • Ant Design 5.26.7                                            │
│  • React Router DOM 7.8.0                                        │
│  • Port: 3000 (développement)                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ Requêtes HTTP/HTTPS
                             │ (JSON, Bearer Token)
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Laravel API)                        │
│  📁 moovly-backend/                                             │
│  • Laravel 12                                                   │
│  • PHP 8.2+                                                     │
│  • Laravel Sanctum (Authentification)                           │
│  • Port: 8000                                                   │
│  • Base URL API: /api                                           │
└─────────────┬───────────────────────────────────┬───────────────┘
              │                                   │
              │                                   │
              ▼                                   ▼
┌──────────────────────────┐      ┌──────────────────────────────┐
│   BASE DE DONNÉES        │      │    API EXTERNE               │
│   MySQL                  │      │    Edamam                     │
│   • moovly_db            │      │    (Nutrition Analysis)      │
│   • Tables:              │      │    • Analyse nutritionnelle  │
│     - users              │      │    • Recherche d'aliments     │
│     - videos             │      │    • Suggestions de repas    │
│     - exercises          │      │                               │
│     - subscriptions      │      │                               │
│     - notifications      │      │                               │
│     - meal_analyses      │      │                               │
└──────────────────────────┘      └──────────────────────────────┘
```

---

## 🔄 Flux de Communication

### 1. **Frontend → Backend**

**Protocole :** HTTP/HTTPS  
**Format :** JSON  
**Authentification :** Bearer Token (Laravel Sanctum)

**Exemple de requête :**
```javascript
// Frontend (React)
import api from './config/api';

// Requête GET
const videos = await api.get('/videos');

// Requête POST avec authentification
const response = await api.post('/login', {
  username: 'user123',
  password: 'password123'
});
```

**Configuration API :**
- **URL de base :** `http://localhost:8000/api` (développement)
- **Détection automatique :** Le frontend détecte automatiquement l'URL selon l'environnement
- **Gestion des tokens :** Stockage dans `localStorage`

### 2. **Backend → Base de Données**

**ORM :** Eloquent (Laravel)  
**Base de données :** MySQL  
**Connexion :** Via configuration `.env`

**Exemple :**
```php
// Backend (Laravel)
$videos = Video::where('is_active', true)->get();
```

### 3. **Backend → API Externe (Edamam)**

**Service :** `EdamamService`  
**API :** Edamam Nutrition Analysis API  
**Usage :** Analyse nutritionnelle des repas

**Exemple :**
```php
// Backend (Laravel)
$edamamService = new EdamamService();
$nutrition = $edamamService->analyzeNutrition(['100g poulet', '200g riz']);
```

---

## 🎯 Composants Principaux

### **FRONTEND (React)**

**Structure :**
```
moovly-form/
├── src/
│   ├── components/          # Composants React
│   │   ├── Dashboard.js
│   │   ├── Videos.js
│   │   ├── Exercise.js
│   │   ├── Nutrition.js
│   │   └── ...
│   ├── config/
│   │   └── api.js           # Configuration API (URL, tokens)
│   ├── context/             # Contextes React
│   │   ├── VideoContext.js
│   │   └── NotificationContext.js
│   ├── utils/               # Utilitaires
│   │   ├── auth.js
│   │   └── notifications.js
│   └── App.js               # Composant principal
└── package.json
```

**Technologies :**
- **React 19.1.1** : Framework UI
- **Ant Design 5.26.7** : Bibliothèque de composants
- **React Router DOM 7.8.0** : Navigation
- **Recharts 3.1.2** : Graphiques et statistiques

**Communication :**
- Utilise `fetch` API pour les requêtes HTTP
- Gestion automatique des tokens d'authentification
- Gestion des erreurs (401, 403, 422, etc.)

---

### **BACKEND (Laravel)**

**Structure MVC :**
```
moovly-backend/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/          # Contrôleurs API
│   │           ├── AuthController.php
│   │           ├── VideoController.php
│   │           ├── NutritionController.php
│   │           └── ...
│   ├── Models/               # Modèles Eloquent
│   │   ├── User.php
│   │   ├── Video.php
│   │   ├── Exercise.php
│   │   └── ...
│   ├── Services/             # Services métier
│   │   └── EdamamService.php
│   └── Notifications/         # Notifications
│       └── AppNotification.php
├── routes/
│   └── api.php               # Routes API
├── database/
│   ├── migrations/           # Migrations
│   └── seeders/              # Seeders
└── config/
    ├── cors.php              # Configuration CORS
    ├── sanctum.php           # Configuration authentification
    └── services.php          # Configuration services externes
```

**Technologies :**
- **Laravel 12** : Framework PHP
- **Laravel Sanctum 4.0** : Authentification par tokens
- **Eloquent ORM** : ORM pour MySQL
- **Guzzle HTTP** : Client HTTP pour API externes

**Architecture MVC :**
- **Model** : Représentation des données (Eloquent)
- **View** : Réponses JSON (pas de vues HTML)
- **Controller** : Logique de traitement des requêtes

---

## 🔐 Authentification

**Mécanisme :** Laravel Sanctum (Token-based)

**Flux :**
1. **Inscription/Connexion :**
   ```
   Frontend → POST /api/login → Backend
   Backend → Génère token → Frontend
   Frontend → Stocke token dans localStorage
   ```

2. **Requêtes authentifiées :**
   ```
   Frontend → Requête avec header:
   Authorization: Bearer {token}
   Backend → Vérifie token → Traite requête
   ```

3. **Middleware :**
   - `auth:sanctum` : Vérifie l'authentification
   - `admin` : Vérifie les droits administrateur

---

## 🌐 API Endpoints Principaux

### **Authentification**
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion
- `POST /api/logout` - Déconnexion (protégé)
- `GET /api/user` - Informations utilisateur (protégé)

### **Vidéos**
- `GET /api/videos` - Liste des vidéos
- `GET /api/videos/popular` - Vidéos populaires
- `GET /api/videos/{id}` - Détails d'une vidéo
- `POST /api/videos/{id}/favorite` - Ajouter aux favoris (protégé)

### **Exercices**
- `GET /api/exercises` - Liste des exercices
- `POST /api/exercises/{id}/complete` - Compléter un exercice (protégé)

### **Nutrition (Premium)**
- `POST /api/nutrition/analyze` - Analyser un repas (protégé)
- `GET /api/nutrition/meal-analyses` - Historique des analyses (protégé)
- `POST /api/nutrition/generate-weekly-plan` - Générer un plan hebdomadaire (protégé)

### **Dashboard**
- `GET /api/dashboard/statistics` - Statistiques générales (protégé)
- `GET /api/dashboard/weekly-goals` - Objectifs hebdomadaires (protégé)

---

## 🔌 Intégration API Externe

### **Edamam (Nutrition)**

**Service :** `EdamamService`  
**Endpoints utilisés :**
- Nutrition Analysis API : Analyse nutritionnelle des ingrédients
- Recipe Search API : Recherche de recettes

**Configuration :**
```php
// config/services.php
'edamam' => [
    'app_id' => env('EDAMAM_APP_ID'),
    'app_key' => env('EDAMAM_APP_KEY'),
    'nutrition_analysis_url' => 'https://api.edamam.com/api/nutrition-details',
    'recipe_search_url' => 'https://api.edamam.com/api/recipes/v2',
]
```

**Flux :**
```
Frontend → POST /api/nutrition/analyze
Backend → NutritionController → EdamamService
EdamamService → API Edamam (HTTPS)
API Edamam → Réponse JSON
EdamamService → Formatage des données
Backend → Réponse JSON au Frontend
```

---

## 🔒 Sécurité

### **CORS (Cross-Origin Resource Sharing)**
- **Configuration :** `config/cors.php`
- **Origines autorisées :** `*` (toutes en développement)
- **Méthodes :** GET, POST, PUT, DELETE
- **Headers :** Authorization, Content-Type, Accept

### **Authentification**
- **Laravel Sanctum** : Tokens Bearer
- **Validation CSRF** : Désactivée pour API (utilisation de tokens)
- **Protection des routes :** Middleware `auth:sanctum`

### **Validation**
- **Backend :** Validation Laravel (Form Requests)
- **Frontend :** Validation côté client (Ant Design Forms)

---

## 📊 Base de Données

**SGBD :** MySQL  
**Nom :** `moovly_db`

**Tables principales :**
- `users` : Utilisateurs
- `videos` : Vidéos d'exercices
- `exercises` : Exercices
- `subscriptions` : Abonnements
- `notifications` : Notifications
- `meal_analyses` : Analyses nutritionnelles
- `coaching_goals` : Objectifs de coaching
- `workout_plans` : Plans d'entraînement

**ORM :** Eloquent (Laravel)

---

## 🚀 Déploiement

### **Développement Local**

**Frontend :**
```bash
cd moovly-form
npm install
npm start  # Port 3000
```

**Backend :**
```bash
cd moovly-backend
composer install
php artisan serve  # Port 8000
```

### **Configuration**

**Frontend (.env) :**
```
REACT_APP_API_URL=http://localhost:8000/api
```

**Backend (.env) :**
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly_db
DB_USERNAME=root
DB_PASSWORD=

EDAMAM_APP_ID=your_app_id
EDAMAM_APP_KEY=your_app_key
```

---

## 📝 Résumé des Communications

| Composant Source | Composant Destination | Protocole | Format | Authentification |
|------------------|----------------------|-----------|--------|------------------|
| **Frontend** | **Backend API** | HTTP/HTTPS | JSON | Bearer Token |
| **Backend** | **Base de Données** | MySQL | SQL | Credentials DB |
| **Backend** | **API Edamam** | HTTPS | JSON | API Keys |

---

## 🎯 Points Clés

1. **Séparation Frontend/Backend** : Architecture découplée
2. **API RESTful** : Communication via endpoints REST
3. **Authentification Token** : Laravel Sanctum
4. **ORM Eloquent** : Abstraction base de données
5. **Services Externes** : Intégration Edamam pour nutrition
6. **CORS** : Configuration pour communication cross-origin
7. **Validation** : Côté client et serveur

---

**Date de création :** 2025-01-XX  
**Version :** 1.0.0

