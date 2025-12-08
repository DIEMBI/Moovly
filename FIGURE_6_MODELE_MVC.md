# Figure 6 : Modèle MVC (Model-View-Controller)

## 📚 Qu'est-ce que le modèle MVC ?

Le **MVC (Model-View-Controller)** est un **pattern architectural** (modèle de conception) qui sépare une application en trois composants principaux pour organiser le code de manière claire et maintenable.

## 🎯 Les trois composants du MVC

### 1. **Model (Modèle)** 📊
- **Rôle** : Représente les **données** et la **logique métier** liée aux données
- **Responsabilités** :
  - Structure des données (tables de base de données)
  - Relations entre les entités (ex: un User a plusieurs Videos)
  - Validation des données
  - Accès à la base de données via Eloquent ORM
- **Exemples dans Moovly** :
  - `User.php` : Modèle utilisateur
  - `Video.php` : Modèle vidéo
  - `Exercise.php` : Modèle exercice
  - `Subscription.php` : Modèle abonnement

### 2. **View (Vue)** 🖼️
- **Rôle** : Représente la **présentation** des données à l'utilisateur
- **Dans une API REST** : Les vues sont remplacées par des **réponses JSON**
- **Responsabilités** :
  - Formatage des données pour l'API
  - Retour de réponses JSON structurées
- **Exemples dans Moovly** :
  - Réponses JSON des contrôleurs API
  - Format : `{ "data": [...], "message": "..." }`

### 3. **Controller (Contrôleur)** 🎮
- **Rôle** : Gère les **requêtes HTTP** et coordonne les interactions entre Model et View
- **Responsabilités** :
  - Recevoir les requêtes HTTP (GET, POST, PUT, DELETE)
  - Appeler les Models pour récupérer/modifier les données
  - Appeler les Services pour la logique métier complexe
  - Retourner des réponses JSON (View)
- **Exemples dans Moovly** :
  - `AuthController.php` : Authentification
  - `VideoController.php` : Gestion des vidéos
  - `NutritionController.php` : Gestion de la nutrition
  - `ExerciseController.php` : Gestion des exercices

## 🔄 Flux de fonctionnement MVC

```
1. Requête HTTP (Frontend)
   ↓
2. Route (routes/api.php)
   ↓
3. Middleware (Authentification, CORS, etc.)
   ↓
4. Controller (traitement de la requête)
   ↓
5. Model (accès aux données via Eloquent ORM)
   ↓
6. Base de données (MySQL)
   ↓
7. Model (retour des données)
   ↓
8. Controller (formatage en JSON)
   ↓
9. Réponse JSON (View)
   ↓
10. Frontend (affichage)
```

## 📁 Structure MVC dans Moovly

### Emplacement des fichiers

```
moovly-backend/
├── app/
│   ├── Models/                    ← MODELS (M)
│   │   ├── User.php
│   │   ├── Video.php
│   │   ├── Exercise.php
│   │   └── Subscription.php
│   │
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/                ← CONTROLLERS (C)
│   │   │       ├── AuthController.php
│   │   │       ├── VideoController.php
│   │   │       ├── NutritionController.php
│   │   │       └── ExerciseController.php
│   │   │
│   │   └── Middleware/            ← Middlewares (sécurité, validation)
│   │
│   └── Services/                  ← Services métier (logique complexe)
│       └── EdamamService.php
│
├── routes/
│   └── api.php                    ← Routes (associent URLs aux Controllers)
│
└── database/
    └── migrations/                ← Structure des tables (Models)
```

## 💡 Exemple concret dans Moovly

### Scénario : Récupérer la liste des vidéos

1. **Requête HTTP** : `GET /api/videos`
2. **Route** (`routes/api.php`) :
   ```php
   Route::get('/videos', [VideoController::class, 'index']);
   ```
3. **Controller** (`VideoController.php`) :
   ```php
   public function index() {
       $videos = Video::all();  // Appel au Model
       return response()->json($videos);  // Retour JSON (View)
   }
   ```
4. **Model** (`Video.php`) :
   ```php
   class Video extends Model {
       // Relations, validations, etc.
   }
   ```
5. **Base de données** : Récupération des données depuis MySQL
6. **Réponse JSON** : Retour au frontend

## 🎨 Avantages du modèle MVC

