# CHAPITRE 4 : DÉVELOPPEMENT ET RÉALISATION

## 4.1 Environnement de développement

### 4.1.1 Outils utilisés

Le développement de Moovly a été réalisé dans un environnement moderne, axé sur la productivité, la modularité et la compatibilité multiplateforme.

• **Système d'exploitation** : Windows 10
• **IDE principal** : Visual Studio Code
• **Langage backend** : PHP 8.2+
• **Framework backend** : Laravel 12.0
• **Base de données** : SQLite (par défaut) / MySQL (optionnel)
• **Client API** : Postman
• **Gestion de versions** : Git et GitHub
• **Serveur local** : PHP Built-in Server (php artisan serve)
• **Gestion des dépendances** : Composer
• **Conteneurisation** : Docker (pour la phase de déploiement)

**EXTENSIONS VISUAL STUDIO CODE UTILISÉES :**
• **PHP Intelephense** : Autocomplétion, analyse statique et navigation du code PHP.
• **Laravel Extension Pack** : Support Laravel avec Blade, Artisan, etc.
• **REST Client** : Test rapide des endpoints API.
• **Prettier / PHP CS Fixer** : Formatage automatique du code.
• **GitLens** : Gestion avancée des commits et branches Git.
• **PHP Debug** : Débogage avec Xdebug.

---

### 4.1.2 Configuration du projet Laravel

Le projet Moovly a été initialisé à l'aide de Composer :

```bash
composer create-project laravel/laravel moovly-backend
cd moovly-backend
```

**Installation des dépendances principales :**
```bash
composer require laravel/sanctum
composer require guzzlehttp/guzzle  # Pour les appels API externes (Edamam)
```

**Création des contrôleurs API :**
```bash
php artisan make:controller Api/AuthController
php artisan make:controller Api/VideoController
php artisan make:controller Api/ExerciseController
php artisan make:controller Api/SubscriptionController
php artisan make:controller Api/NutritionController
php artisan make:controller Api/CoachingController
```

**Création des modèles :**
```bash
php artisan make:model Exercise
php artisan make:model Video
php artisan make:model Subscription
php artisan make:model CoachingSession
php artisan make:model NutritionPlan
```

**CONFIGURATION DE LA BASE DE DONNÉES**

Dans le fichier `.env`, la connexion à la base de données a été définie ainsi :

**Pour SQLite (par défaut) :**
```env
DB_CONNECTION=sqlite
DB_DATABASE=C:\Users\User\Desktop\revision-ant-design (2)\revision-ant-design\moovly-backend\database\database.sqlite
```

**Pour MySQL (optionnel) :**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly_db
DB_USERNAME=root
DB_PASSWORD=
```

**Configuration dans `config/database.php` :**
```php
'default' => env('DB_CONNECTION', 'sqlite'),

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

---

### 4.1.3 Structure du projet

La structure du projet est organisée selon le modèle MVC de Laravel :

```
moovly-backend/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/          # Contrôleurs API
│   │   │       ├── AuthController.php
│   │   │       ├── VideoController.php
│   │   │       ├── ExerciseController.php
│   │   │       ├── SubscriptionController.php
│   │   │       ├── NutritionController.php
│   │   │       └── CoachingController.php
│   │   └── Middleware/       # Middlewares
│   │       ├── EnsureUserIsAdmin.php
│   │       └── EnsureUserHasSubscription.php
│   ├── Models/               # Modèles Eloquent
│   │   ├── User.php
│   │   ├── Exercise.php
│   │   ├── Video.php
│   │   ├── Subscription.php
│   │   ├── CoachingSession.php
│   │   └── NutritionPlan.php
│   ├── Services/             # Services métier
│   │   └── EdamamService.php
│   └── Notifications/        # Notifications Laravel
│       ├── AppNotification.php
│       └── EmailVerification.php
│
├── routes/
│   └── api.php               # Routes API
│
├── database/
│   ├── migrations/           # Migrations
│   ├── seeders/              # Seeders
│   └── factories/            # Factories
│
└── config/                    # Configuration
    ├── database.php
    ├── sanctum.php
    └── cors.php
```

Cette structure modulaire facilite la maintenance et l'évolution du projet, chaque contrôleur gérant un domaine spécifique (authentification, vidéos, exercices, abonnements, nutrition, coaching).

---

## 4.2 Développement des principales fonctionnalités

