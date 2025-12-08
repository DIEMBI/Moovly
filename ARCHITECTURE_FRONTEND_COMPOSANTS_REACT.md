# Architecture Frontend – Composants React

## 📋 Vue d'ensemble

L'application frontend Moovly utilise **React 19** avec une architecture basée sur les **composants fonctionnels** et la gestion d'état via **Context API**. L'application est une **Progressive Web App (PWA)** développée avec React, permettant une installation sur mobile tout en restant une application web.

---

## 🏗️ Structure de l'architecture

### 1. **Composants fonctionnels**
- Utilisation de **React Hooks** (useState, useEffect, useContext)
- Pas de classes, uniquement des fonctions
- Code moderne et maintenable

### 2. **Composants de présentation**
- Interface utilisateur avec **Ant Design**
- Composants UI réutilisables
- Design cohérent et professionnel

### 3. **Composants conteneurs**
- Gestion de la logique métier
- Communication avec l'API backend
- Gestion des états complexes

---

## 📁 Structure des fichiers

```
moovly-form/
├── src/
│   ├── components/              # Composants React (28 fichiers)
│   │   ├── Dashboard.js         # Composant principal avec menu
│   │   ├── LoginForm.js         # Authentification
│   │   ├── RegisterForm.js      # Inscription
│   │   ├── UserProfile.js       # Profil utilisateur
│   │   ├── PopularVideos.js     # Liste des vidéos
│   │   ├── Nutrition.js          # Nutrition avancée
│   │   ├── Coaching.js          # Coaching personnalisé
│   │   ├── Exercise.js          # Exercices
│   │   ├── Levels.js            # Niveaux
│   │   ├── Table.js             # Tableau de bord
│   │   ├── Notification.js      # Notifications
│   │   ├── UserSubscription.js  # Abonnements
│   │   ├── Favorites.js         # Favoris
│   │   ├── UserManagement.js   # Gestion utilisateurs (Admin)
│   │   ├── VideoManagement.js  # Gestion vidéos (Admin)
│   │   ├── ExerciseManagement.js # Gestion exercices (Admin)
│   │   └── ... (autres composants)
│   │
│   ├── context/                 # Context API (État global)
│   │   ├── NotificationContext.js  # État des notifications
│   │   └── VideoContext.js         # État des vidéos
│   │
│   ├── config/                  # Configuration
│   │   ├── api.js               # Configuration API et requêtes HTTP
│   │   └── detectIP.js          # Détection IP pour accès mobile
│   │
│   ├── utils/                   # Utilitaires
│   │   ├── auth.js              # Fonctions d'authentification
│   │   ├── notifications.js     # Fonctions de notifications
│   │   └── subscription.js      # Fonctions d'abonnement
│   │
│   ├── assets/                  # Ressources statiques
│   │   ├── dumbbell.png         # Logo
│   │   └── profil.png           # Avatar par défaut
│   │
│   ├── App.js                   # Composant racine avec routage
│   ├── index.js                 # Point d'entrée de l'application
│   └── index.css                # Styles globaux
│
└── public/
    ├── service-worker.js        # Service Worker pour PWA
    ├── manifest.json            # Manifest PWA
    └── logo192.png              # Logo PWA
```

---

## 🔄 Gestion d'état

### Context API (État global)

#### 1. **NotificationContext**
- **Fichier** : `src/context/NotificationContext.js`
- **Rôle** : Gestion des notifications et du compteur de notifications non lues
- **Fonctionnalités** :
  - Chargement des notifications
  - Mise à jour du compteur
  - Polling automatique (toutes les 30 secondes)

#### 2. **VideoContext**
- **Fichier** : `src/context/VideoContext.js`
- **Rôle** : Gestion de l'état des vidéos et des opérations CRUD
- **Fonctionnalités** :
  - Chargement des vidéos
  - Ajout, modification, suppression de vidéos
  - Synchronisation avec l'API

### LocalStorage (Persistance)

- **Token d'authentification** : Stockage du token Laravel Sanctum
- **Informations utilisateur** : Données de l'utilisateur connecté
- **Préférences** : Paramètres utilisateur

### État local (useState)

- Chaque composant gère son propre état local
- Exemples : formulaires, modales, filtres, recherche

---

## 🧭 Routage

### React Router DOM

**Fichier** : `src/App.js`

**Routes principales** :
- `/` : Page d'accueil (inscription)
- `/login` : Connexion
- `/dashboard` : Tableau de bord (protégée)
- `/videos` : Liste des vidéos
- `/popular-videos` : Vidéos populaires

