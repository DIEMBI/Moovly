# CHAPITRE 3 : ARCHITECTURE ET TECHNOLOGIES

## 3.1 Architecture technique

### 3.1.1 Architecture globale

L'application Moovly repose sur une architecture client-serveur composée de deux principales couches :

• **Couche présentation (Frontend)** :
Application web React 19 configurée en Progressive Web App (PWA), développée avec Ant Design pour l'interface utilisateur. La gestion d'état est assurée par React Context API, et la navigation par React Router DOM. L'application peut être installée sur mobile via le navigateur.

• **Couche applicative (Backend API)** :
Développée avec Laravel 12, elle gère la logique métier, la sécurité, l'authentification via Laravel Sanctum et l'accès aux données via Eloquent ORM. L'API expose les ressources principales : utilisateurs, exercices, vidéos, abonnements, nutrition et statistiques.

---

### 3.1.2 Architecture frontend – Composants React

L'application frontend adopte une architecture basée sur les composants React avec gestion d'état via Context API. Contrairement à une application mobile native avec React Native, Moovly est une Progressive Web App (PWA) développée avec React, permettant une installation sur mobile tout en restant une application web.

**Structure des composants :**
• Composants fonctionnels : Utilisation de React Hooks (useState, useEffect, useContext)
• Composants de présentation : Interface utilisateur avec Ant Design
• Composants conteneurs : Gestion de la logique métier et communication avec l'API

**Gestion d'état :**
• Context API : Pour l'état global (notifications, vidéos, authentification)
  - `NotificationContext` : Gestion des notifications et du compteur de notifications non lues
  - `VideoContext` : Gestion de l'état des vidéos et des opérations CRUD
• LocalStorage : Pour la persistance des données (token d'authentification, informations utilisateur)
• État local : useState pour l'état spécifique à chaque composant

**Routage :**
• React Router DOM pour la navigation entre les pages
• Routes protégées pour les pages nécessitant une authentification
• Redirection automatique en cas de non-authentification

**Service Worker (PWA) :**
• Mise en cache des ressources statiques
• Fonctionnement hors ligne
• Installation sur mobile via le navigateur

---

### 3.1.3 Architecture backend – Pattern MVC

Le backend Laravel repose sur le pattern MVC (Model-View-Controller), qui structure l'application en trois couches :

• **Model** : représente la structure des données et les relations entre les entités via Eloquent ORM (User, Subscription, Exercise, Video, CoachingGoal, WorkoutPlan, CoachingSession, etc.).

• **View** : Dans le contexte d'une API REST, les vues sont remplacées par des contrôleurs qui retournent des réponses JSON.

• **Controller** : contient la logique métier et gère les requêtes API (AuthController, VideoController, NutritionController, CoachingController, ExerciseController, etc.).

**Structure du backend :**
```
moovly-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/          # Contrôleurs API
│   │   └── Middleware/       # Middlewares
│   ├── Models/               # Modèles Eloquent
│   ├── Services/             # Services métier (ex: EdamamService)
│   ├── Notifications/        # Notifications Laravel
│   └── Providers/            # Service Providers
├── routes/
│   └── api.php               # Routes API
├── database/
│   ├── migrations/            # Migrations
│   ├── seeders/              # Seeders
│   └── factories/            # Factories
└── config/                    # Configuration
```

**Exemple de modèle Eloquent** :
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exercise extends Model
{
    protected $fillable = [
        'title',
        'description',
        'level',           // beginner, intermediate, advanced, elite, legend
        'category',        // cardio, musculation, yoga, etc.
        'location',         // home, gym, outdoor
        'youtube_url',
        'points_reward',
    ];

    protected $casts = [
        'points_reward' => 'integer',
        'created_at' => 'datetime',
    ];

    // Relations
    public function users()
    {
        return $this->belongsToMany(User::class, 'user_exercises')
                    ->withPivot('completed_at', 'duration_minutes', 'calories_burned', 'points_earned')
                    ->withTimestamps();
    }
}
```

**Exemple de contrôleur Laravel (version simplifiée)** :
```php
<?php

namespace App\Http\Controllers\Api;

use App\Models\Exercise;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ExerciseController extends Controller
{
    public function index(Request $request)
    {
        $query = Exercise::query();

        // Recherche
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
}
```

*Note : Le contrôleur réel contient une logique métier plus complexe incluant la gestion des abonnements, des niveaux utilisateur, des points, et la limitation d'accès selon le type d'abonnement.*

**Exemple de routes Laravel** :
```php
// routes/api.php
use App\Http\Controllers\Api\ExerciseController;

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/exercises', [ExerciseController::class, 'index']);
    Route::post('/exercises', [ExerciseController::class, 'store']);
    Route::get('/exercises/{id}', [ExerciseController::class, 'show']);
    Route::put('/exercises/{id}', [ExerciseController::class, 'update']);
    Route::delete('/exercises/{id}', [ExerciseController::class, 'destroy']);
});
```

---

## 3.2 Choix technologiques

### 3.2.1 Technologies Frontend

• **React 19.1.1** :
Bibliothèque JavaScript moderne pour construire des interfaces utilisateur. Utilisée pour développer tous les composants de l'application.

• **Ant Design (antd) 5.26.7** :
Bibliothèque de composants UI complète et professionnelle, fournissant des composants prêts à l'emploi (formulaires, tableaux, modales, notifications, etc.).

• **React Router DOM 7.8.0** :
Bibliothèque de routage pour applications React single-page, permettant la navigation fluide sans rechargement de page.

• **React Context API** :
Gestion de l'état global sans bibliothèque externe (notifications, vidéos, authentification).

• **Recharts 3.1.2** :
Bibliothèque de graphiques pour React, utilisée pour afficher les statistiques et diagrammes nutritionnels.

• **Service Worker (PWA)** :
Permet le fonctionnement hors ligne et l'installation sur mobile via le navigateur.

---

### 3.2.2 Technologies Backend

• **Laravel 12.0**

Justifications :
- Respect du modèle MVC, structure claire et modulaire.
- Eloquent ORM performant, simplifiant la gestion de la base de données.
- Système d'authentification intégré via Laravel Sanctum (tokens d'API).
- Middleware puissant pour la gestion des requêtes (CORS, authentification, validation).
- Système de migrations pour la gestion du schéma de base de données.
- Support natif pour les notifications, les queues, et les événements.

• **Laravel Sanctum 4.0**

Justifications :
- Solution d'authentification légère pour applications SPA et mobiles.
- Génération de tokens d'API sécurisés.
- Gestion simple des sessions et tokens.
- Intégration native avec Laravel.

• **Base de données : SQLite (par défaut) / MySQL (optionnel)**

Justifications :
- **SQLite** : Base de données par défaut, idéale pour le développement et les petits déploiements. Pas besoin de serveur de base de données séparé. Facile à déployer.
- **MySQL** : Supporté et configuré pour la production. Bonne intégration avec Laravel via Eloquent ORM. Performances élevées pour les opérations transactionnelles. Stabilité et compatibilité multi-plateformes.

**Exemple de configuration Laravel** :
```php
// config/database.php
'default' => env('DB_CONNECTION', 'sqlite'), // SQLite par défaut