### 4.2.1 Authentification et gestion des utilisateurs

Le système d'authentification repose sur **Laravel Sanctum** pour la génération de tokens d'API sécurisés.

**Exemple : Inscription utilisateur**

```php
// app/Http/Controllers/Api/AuthController.php
public function register(Request $request)
{
    $validated = $request->validate([
        'firstName' => 'required|string|max:255',
        'lastName' => 'required|string|max:255',
        'username' => 'required|string|max:255|unique:users',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:8|confirmed',
    ]);

    $user = User::create([
        'first_name' => $validated['firstName'],
        'last_name' => $validated['lastName'],
        'username' => $validated['username'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
    ]);

    // Génération du token Sanctum
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Utilisateur créé avec succès',
        'user' => $user,
        'token' => $token,
    ], 201);
}
```

**Exemple : Connexion et génération du token**

```http
POST /api/login
Content-Type: application/json

{
    "username": "daniel",
    "password": "1234"
}
```

**Réponse :**
```json
{
    "message": "Connexion réussie",
    "token": "1|abcdef1234567890...",
    "user": {
        "id": 1,
        "username": "daniel",
        "email": "daniel@example.com"
    }
}
```

L'authentification permet ensuite d'accéder aux endpoints protégés via l'en-tête :
```
Authorization: Bearer <token>
```

**Exemple d'utilisation dans les routes :**
```php
// routes/api.php
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    Route::get('/exercises', [ExerciseController::class, 'index']);
    Route::post('/exercises/{id}/complete', [ExerciseController::class, 'complete']);
});
```

---

### 4.2.2 Gestion des exercices (Exercises)

Les utilisateurs peuvent consulter, filtrer et compléter les exercices disponibles. Chaque exercice contient un titre, une description, un niveau, une catégorie, un lieu, une URL YouTube et des points de récompense.

**Exemple : Modèle Exercise**

```php
// app/Models/Exercise.php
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
        'location',        // home, gym, outdoor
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

**Exemple : Endpoint GET (Postman)**

```http
GET http://127.0.0.1:8000/api/exercises
Authorization: Bearer <token>
```

**Réponse :**
```json
[
    {
        "id": 1,
        "title": "Squats",
        "description": "Exercice de musculation des jambes",
        "level": "beginner",
        "category": "musculation",
        "location": "home",
        "youtube_url": "https://youtube.com/watch?v=...",
        "points_reward": 10
    }
]
```

**Exemple : Compléter un exercice**

```http
POST http://127.0.0.1:8000/api/exercises/1/complete
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "message": "Exercice complété avec succès",
    "points_earned": 10,
    "user": {
        "points": 150,
        "exercises_completed": 5
    }
}
```

---

### 4.2.3 Gestion des abonnements

Les abonnements (gratuits, Basic ou Premium) sont liés à chaque utilisateur via la table pivot `user_subscriptions`.

**Modèle Subscription**

```php
// app/Models/Subscription.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'original_price',
        'discount_percent',
        'promotion_name',
        'currency',
        'duration_days',
        'duration_months',
        'features',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'discount_percent' => 'decimal:2',
        'duration_days' => 'integer',
        'features' => 'array',
        'is_active' => 'boolean',
    ];

    // Relations
    public function userSubscriptions()
    {
        return $this->hasMany(UserSubscription::class);
    }
}
```

**Exemple : Souscrire à un abonnement**

```http
POST http://127.0.0.1:8000/api/subscribe
Authorization: Bearer <token>
Content-Type: application/json