**Routes protégées** :
- Vérification de l'authentification
- Redirection automatique si non authentifié
- Gestion des rôles (admin, utilisateur)

---

## 📦 Liste complète des composants

### Composants d'authentification
- `LoginForm.js` : Formulaire de connexion
- `RegisterForm.js` : Formulaire d'inscription
- `EmailVerification.js` : Vérification email

### Composants principaux
- `Dashboard.js` : Composant principal avec menu latéral et navigation
- `UserProfile.js` : Gestion du profil utilisateur
- `Table.js` : Tableau de bord avec statistiques

### Composants vidéos
- `PopularVideos.js` : Liste des vidéos populaires
- `Videos.js` : Vidéos d'entraînement
- `Favorites.js` : Vidéos favorites
- `VideoManagement.js` : Gestion des vidéos (Admin)

### Composants exercices et niveaux
- `Exercise.js` : Exercices par niveau
- `Levels.js` : Système de niveaux
- `ExerciseManagement.js` : Gestion des exercices (Admin)

### Composants abonnements
- `UserSubscription.js` : Gestion des abonnements utilisateur
- `AddSubscription.js` : Ajout d'abonnement (Admin)
- `UpgradeBanner.js` : Bannière d'upgrade

### Composants fonctionnalités Premium
- `Nutrition.js` : Nutrition avancée (Premium)
- `Coaching.js` : Coaching personnalisé (Premium)

### Composants notifications
- `Notification.js` : Centre de notifications
- `AdminNotificationManagement.js` : Gestion notifications (Admin)

### Composants communauté
- `PopularUsers.js` : Utilisateurs populaires

### Composants administration
- `UserManagement.js` : Gestion des utilisateurs (Admin)
- `AdminFeedbackManagement.js` : Gestion des avis (Admin)

### Composants aide et support
- `HelpAndSupport.js` : Aide et support
- `Guide.js` : Guide utilisateur
- `Privacy.js` : Politique de confidentialité
- `Terms.js` : Conditions d'utilisation

---

## 🎨 Diagramme de l'architecture

### Diagramme Mermaid (exportable en image)

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#1890ff', 'primaryTextColor':'#fff', 'primaryBorderColor':'#1890ff', 'lineColor':'#1890ff', 'secondaryColor':'#52c41a', 'tertiaryColor':'#faad14'}}}%%

graph TB
    subgraph App["📱 App.js (Composant racine)"]
        Router["🧭 React Router DOM<br/>Routes & Navigation"]
    end
    
    subgraph Context["🔄 Context API (État global)"]
        NotificationContext["📬 NotificationContext<br/>• Notifications<br/>• Compteur non lus"]
        VideoContext["🎥 VideoContext<br/>• Liste vidéos<br/>• CRUD vidéos"]
    end
    
    subgraph Components["📦 Composants React (28 composants)"]
        direction TB
        
        subgraph Auth["🔐 Authentification"]
            LoginForm["LoginForm.js"]
            RegisterForm["RegisterForm.js"]
            EmailVerification["EmailVerification.js"]
        end
        
        subgraph Main["🏠 Composants principaux"]
            Dashboard["Dashboard.js<br/>(Menu + Navigation)"]
            UserProfile["UserProfile.js"]
            Table["Table.js<br/>(Statistiques)"]
        end
        
        subgraph Videos["🎥 Vidéos"]
            PopularVideos["PopularVideos.js"]
            Videos["Videos.js"]
            Favorites["Favorites.js"]
            VideoManagement["VideoManagement.js<br/>(Admin)"]
        end
        
        subgraph Exercises["💪 Exercices & Niveaux"]
            Exercise["Exercise.js"]
            Levels["Levels.js"]
            ExerciseManagement["ExerciseManagement.js<br/>(Admin)"]
        end
        
        subgraph Premium["⭐ Fonctionnalités Premium"]
            Nutrition["Nutrition.js"]
            Coaching["Coaching.js"]
        end
        
        subgraph Subscription["💳 Abonnements"]
            UserSubscription["UserSubscription.js"]
            AddSubscription["AddSubscription.js"]
            UpgradeBanner["UpgradeBanner.js"]
        end
        
        subgraph Admin["⚙️ Administration"]
            UserManagement["UserManagement.js"]
            AdminNotificationManagement["AdminNotificationManagement.js"]
            AdminFeedbackManagement["AdminFeedbackManagement.js"]
        end
    end
    
    subgraph Utils["🛠️ Utilitaires"]
        API["config/api.js<br/>Requêtes HTTP"]
        AuthUtils["utils/auth.js"]
        SubscriptionUtils["utils/subscription.js"]
    end
    
    subgraph Storage["💾 Stockage"]
        LocalStorage["LocalStorage<br/>Token, User data"]
    end
    
    App --> Router
    Router --> Components
    Components --> Context
    Components --> Utils
    Components --> Storage
    Context --> API
    Utils --> API
    API -->|HTTP/JSON| Backend["⚙️ Backend Laravel"]
    
    style App fill:#e6f7ff,stroke:#1890ff,stroke-width:3px
    style Context fill:#fff1b8,stroke:#faad14,stroke-width:3px
    style Components fill:#f6ffed,stroke:#52c41a,stroke-width:3px
    style Utils fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Storage fill:#fffbe6,stroke:#faad14,stroke-width:2px
    style Dashboard fill:#bae7ff,stroke:#1890ff,stroke-width:2px
    style NotificationContext fill:#ffe7ba,stroke:#faad14,stroke-width:2px
    style VideoContext fill:#ffe7ba,stroke:#faad14,stroke-width:2px