1. **Séparation des responsabilités** : Chaque composant a un rôle clair
2. **Maintenabilité** : Code organisé et facile à modifier
3. **Réutilisabilité** : Les Models peuvent être utilisés par plusieurs Controllers
4. **Testabilité** : Chaque composant peut être testé indépendamment
5. **Scalabilité** : Facilite l'ajout de nouvelles fonctionnalités

## 🔍 Différence avec d'autres patterns

- **MVC (Laravel)** : Model-View-Controller
- **MVT (Django)** : Model-View-Template (utilisé par Django/Python)
- **MVVM (Angular)** : Model-View-ViewModel

**Important** : Laravel utilise **MVC**, pas MVT !

## 📍 Placement dans le mémoire

- **Chapitre** : Chapitre 3 - Architecture et Technologies
- **Section** : 3.1.3 (Architecture backend – Pattern MVC)
- **Légende** : "Figure 6 : Modèle MVC"

## 📝 Note importante

Dans le contexte d'une **API REST** (comme Moovly), la "View" du MVC est remplacée par des **réponses JSON**. Il n'y a pas de fichiers de vue HTML traditionnels, mais plutôt des réponses JSON structurées retournées par les Controllers.

---

## 🎨 Diagramme Mermaid

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#1890ff', 'primaryTextColor':'#fff', 'primaryBorderColor':'#1890ff', 'lineColor':'#1890ff', 'secondaryColor':'#52c41a', 'tertiaryColor':'#faad14'}}}%%

graph TB
    subgraph Frontend["🖥️ FRONTEND (React)"]
        direction LR
        UserAction["👤 Action Utilisateur<br/>(Clic, Formulaire)"]
        HTTPRequest["📡 Requête HTTP<br/>(GET, POST, PUT, DELETE)"]
        
        UserAction --> HTTPRequest
    end
    
    subgraph Backend["⚙️ BACKEND (Laravel - MVC)"]
        direction TB
        
        subgraph Routes["📍 Routes (routes/api.php)"]
            Route["Route::get('/videos',<br/>VideoController::index)"]
        end
        
        subgraph Middleware["🛡️ Middleware"]
            Auth["Authentification<br/>(Laravel Sanctum)"]
            CORS["CORS"]
            Validation["Validation"]
        end
        
        subgraph Controller["🎮 CONTROLLER (C)"]
            direction TB
            VideoController["VideoController<br/>• index()<br/>• store()<br/>• update()<br/>• destroy()"]
            AuthController["AuthController<br/>• login()<br/>• register()"]
            NutritionController["NutritionController<br/>• analyze()"]
        end
        
        subgraph Service["🔧 Services (Logique Métier)"]
            EdamamService["EdamamService<br/>(API Nutrition)"]
        end
        
        subgraph Model["📊 MODEL (M)"]
            direction TB
            VideoModel["Video Model<br/>(Eloquent ORM)"]
            UserModel["User Model<br/>(Eloquent ORM)"]
            ExerciseModel["Exercise Model<br/>(Eloquent ORM)"]
        end
        
        Route --> Middleware
        Middleware --> Controller
        Controller --> Service
        Controller --> Model
    end
    
    subgraph Database["💾 BASE DE DONNÉES (MySQL)"]
        direction TB
        Tables["📋 Tables:<br/>• users<br/>• videos<br/>• exercises<br/>• subscriptions"]
    end
    
    subgraph View["🖼️ VIEW (V) - Réponses JSON"]
        direction TB
        JSONResponse["📄 Réponse JSON<br/>{<br/>  'data': [...],<br/>  'message': '...'<br/>}"]
    end
    
    HTTPRequest --> Routes
    Model -->|"Eloquent ORM<br/>(Requêtes SQL)"| Database
    Database -->|"Données"| Model
    Model -->|"Données formatées"| Controller
    Controller -->|"Réponse JSON"| View
    View -->|"HTTP Response"| Frontend
    
    style Frontend fill:#e6f7ff,stroke:#1890ff,stroke-width:3px
    style Backend fill:#f6ffed,stroke:#52c41a,stroke-width:3px
    style Controller fill:#fff1b8,stroke:#faad14,stroke-width:3px
    style Model fill:#fff1b8,stroke:#faad14,stroke-width:3px
    style View fill:#fff1b8,stroke:#faad14,stroke-width:3px
    style Database fill:#fffbe6,stroke:#faad14,stroke-width:3px
    style Routes fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Middleware fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Service fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style VideoController fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style AuthController fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style NutritionController fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style VideoModel fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style UserModel fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style ExerciseModel fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style JSONResponse fill:#ffe7ba,stroke:#faad14,stroke-width:2px