{
    "subscription_id": 2
}
```

**Réponse :**
```json
{
    "message": "Abonnement activé avec succès",
    "subscription": {
        "id": 2,
        "type": "premium",
        "start_date": "2025-01-15",
        "end_date": "2025-02-15"
    }
}
```

---

### 4.2.4 Gestion des vidéos

Les vidéos sont gérées via le contrôleur `VideoController` avec des fonctionnalités de recherche, filtrage et favoris.

**Exemple : Modèle Video**

```php
// app/Models/Video.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    protected $fillable = [
        'title',
        'instructor',
        'category',
        'youtube_url',
        'thumbnail',
        'status',
        'is_exclusive',
    ];

    // Relations
    public function users()
    {
        return $this->belongsToMany(User::class, 'user_video_favorites')
                    ->withTimestamps();
    }
}
```

---

## 4.3 Tests et validation

### 4.3.1 Tests des endpoints via Postman

L'API a été testée à l'aide de Postman à chaque étape du développement.

**Les principaux endpoints vérifiés :**

| Ressource | Méthode | URL | Description |
|-----------|---------|-----|-------------|
| Utilisateur | POST | `/api/register` | Créer un compte utilisateur |
| Authentification | POST | `/api/login` | Générer un token Sanctum |
| Authentification | POST | `/api/logout` | Déconnexion (protégé) |
| Utilisateur | GET | `/api/user` | Informations utilisateur (protégé) |
| Exercices | GET | `/api/exercises` | Lister les exercices disponibles |
| Exercices | POST | `/api/exercises/{id}/complete` | Compléter un exercice (protégé) |
| Vidéos | GET | `/api/videos` | Lister les vidéos disponibles |
| Vidéos | POST | `/api/videos` | Ajouter une vidéo (admin) |
| Abonnement | GET | `/api/subscriptions` | Voir les abonnements disponibles |
| Abonnement | GET | `/api/current-subscription` | Voir l'abonnement actuel (protégé) |
| Abonnement | POST | `/api/subscribe` | Souscrire à un abonnement (protégé) |
| Coaching | GET | `/api/coaching/sessions` | Sessions de coaching (Premium) |
| Nutrition | GET | `/api/nutrition/plans` | Plans nutritionnels (Premium) |

**Exemple de test Postman :**

1. **Inscription :**
   - Méthode : `POST`
   - URL : `http://127.0.0.1:8000/api/register`
   - Body (JSON) :
     ```json
     {
         "firstName": "John",
         "lastName": "Doe",
         "username": "johndoe",
         "email": "john@example.com",
         "password": "password123",
         "password_confirmation": "password123"
     }
     ```

2. **Connexion :**
   - Méthode : `POST`
   - URL : `http://127.0.0.1:8000/api/login`
   - Body (JSON) :
     ```json
     {
         "username": "johndoe",
         "password": "password123"
     }
     ```
   - Copier le token reçu dans la réponse

3. **Accès protégé :**
   - Méthode : `GET`
   - URL : `http://127.0.0.1:8000/api/user`
   - Headers :
     ```
     Authorization: Bearer <token>
     Accept: application/json
     ```

---

### 4.3.2 Tests automatiques avec PHPUnit

Des tests unitaires et fonctionnels ont été mis en place pour garantir la fiabilité du code.

**Exemple : Test d'authentification**

```php
// tests/Feature/AuthTest.php
<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register()
    {
        $response = $this->postJson('/api/register', [
            'firstName' => 'John',
            'lastName' => 'Doe',
            'username' => 'johndoe',
            'email' => 'john@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201)
                 ->assertJsonStructure([
                     'message',
                     'user',
                     'token',
                 ]);

        $this->assertDatabaseHas('users', [
            'username' => 'johndoe',
            'email' => 'john@example.com',
        ]);
    }

    public function test_user_can_login()
    {
        $user = User::factory()->create([
            'username' => 'johndoe',
            'password' => bcrypt('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'username' => 'johndoe',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'message',
                     'token',
                     'user',
                 ]);
    }
}
```

**Exemple : Test de complétion d'exercice**

```php
// tests/Feature/ExerciseTest.php
<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Exercise;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

class ExerciseTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_complete_exercise()
    {
        $user = User::factory()->create();
        $exercise = Exercise::factory()->create([
            'points_reward' => 10,
        ]);

        Sanctum::actingAs($user);

        $response = $this->postJson("/api/exercises/{$exercise->id}/complete");

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'message',
                     'points_earned',
                     'user',
                 ]);

        $this->assertDatabaseHas('user_exercises', [
            'user_id' => $user->id,
            'exercise_id' => $exercise->id,
        ]);
    }
}
```

**Exécution des tests :**
```bash
php artisan test
```

---

## 4.4 Migration et déploiement

### 4.4.1 Migrations de la base de données

Une fois les modèles créés, les migrations sont générées puis appliquées :

**Création d'une migration :**
```bash
php artisan make:migration create_exercises_table
php artisan make:migration create_videos_table
php artisan make:migration create_subscriptions_table
```

**Exemple de migration :**
```php
// database/migrations/2025_01_15_100000_create_exercises_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exercises', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->enum('level', ['beginner', 'intermediate', 'advanced', 'elite', 'legend']);
            $table->string('category')->nullable();
            $table->string('location')->nullable();
            $table->string('youtube_url')->nullable();
            $table->integer('points_reward')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exercises');
    }
};
```