```

---

## 🔗 Flux de données

### 1. **Chargement initial**
```
App.js → Router → Dashboard → Context (VideoContext, NotificationContext)
                                              ↓
                                         API Backend
```

### 2. **Action utilisateur**
```
Composant → useState (état local) → API call → Backend
                                              ↓
                                         Context (mise à jour)
                                              ↓
                                         Re-render composants
```

### 3. **Gestion d'état global**
```
Composant → useContext → Context API → API Backend
                                              ↓
                                         Mise à jour état
                                              ↓
                                         Tous les composants abonnés
```

---

## 🎯 Patterns utilisés

### 1. **Composants fonctionnels avec Hooks**
```javascript
const PopularVideos = () => {
  const { videos } = useVideos(); // Context API
  const [searchText, setSearchText] = useState(""); // État local
  const [isModalVisible, setIsModalVisible] = useState(false);
  
  useEffect(() => {
    // Chargement initial
  }, []);
  
  return (
    // JSX
  );
};
```

### 2. **Context API pour l'état global**
```javascript
// VideoContext.js
export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  
  const fetchVideos = async () => {
    const videosData = await api.get("/videos");
    setVideos(videosData);
  };
  
  return (
    <VideoContext.Provider value={{ videos, fetchVideos }}>
      {children}
    </VideoContext.Provider>
  );
};
```

### 3. **Composants Ant Design**
```javascript
import { Card, Button, Modal, Form, Input } from "antd";

<Card title="Titre">
  <Form>
    <Form.Item>
      <Input />
    </Form.Item>
    <Button type="primary">Valider</Button>
  </Form>
</Card>
```

---

## 📊 Statistiques

- **Total composants** : 28 composants React
- **Context API** : 2 contexts (Notification, Video)
- **Routes** : 5+ routes principales
- **Bibliothèques UI** : Ant Design (composants prêts à l'emploi)
- **Gestion d'état** : Context API + LocalStorage + useState

---

## 🚀 Fonctionnalités PWA

### Service Worker
- **Fichier** : `public/service-worker.js`
- **Fonctionnalités** :
  - Mise en cache des ressources statiques
  - Fonctionnement hors ligne
  - Installation sur mobile

### Manifest
- **Fichier** : `public/manifest.json`
- **Fonctionnalités** :
  - Installation sur mobile
  - Icônes et thème
  - Affichage en mode standalone

---

## ✅ Avantages de cette architecture

1. **Modularité** : Composants réutilisables et indépendants
2. **Maintenabilité** : Code organisé et structuré
3. **Performance** : React optimise automatiquement les re-renders
4. **Scalabilité** : Facile d'ajouter de nouveaux composants
5. **Développement** : Hot reload, outils de développement React
6. **PWA** : Installation sur mobile, fonctionnement hors ligne

---

## 📍 Placement dans le mémoire

- **Chapitre** : Chapitre 3 - Architecture et Technologies
- **Section** : 3.1.2 (Architecture frontend – Composants React)
- **Contenu** : Cette documentation complète




• **Base de données :  MySQL (optionnel)**


- **MySQL** : Supporté et configuré pour la production. Bonne intégration avec Laravel via Eloquent ORM. Performances élevées pour les opérations transactionnelles. Stabilité et compatibilité multi-plateformes.

**Exemple de configuration Laravel** :
```php

    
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

