# 🏋️ Moovly - Application de Fitness

Application complète de fitness avec gestion des utilisateurs, abonnements, exercices, vidéos et nutrition avancée.

## 📁 Structure du Projet

```
moovly/
├── moovly-backend/     # Backend Laravel (API REST)
├── moovly-form/        # Frontend React (PWA)
└── README.md
```

## ✨ Fonctionnalités Principales

### 👥 Gestion des Utilisateurs
- ✅ Inscription avec vérification email (code à 6 chiffres)
- ✅ Connexion/Déconnexion sécurisée
- ✅ Gestion des profils utilisateur
- ✅ Système de niveaux (Débutant → Intermédiaire → Avancé → Élite → Légende)
- ✅ Points et progression automatique
- ✅ Vérification automatique de l'email admin

### 💳 Abonnements
- 🆓 **Plan Gratuit** : 3 vidéos/jour, exercices débutant
- 🔵 **Plan Basic** : Accès étendu aux vidéos et exercices
- ⭐ **Plan Premium** : Accès complet + Nutrition avancée + Coaching personnalisé
- ✅ Gestion des abonnements (souscription, renouvellement, changement de plan)
- ✅ Notifications automatiques lors de l'abonnement

### 🏃 Exercices
- ✅ Exercices par niveau de difficulté
- ✅ Suivi de progression détaillé
- ✅ Système de points et statistiques
- ✅ Gestion des exercices (admin)

### 🎥 Vidéos
- ✅ Vidéos d'entraînement
- ✅ Système de favoris
- ✅ Limites selon l'abonnement
- ✅ Vidéos exclusives Premium
- ✅ Avis et notations

### 🥗 Nutrition Avancée (Premium)
- ✅ Analyse de repas avec Edamam API
- ✅ Calcul automatique des macros
- ✅ Diagrammes visuels (protéines, glucides, lipides)
- ✅ Avantages et inconvénients des repas
- ✅ Historique des analyses
- ✅ Plans nutritionnels personnalisés

### 🔔 Notifications
- ✅ Notifications en temps réel (polling automatique)
- ✅ Badge de notifications non lues dans le menu
- ✅ Préférences utilisateur configurables
- ✅ Notifications par type d'abonnement
- ✅ Notifications globales (admin)

### 📱 PWA (Progressive Web App)
- ✅ Installation sur mobile
- ✅ Fonctionnement hors ligne
- ✅ Service Worker
- ✅ Détection automatique de l'IP locale

## 🛠️ Installation

### Prérequis
- PHP 8.1+
- Composer
- Node.js 16+
- npm ou yarn
- MySQL ou SQLite

### Backend (Laravel)

```bash
cd moovly-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```

Le serveur sera accessible sur `http://localhost:8000`

### Frontend (React)

```bash
cd moovly-form
npm install
npm start
```

L'application sera accessible sur `http://localhost:3000`

## 📝 Configuration

### Email (Gmail)

Configurer dans `moovly-backend/.env` :

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=votre_email@gmail.com
MAIL_PASSWORD=votre_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=votre_email@gmail.com
MAIL_FROM_NAME="Moovly Fitness"
```

**Note :** Utilisez un [App Password](https://support.google.com/accounts/answer/185833) de Google pour `MAIL_PASSWORD`.

### CORS

Le backend est configuré pour accepter les requêtes depuis :
- `localhost:3000`
- Adresses IP locales (pour accès mobile)

### Base de Données

Par défaut, SQLite est utilisé (`database/database.sqlite`).

Pour utiliser MySQL, modifiez `moovly-backend/.env` :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly
DB_USERNAME=root
DB_PASSWORD=
```

## 👤 Compte Admin

L'email admin est automatiquement vérifié lors de l'inscription :
- **Email :** `diembidaniel@gmail.com`
- **Rôle :** `admin`
- **Vérification :** Automatique (pas de code requis)

Pour ajouter d'autres admins, modifiez `moovly-backend/app/Http/Controllers/Api/AuthController.php` :

```php
$adminEmails = ['diembidaniel@gmail.com', 'autre_admin@example.com'];
```

## 🧪 Tests

### Backend

```bash
cd moovly-backend
php artisan test
```

### Frontend

```bash
cd moovly-form
npm test
```

## 📦 Technologies Utilisées

### Backend
- Laravel 11
- Laravel Sanctum (Authentification)
- MySQL/SQLite
- Edamam API (Nutrition)

### Frontend
- React 18
- Ant Design 5
- React Router
- Recharts (Graphiques)
- PWA

## 🔐 Sécurité

- ✅ Authentification par token (Sanctum)
- ✅ Vérification email obligatoire
- ✅ Protection CORS
- ✅ Validation des données
- ✅ Hash des mots de passe (bcrypt)

## 📄 Licence

Propriétaire - Tous droits réservés

## 👨‍💻 Développeur

Daniel Diembi - diembidaniel@gmail.com

---

**Repository :** [https://github.com/DIEMBI/Moovly](https://github.com/DIEMBI/Moovly)