'connections' => [
    'sqlite' => [
        'driver' => 'sqlite',
        'database' => env('DB_DATABASE', database_path('database.sqlite')),
    ],
    
    'mysql' => [
        'driver' => 'mysql',
        'host' => env('DB_HOST', '127.0.0.1'),
        'database' => env('DB_DATABASE', 'moovly_db'),
        'username' => env('DB_USERNAME', 'root'),
        'password' => env('DB_PASSWORD', ''),
        'charset' => 'utf8mb4',
        'collation' => 'utf8mb4_unicode_ci',
    ],
],
```

**Authentification Laravel Sanctum** :
```php
// Laravel Sanctum est inclus par défaut dans Laravel 12
// Configuration dans config/sanctum.php (générée automatiquement)

// routes/api.php
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
```

**Modèle utilisateur Laravel** :
```php
<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    protected $fillable = [
        'name',
        'email',
        'password',
        'fitness_level',
        'goals',
        'email_verified_at',
        'level',              // beginner, intermediate, advanced, elite, legend
        'points',             // Points accumulés
        'exercises_completed', // Nombre d'exercices complétés
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Relations
    public function subscriptions() { ... }
    public function exercises() { ... }
    public function videos() { ... }
    // ... autres relations
}
```

---

## 3.3 Sécurité et performance

### 3.3.1 Sécurité

• Authentification sécurisée par Laravel Sanctum (tokens d'API).
• Hashage des mots de passe avec l'algorithme bcrypt (par défaut Laravel).
• Protection CSRF activée pour les requêtes web.
• Configuration CORS pour autoriser les requêtes cross-origin depuis le frontend.
• Validation des données via les Form Requests Laravel.
• Vérification email obligatoire avec code à 6 chiffres.
• Middleware d'autorisation pour les rôles (admin) et abonnements (Premium, Basic).

### 3.3.2 Optimisation des performances

• Mise en cache via Laravel Cache (Redis, Memcached, ou fichier).
• Pagination automatique des réponses API via Laravel Pagination.
• Compression Gzip activée sur le serveur (nginx/Apache).
• Optimisation Eloquent (eager loading avec with(), select(), etc.).
• Lazy loading côté frontend pour les images et vidéos.
• Code splitting automatique via React Scripts.
• Service Worker pour la mise en cache des ressources statiques.

---

## 3.4 Pipeline DevOps et déploiement

• **Docker** : conteneurisation du backend Laravel et de la base de données (SQLite/MySQL).
• **GitHub Actions** : intégration continue et déploiement automatique.
• **Environnements isolés (.env)** : pour la gestion sécurisée des variables sensibles.
• **Serveur de production** : PHP-FPM + nginx (ou Apache).
• **Scripts de démarrage** : Scripts batch (.bat) pour démarrer rapidement le backend et le frontend.

---

## 3.5 Avantages de Laravel pour Moovly

• Rapidité de développement grâce à Eloquent ORM et l'écosystème Laravel.
• Sécurité renforcée (authentification Sanctum, validation, protection CSRF).
• Scalabilité : support du cache (Redis), des queues asynchrones et du load balancing.
• Maintenance facilitée grâce à la structure MVC claire et aux conventions Laravel.
• Écosystème riche : packages Composer, migrations, seeders, factories.
• Documentation complète et communauté active.
• Intégration native avec les services externes (APIs, notifications, emails).

