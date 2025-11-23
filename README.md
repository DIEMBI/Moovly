# Moovly - Application de Fitness

Application complète de fitness avec gestion des utilisateurs, abonnements, exercices, vidéos et nutrition.

## 🚀 Structure du Projet

```
moovly/
├── moovly-backend/     # Backend Laravel
├── moovly-form/        # Frontend React
└── README.md
```

## 📋 Fonctionnalités

### Utilisateurs
- Inscription avec vérification email
- Connexion/Déconnexion
- Gestion des profils
- Système de niveaux (Débutant, Intermédiaire, Avancé, Élite, Légende)

### Abonnements
- Plan Gratuit (3 vidéos/jour)
- Plan Basic
- Plan Premium
- Gestion des abonnements

### Exercices
- Exercices par niveau
- Suivi de progression
- Points et statistiques

### Vidéos
- Vidéos d'entraînement
- Favoris
- Limites selon l'abonnement

### Nutrition
- Nutrition avancée (Premium)
- Analyse de repas
- Plans nutritionnels

### Notifications
- Notifications en temps réel
- Préférences utilisateur
- Badge de notifications non lues

## 🛠️ Installation

### Backend (Laravel)

```bash
cd moovly-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

### Frontend (React)

```bash
cd moovly-form
npm install
npm start
```

## 📝 Configuration

### Email (Gmail)

Configurer dans `.env` du backend :

```
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=votre_email@gmail.com
MAIL_PASSWORD=votre_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=votre_email@gmail.com
MAIL_FROM_NAME="Moovly Fitness"
```

### CORS

Le backend est configuré pour accepter les requêtes depuis `localhost:3000` et les adresses IP locales.

## 👤 Admin

L'email admin est automatiquement vérifié lors de l'inscription :
- `diembidaniel@gmail.com`

## 📄 Licence

Propriétaire