```

## 📁 Structure de répertoires réelle (comme sur l'image)

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#1890ff', 'primaryTextColor':'#fff', 'primaryBorderColor':'#1890ff', 'lineColor':'#1890ff', 'secondaryColor':'#52c41a', 'tertiaryColor':'#faad14'}}}%%

graph TB
    subgraph Root["📁 moovly-backend/"]
        direction TB
        
        subgraph App["📁 app/"]
            direction TB
            
            subgraph Http["📁 Http/"]
                direction TB
                
                subgraph Controllers["📁 Controllers/"]
                    direction TB
                    ApiControllers["📁 Api/<br/># Contrôleurs API<br/>• AuthController.php<br/>• VideoController.php<br/>• ExerciseController.php<br/>• NutritionController.php<br/>• etc."]
                end
                
                Middleware["📁 Middleware/<br/># Middlewares<br/>• HandleCors.php<br/>• EnsureUserIsAdmin.php<br/>• EnsureUserHasSubscription.php"]
            end
            
            Models["📁 Models/<br/># Modèles Eloquent<br/>• User.php<br/>• Video.php<br/>• Exercise.php<br/>• Subscription.php<br/>• etc."]
            
            Services["📁 Services/<br/># Services métier<br/>• EdamamService.php"]
            
            Notifications["📁 Notifications/<br/># Notifications Laravel<br/>• AppNotification.php<br/>• EmailVerification.php"]
            
            Providers["📁 Providers/<br/># Service Providers<br/>• AppServiceProvider.php"]
        end
        
        Routes["📁 routes/<br/>api.php<br/># Routes API"]
        
        subgraph Database["📁 database/"]
            direction TB
            Migrations["📁 migrations/<br/># Migrations<br/>(34 fichiers)"]
            Seeders["📁 seeders/<br/># Seeders<br/>• DatabaseSeeder.php<br/>• VideoSeeder.php<br/>• etc."]
            Factories["📁 factories/<br/># Factories<br/>• UserFactory.php"]
        end
        
        Config["📁 config/<br/># Configuration<br/>• app.php<br/>• database.php<br/>• cors.php<br/>• etc."]
    end
    
    style Root fill:#f0f0f0,stroke:#333,stroke-width:3px
    style App fill:#e6f7ff,stroke:#1890ff,stroke-width:2px
    style Http fill:#f6ffed,stroke:#52c41a,stroke-width:2px
    style Controllers fill:#fff1b8,stroke:#faad14,stroke-width:2px
    style ApiControllers fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style Middleware fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Models fill:#fff1b8,stroke:#faad14,stroke-width:2px
    style Services fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Notifications fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Providers fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Routes fill:#fff1b8,stroke:#faad14,stroke-width:2px
    style Database fill:#fffbe6,stroke:#faad14,stroke-width:2px
    style Migrations fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style Seeders fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style Factories fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style Config fill:#d9f7be,stroke:#52c41a,stroke-width:2px
```

### Légende des couleurs

- 🟡 **Jaune (Controller/Model/View)** : Composants MVC principaux
- 🟢 **Vert (Routes/Middleware/Services)** : Composants de support
- 🔵 **Bleu (app/)** : Répertoire principal de l'application

## 📦 Fichiers disponibles

1. **`FIGURE_6_MODELE_MVC.mmd`** - Diagramme Mermaid du flux MVC
2. **`FIGURE_6_MODELE_MVC_STRUCTURE.mmd`** - Diagramme de la structure de répertoires (comme sur l'image)
3. **`FIGURE_6_MODELE_MVC_PLANTUML.puml`** - Version PlantUML (alternative)

## 🎯 Comment exporter en image

Voir le guide : **`GUIDE_EXPORT_FIGURE_2.md`** (même méthode)

**Méthode rapide** :
1. Ouvrir https://mermaid.live/
2. Copier le contenu de `FIGURE_6_MODELE_MVC.mmd`
3. Coller dans Mermaid Live Editor
4. Exporter en PNG ou SVG
5. Insérer dans Word au Chapitre 3, section 3.1.3

