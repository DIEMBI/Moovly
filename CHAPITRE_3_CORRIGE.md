# CHAPITRE 3 : ARCHITECTURE ET TECHNOLOGIES

## 3.1 Architecture technique

### 3.1.1 Architecture globale

L'application Moovly suit une architecture client-serveur moderne basée sur le principe de séparation des responsabilités. L'architecture globale se compose de trois couches principales :

**1. Couche Présentation (Frontend)**
- Application web React configurée en Progressive Web App (PWA)
- Interface utilisateur développée avec Ant Design
- Gestion d'état via React Context API
- Routage avec React Router DOM
- Service Worker pour le fonctionnement hors ligne

**2. Couche Métier (Backend)**
- API REST développée avec Laravel 12
- Architecture MVC (Model-View-Controller)
- Authentification via Laravel Sanctum
- Services métier pour la logique applicative (ex: EdamamService pour la nutrition)

**3. Couche Données**
- Base de données MySQL
- ORM Eloquent pour l'abstraction des données
- Migrations pour la gestion du schéma de base de données

**Communication entre les couches :**
- Le frontend communique avec le backend via des requêtes HTTP (GET, POST, PUT, DELETE)
- Format d'échange : JSON (JavaScript Object Notation)
- Authentification via tokens générés par Laravel Sanctum
- Configuration CORS pour autoriser les requêtes cross-origin

**Schéma de l'architecture :**
```
┌─────────────────────────────────────────────────┐
│         FRONTEND (React 19 - PWA)                │
│  ┌──────────────┐  ┌──────────────┐           │
│  │  Composants   │  │  Context API  │           │
│  │   React +     │  │  (État global)│           │
│  │  Ant Design   │  └──────────────┘           │
│  └──────────────┘                              │
│         │                                       │
│         │ HTTP/JSON                            │
│         │ (Laravel Sanctum Token)               │
└─────────┼───────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────┐
│      BACKEND (Laravel 12 - API REST)            │
│  ┌──────────────┐  ┌──────────────┐           │
│  │ Controllers  │  │   Services   │           │
│  │   (API)      │  │  (Métier)    │           │
│  └──────────────┘  └──────────────┘           │
│         │                                       │
│         │ Eloquent ORM                          │
│         ▼                                       │
│  ┌──────────────┐                              │
│  │    Models     │                              │
│  └──────────────┘                              │
└─────────┼───────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────┐
│         BASE DE DONNÉES (MySQL)                 │
│  - Users, Subscriptions, Exercises, Videos       │
│  - Notifications, Nutrition, Coaching            │
└─────────────────────────────────────────────────┘
```

---

### 3.1.2 Architecture Frontend – Pattern Composants avec Context API

L'application frontend utilise React avec une architecture basée sur les composants et la gestion d'état via Context API. Contrairement à une application mobile native avec React Native, Moovly est une Progressive Web App (PWA) développée avec React, permettant une installation sur mobile tout en restant une application web.

**Structure des composants :**
- **Composants fonctionnels** : Utilisation de React Hooks (useState, useEffect, useContext)
- **Composants de présentation** : Interface utilisateur avec Ant Design
- **Composants conteneurs** : Gestion de la logique métier et communication avec l'API

**Gestion d'état :**
- **Context API** : Pour l'état global (notifications, vidéos)
  - `NotificationContext` : Gestion des notifications et du compteur de notifications non lues
  - `VideoContext` : Gestion de l'état des vidéos
