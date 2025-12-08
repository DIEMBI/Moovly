# Localisation du Fichier api.php

## 📍 Emplacement Exact

Le fichier `api.php` se trouve dans le dossier `routes/` du backend Laravel :

**Chemin complet :**
```
revision-ant-design/moovly-backend/routes/api.php
```

---

## 📂 Structure du Projet

```
revision-ant-design/
└── moovly-backend/
    ├── app/
    │   ├── Http/
    │   │   └── Controllers/
    │   │       └── Api/          ← Contrôleurs API
    │   └── Models/               ← Modèles
    ├── routes/
    │   ├── api.php               ← ⭐ FICHIER ICI
    │   ├── web.php               ← Routes web (si nécessaire)
    │   └── console.php           ← Routes console
    ├── database/
    ├── config/
    └── ...
```

---

## 📄 Contenu du Fichier

Le fichier `api.php` contient :
- **~200 lignes** de code
- **14 contrôleurs** différents
- **Routes publiques** (inscription, connexion, consultation)
- **Routes protégées** (authentification requise)
- **Middleware admin** pour les opérations sensibles

---

## 🔍 Comment Accéder au Fichier

### Option 1 : Via l'Explorateur de Fichiers
1. Ouvrez le dossier : `revision-ant-design/moovly-backend/`
2. Ouvrez le dossier : `routes/`
3. Le fichier `api.php` se trouve ici

### Option 2 : Via Visual Studio Code
1. Dans VS Code, ouvrez le dossier `moovly-backend`
2. Naviguez vers : `routes/api.php`
3. Ou utilisez la recherche : `Ctrl+P` puis tapez `api.php`

### Option 3 : Chemin Absolu
```
C:\Users\User\Desktop\revision-ant-design (2)\revision-ant-design\moovly-backend\routes\api.php
```

---

## 📋 Structure du Fichier

Le fichier est organisé ainsi :

```php
<?php

// 1. Imports des contrôleurs
use App\Http\Controllers\Api\...;

// 2. Route d'information sur l'API
Route::get('/', function () { ... });

// 3. Routes publiques
Route::post('/register', ...);
Route::post('/login', ...);
Route::get('/exercises', ...);
// etc.

// 4. Routes protégées (middleware auth:sanctum)
Route::middleware('auth:sanctum')->group(function () {
    // Routes authentifiées
    Route::post('/logout', ...);
    Route::get('/user', ...);
    // etc.
});
```

---

## ✅ Vérification

Pour vérifier que vous avez le bon fichier, il doit contenir :
- ✅ Les imports des contrôleurs (AuthController, ExerciseController, etc.)
- ✅ La route d'information sur l'API (`Route::get('/', ...)`)
- ✅ Les routes publiques (register, login, etc.)
- ✅ Le groupe de routes protégées avec `middleware('auth:sanctum')`

---

## 📝 Note

Ce fichier est **essentiel** pour l'API Laravel. Il définit toutes les routes accessibles via l'API REST.

**Date :** 2025-01-XX  
**Version :** 1.0  
**Statut :** ✅ Localisation confirmée