**Application des migrations :**
```bash
php artisan migrate
```

**Pour SQLite, vérifier la création des tables :**
```bash
# Ouvrir la base de données SQLite
sqlite3 database/database.sqlite
.tables
```

**Pour MySQL, vérifier la création des tables :**
```sql
SHOW TABLES IN moovly_db;
```

**Seeders pour les données initiales :**
```bash
php artisan make:seeder ExerciseSeeder
php artisan make:seeder VideoSeeder
php artisan make:seeder SubscriptionSeeder
```

**Exécution des seeders :**
```bash
php artisan db:seed
# Ou un seeder spécifique
php artisan db:seed --class=ExerciseSeeder
```

---

### 4.4.2 Déploiement sur serveur distant

Le backend Laravel a été préparé pour le déploiement sur un hébergement cloud (par exemple Render, Railway, ou Heroku) :

**1. Création d'un fichier Dockerfile**

```dockerfile
FROM php:8.2-fpm

WORKDIR /var/www/html

# Installation des dépendances système
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip

# Installation des extensions PHP
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# Installation de Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copie des fichiers du projet
COPY . .

# Installation des dépendances
RUN composer install --no-dev --optimize-autoloader

# Configuration des permissions
RUN chown -R www-data:www-data /var/www/html
RUN chmod -R 755 /var/www/html/storage

# Exposer le port
EXPOSE 8000

# Commande de démarrage
CMD php artisan serve --host=0.0.0.0 --port=8000
```

**2. Configuration de PHP-FPM avec nginx**

Pour une production plus robuste, utiliser PHP-FPM avec nginx :

```nginx
# nginx.conf
server {
    listen 80;
    server_name api.moovly.com;
    root /var/www/html/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

**3. Définition des variables d'environnement (.env)**

```env
APP_NAME=Moovly
APP_ENV=production
APP_KEY=base64:...
APP_DEBUG=false
APP_URL=https://api.moovly.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly_db
DB_USERNAME=moovly_user
DB_PASSWORD=secure_password

SANCTUM_STATEFUL_DOMAINS=moovly.com,www.moovly.com
SESSION_DRIVER=cookie
SESSION_DOMAIN=.moovly.com
```

**4. Intégration continue via GitHub Actions**

```yaml
# .github/workflows/deploy.yml
name: Deploy Laravel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup PHP
      uses: shivammathur/setup-php@v2
      with:
        php-version: '8.2'
    
    - name: Install Dependencies
      run: composer install --no-dev --optimize-autoloader
    
    - name: Run Tests
      run: php artisan test
    
    - name: Deploy to Server
      run: |
        # Scripts de déploiement
        php artisan migrate --force
        php artisan config:cache
        php artisan route:cache
        php artisan view:cache
```

---

## 4.5 Résultats et perspectives

Le développement de Moovly sous Laravel 12 a permis de réaliser un backend robuste, sécurisé et évolutif, tout en facilitant l'intégration avec le frontend React (PWA).

Les tests menés via Postman et les scripts PHPUnit ont confirmé la stabilité des endpoints. L'utilisation de Laravel Sanctum pour l'authentification, d'Eloquent ORM pour la gestion des données, et de la structure MVC claire a grandement facilité le développement et la maintenance.

**Fonctionnalités réalisées :**
- ✅ Système d'authentification complet avec vérification email
- ✅ Gestion des utilisateurs avec niveaux et points
- ✅ Système d'exercices avec progression
- ✅ Gestion des vidéos avec favoris
- ✅ Système d'abonnements (Free, Basic, Premium)
- ✅ Coaching personnalisé (Premium)
- ✅ Nutrition avancée avec intégration Edamam (Premium)
- ✅ Système de notifications
- ✅ Tableau de bord avec statistiques
- ✅ Gestion des avis utilisateurs

**Perspectives d'amélioration :**
- Intégration d'un système de recommandations intelligentes (IA/ML).
- Ajout de notifications push via Firebase Cloud Messaging.
- Tableau de bord analytique avancé pour le suivi des utilisateurs.
- Intégration de paiements en ligne (Stripe, PayPal).
- Application mobile native avec React Native (optionnel).
- Système de challenges et compétitions entre utilisateurs.
- Intégration avec des trackers de fitness (Fitbit, Apple Health).