- **LocalStorage** : Pour la persistance des données (token d'authentification, informations utilisateur)
- **État local** : useState pour l'état spécifique à chaque composant

**Routage :**
- React Router DOM pour la navigation entre les pages
- Routes protégées pour les pages nécessitant une authentification
- Redirection automatique en cas de non-authentification

**Service Worker (PWA) :**
- Mise en cache des ressources statiques
- Fonctionnement hors ligne
- Installation sur mobile via le navigateur

**Exemple de structure :**
```
moovly-form/
├── src/
│   ├── components/        # Composants React
│   │   ├── Dashboard.js
│   │   ├── LoginForm.js
│   │   ├── Nutrition.js
│   │   └── ...
│   ├── context/          # Context API pour l'état global
│   │   ├── NotificationContext.js
│   │   └── VideoContext.js
│   ├── config/           # Configuration
│   │   ├── api.js        # Configuration API et requêtes HTTP
│   │   └── detectIP.js    # Détection IP pour accès mobile
│   ├── utils/            # Utilitaires
│   │   ├── auth.js       # Fonctions d'authentification
│   │   ├── notifications.js
│   │   └── subscription.js
│   └── App.js            # Composant racine avec routage
└── public/
    └── service-worker.js # Service Worker pour PWA
```

---

### 3.1.3 Architecture Backend – Pattern MVC (Model-View-Controller)

L'application backend suit l'architecture MVC (Model-View-Controller) de Laravel, adaptée pour une API REST. Contrairement à Django qui utilise le pattern MVT (Model-View-Template), Laravel utilise MVC où les "Views" sont remplacées par des réponses JSON pour une API.

**Structure MVC de Laravel :**

**1. Models (Modèles)**
- Représentent les entités métier (User, Exercise, Video, Subscription, etc.)
- Utilisent Eloquent ORM pour l'interaction avec la base de données
- Contiennent la logique métier liée aux données
- Exemple : `User.php`, `Exercise.php`, `Video.php`

**2. Controllers (Contrôleurs)**
- Gèrent les requêtes HTTP entrantes
- Appellent les services métier si nécessaire
- Retournent des réponses JSON
- Organisés dans `app/Http/Controllers/Api/`
- Exemple : `AuthController.php`, `VideoController.php`, `NutritionController.php`

**3. Routes**
- Définissent les endpoints de l'API
- Associent les URLs aux méthodes des contrôleurs
- Gèrent les middlewares (authentification, autorisation)
- Fichier : `routes/api.php`

**4. Middleware**
- Traitent les requêtes avant qu'elles n'atteignent les contrôleurs
- Gèrent l'authentification, CORS, validation
- Exemple : `HandleCors.php`, `EnsureUserIsAdmin.php`, `EnsureUserHasSubscription.php`

**5. Services**
- Contiennent la logique métier complexe
- Peuvent interagir avec des APIs externes
- Exemple : `EdamamService.php` pour l'intégration de l'API Edamam

**Structure du backend :**
```
moovly-backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/          # Contrôleurs API
│   │   └── Middleware/       # Middlewares
│   ├── Models/               # Modèles Eloquent
│   ├── Services/             # Services métier
│   └── Notifications/        # Notifications Laravel
├── routes/
│   └── api.php               # Routes API
├── database/
│   ├── migrations/          # Migrations
│   └── seeders/              # Seeders
└── config/                   # Configuration
```

---

## 3.2 Choix technologiques

### 3.2.1 Technologies Frontend

**React 19.1.1**
- **Justification** : Bibliothèque JavaScript moderne et performante pour construire des interfaces utilisateur
- **Avantages** : Composants réutilisables, Virtual DOM pour de meilleures performances, écosystème riche
- **Utilisation** : Développement de tous les composants de l'interface utilisateur

**React Router DOM 7.8.0**
- **Justification** : Bibliothèque de routage pour applications React single-page
- **Avantages** : Navigation fluide sans rechargement de page, routes protégées, gestion de l'historique
- **Utilisation** : Navigation entre les différentes pages de l'application

**Ant Design (antd) 5.26.7**
- **Justification** : Bibliothèque de composants UI complète et professionnelle
- **Avantages** : Composants prêts à l'emploi, design moderne et cohérent, documentation complète, responsive
- **Utilisation** : Tous les composants d'interface (formulaires, tableaux, modales, notifications, etc.)

**React Context API**
- **Justification** : Gestion de l'état global sans bibliothèque externe (Redux)
- **Avantages** : Simple à utiliser, intégré à React, adapté pour des états globaux modérés
- **Utilisation** : Gestion des notifications et des vidéos en temps réel

**Recharts 3.1.2**
- **Justification** : Bibliothèque de graphiques pour React
- **Avantages** : Composants de graphiques réactifs, personnalisables
- **Utilisation** : Affichage des statistiques, diagrammes nutritionnels (protéines, glucides, lipides)

**Day.js 1.11.19**
- **Justification** : Bibliothèque légère pour la manipulation des dates
- **Avantages** : Alternative légère à Moment.js, API similaire
- **Utilisation** : Formatage des dates dans l'application

**Service Worker (PWA)**
- **Justification** : Permet le fonctionnement hors ligne et l'installation sur mobile
- **Avantages** : Expérience utilisateur améliorée, fonctionnement sans connexion, installation native
- **Utilisation** : Mise en cache des ressources, fonctionnement hors ligne

**React Scripts 5.0.1**
- **Justification** : Configuration et scripts de build pour React
- **Avantages** : Configuration prête à l'emploi, support de Babel, Webpack, etc.
- **Utilisation** : Compilation, build et déploiement de l'application

---

### 3.2.2 Technologies Backend

**Laravel 12.0**
- **Justification** : Framework PHP moderne, robuste et bien documenté
- **Avantages** : 
  - Architecture MVC claire et organisée
  - ORM Eloquent puissant pour l'interaction avec la base de données
  - Système de migrations pour la gestion du schéma
  - Middleware pour l'authentification et la sécurité
  - Écosystème riche (packages, outils)
- **Utilisation** : Développement de toute l'API REST backend

**Laravel Sanctum 4.0**
- **Justification** : Solution d'authentification légère pour applications SPA et mobiles
- **Avantages** : 
  - Génération de tokens d'API sécurisés
  - Gestion simple des sessions et tokens
  - Intégration native avec Laravel
  - Plus léger que Passport pour les besoins de l'application
- **Utilisation** : Authentification des utilisateurs, protection des routes API

**PHP 8.2+**
- **Justification** : Version moderne de PHP avec de meilleures performances
- **Avantages** : Performance améliorée, nouvelles fonctionnalités, meilleure sécurité
- **Utilisation** : Langage de programmation du backend

**MySQL**
- **Justification** : Base de données relationnelle robuste et largement utilisée
- **Avantages** : 
  - Performances élevées
  - Fiabilité et stabilité
  - Support des transactions
  - Compatibilité avec Laravel/Eloquent
- **Utilisation** : Stockage de toutes les données de l'application (utilisateurs, exercices, vidéos, abonnements, etc.)

**Eloquent ORM**
- **Justification** : ORM intégré à Laravel pour l'interaction avec la base de données
- **Avantages** : 
  - Syntaxe expressive et intuitive
  - Relations entre modèles simplifiées
  - Protection contre les injections SQL
  - Migrations et seeders intégrés
- **Utilisation** : Toutes les opérations sur la base de données

**Composer**
- **Justification** : Gestionnaire de dépendances pour PHP
- **Avantages** : Gestion automatique des packages, résolution des dépendances
- **Utilisation** : Installation et gestion des packages Laravel et PHP

**Guzzle HTTP (via Laravel)**
- **Justification** : Client HTTP pour les requêtes vers des APIs externes
- **Avantages** : Simple à utiliser, intégré à Laravel
- **Utilisation** : Communication avec l'API Edamam pour la nutrition

---

## 3.3 Sécurité et performance

### 3.3.1 Sécurité

**Authentification et autorisation :**
- **Laravel Sanctum** : Génération de tokens d'API sécurisés pour l'authentification
- **Hash des mots de passe** : Utilisation de bcrypt pour le hachage des mots de passe
- **Vérification email** : Système de vérification par code à 6 chiffres pour sécuriser les comptes
- **Protection CSRF** : Désactivée pour les routes API (gérée par Sanctum)
- **Middleware d'authentification** : Protection des routes nécessitant une authentification
- **Middleware d'autorisation** : Vérification des rôles (admin) et des abonnements (Premium, Basic)

**Protection des données :**
- **Validation des entrées** : Validation stricte de toutes les données entrantes via les règles Laravel
- **Protection SQL Injection** : Utilisation d'Eloquent ORM qui échappe automatiquement les requêtes
- **CORS configuré** : Configuration CORS pour autoriser uniquement les requêtes depuis le frontend autorisé
- **Tokens sécurisés** : Tokens d'authentification stockés dans le localStorage côté client, expiration gérée

**Conformité RGPD :**
- Gestion des données personnelles conforme aux réglementations
- Possibilité de suppression des comptes utilisateurs
- Protection des informations sensibles (mots de passe, tokens)

**Sécurité des APIs externes :**
- Clés API stockées dans les variables d'environnement (fichier `.env`)
- Communication HTTPS avec les APIs externes (Edamam)

---

### 3.3.2 Optimisation des performances

**Frontend :**
- **Code splitting** : React Scripts gère automatiquement le code splitting
- **Lazy loading** : Chargement différé des composants si nécessaire
- **Mise en cache** : Service Worker pour la mise en cache des ressources statiques
- **Optimisation des images** : Compression et formats optimisés
- **Polling optimisé** : Polling des notifications toutes les 30 secondes (configurable)

**Backend :**
- **Eloquent ORM optimisé** : Utilisation de `eager loading` pour éviter le problème N+1
- **Cache Laravel** : Mise en cache des requêtes fréquentes (ex: cache des données Edamam)
- **Indexation base de données** : Index sur les colonnes fréquemment interrogées
- **Requêtes optimisées** : Utilisation de `select()` pour limiter les colonnes récupérées
- **Pagination** : Pagination des résultats pour limiter la charge

**Base de données :**
- **Index MySQL** : Index sur les clés primaires et étrangères
- **Optimisation des requêtes** : Analyse et optimisation des requêtes lentes
- **Connexions poolées** : Gestion efficace des connexions à la base de données

**Réseau :**
- **Compression** : Compression des réponses JSON
- **Requêtes HTTP optimisées** : Utilisation de méthodes HTTP appropriées (GET, POST, PUT, DELETE)
- **Réduction de la taille des réponses** : Retour uniquement des données nécessaires

---

## 3.4 Pipeline DevOps et déploiement

**Environnement de développement :**
- **WAMP** : Serveur local pour le développement (Windows, Apache, MySQL, PHP)
- **Node.js** : Environnement d'exécution pour React
- **npm** : Gestionnaire de packages pour les dépendances frontend
- **Composer** : Gestionnaire de packages pour les dépendances backend

**Scripts de démarrage :**
- Scripts batch (`.bat`) pour démarrer rapidement le backend et le frontend
- Détection automatique de l'IP locale pour l'accès mobile
- Configuration automatique de l'environnement

**Build et déploiement :**
- **Frontend** : `npm run build` pour générer la version de production
- **Backend** : Configuration via `.env` pour différents environnements
- **Migrations** : `php artisan migrate` pour appliquer les changements de base de données
- **Seeders** : `php artisan db:seed` pour initialiser les données

**Déploiement en production (perspectives) :**
- **Frontend** : Déploiement sur un serveur web statique (Nginx, Apache) ou CDN
- **Backend** : Déploiement sur un serveur PHP (Apache/Nginx avec PHP-FPM)
- **Base de données** : MySQL sur serveur dédié ou service cloud
- **HTTPS** : Certificat SSL pour sécuriser les communications
- **Variables d'environnement** : Configuration sécurisée des clés API et credentials

---

## 3.5 Avantages de Laravel pour Moovly

**1. Architecture MVC claire :**
- Séparation des responsabilités facilitant la maintenance
- Code organisé et structuré
- Facilité d'ajout de nouvelles fonctionnalités

**2. ORM Eloquent puissant :**
- Interactions avec la base de données simplifiées
- Relations entre modèles intuitives
- Protection automatique contre les injections SQL

**3. Écosystème riche :**
- Packages disponibles via Composer
- Laravel Sanctum pour l'authentification
- Outils de développement intégrés (Artisan CLI)

**4. Sécurité intégrée :**
- Protection CSRF
- Hachage des mots de passe
- Validation des données
- Middleware pour l'authentification et l'autorisation

**5. Performance :**
- Cache intégré
- Optimisation des requêtes
- Support des queues pour les tâches asynchrones

**6. Documentation complète :**
- Documentation officielle exhaustive
- Communauté active et support
- Tutoriels et ressources nombreuses

**7. Compatibilité :**
- Compatible avec PHP 8.2+
- Support de MySQL, PostgreSQL, SQLite
- Intégration facile avec des services externes

**8. Évolutivité :**
- Architecture modulaire permettant l'ajout de nouvelles fonctionnalités
- Support des microservices si nécessaire
- Scalabilité horizontale possible

Ces avantages font de Laravel un choix optimal pour le développement de l'API REST de Moovly, offrant une base solide, sécurisée et maintenable pour l'application.

