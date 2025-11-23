# Moovly Backend API

Backend Laravel pour l'application Moovly - Application de fitness et sport.

## Prérequis

- PHP >= 8.2
- Composer
- MySQL (via WAMP)
- Laravel 12

## Installation

1. **Installer les dépendances**
```bash
composer install
```

2. **Configurer la base de données**

Créez une base de données MySQL nommée `moovly_db` via phpMyAdmin (WAMP).

Modifiez le fichier `.env` avec vos paramètres :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly_db
DB_USERNAME=root
DB_PASSWORD=
```

3. **Générer la clé d'application**
```bash
php artisan key:generate
```

4. **Exécuter les migrations**
```bash
php artisan migrate
```

5. **Remplir la base de données avec les données initiales**
```bash
php artisan db:seed
```

6. **Démarrer le serveur**
```bash
php artisan serve
```

Le serveur sera accessible sur `http://localhost:8000`

## Configuration CORS

Le backend est configuré pour accepter les requêtes depuis le frontend React. Assurez-vous que votre frontend pointe vers `http://localhost:8000/api`.

## Endpoints API

### Authentification
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion
- `POST /api/logout` - Déconnexion (protégé)
- `GET /api/user` - Informations utilisateur (protégé)

### Dashboard
- `GET /api/dashboard/statistics` - Statistiques générales
- `GET /api/dashboard/weekly-goals` - Objectifs hebdomadaires
- `GET /api/dashboard/community-ranking` - Classement communautaire
- `GET /api/dashboard/recent-activities` - Activités récentes
- `GET /api/dashboard/daily-challenges` - Défis du jour

### Utilisateurs
- `GET /api/users` - Liste des utilisateurs
- `GET /api/users/popular` - Utilisateurs populaires
- `GET /api/users/{id}` - Détails d'un utilisateur
- `PUT /api/users/{id}` - Modifier un utilisateur
- `DELETE /api/users/{id}` - Supprimer un utilisateur
- `PUT /api/profile` - Modifier son profil

### Vidéos
- `GET /api/videos` - Liste des vidéos
- `GET /api/videos/popular` - Vidéos populaires
- `GET /api/videos/{id}` - Détails d'une vidéo
- `POST /api/videos` - Créer une vidéo
- `PUT /api/videos/{id}` - Modifier une vidéo
- `DELETE /api/videos/{id}` - Supprimer une vidéo
- `POST /api/videos/{id}/like` - Aimer une vidéo

### Exercices
- `GET /api/exercises` - Liste des exercices
- `GET /api/exercises/{id}` - Détails d'un exercice
- `POST /api/exercises` - Créer un exercice
- `PUT /api/exercises/{id}` - Modifier un exercice
- `DELETE /api/exercises/{id}` - Supprimer un exercice
- `POST /api/exercises/{id}/complete` - Compléter un exercice

### Abonnements
- `GET /api/subscriptions` - Liste des abonnements disponibles
- `GET /api/subscriptions/{id}` - Détails d'un abonnement
- `GET /api/user-subscriptions` - Abonnements de l'utilisateur
- `GET /api/current-subscription` - Abonnement actuel
- `POST /api/subscribe` - S'abonner
- `POST /api/subscriptions/{id}/cancel` - Annuler un abonnement
- `POST /api/subscriptions/{id}/renew` - Renouveler un abonnement
- `GET /api/subscriptions/statistics` - Statistiques des abonnements

### Notifications
- `GET /api/notifications` - Liste des notifications
- `GET /api/notifications/unread` - Notifications non lues
- `GET /api/notifications/count` - Nombre de notifications non lues
- `POST /api/notifications/{id}/read` - Marquer comme lue
- `POST /api/notifications/read-all` - Marquer toutes comme lues

## Authentification

L'API utilise Laravel Sanctum pour l'authentification. Après la connexion, vous recevrez un token qu'il faut inclure dans les en-têtes des requêtes :

```
Authorization: Bearer {token}
```

## Structure de la base de données

- **users** - Utilisateurs
- **videos** - Vidéos d'entraînement
- **exercises** - Exercices
- **subscriptions** - Plans d'abonnement
- **user_subscriptions** - Abonnements des utilisateurs
- **notifications** - Notifications
- **user_exercises** - Exercices complétés par les utilisateurs

## Notes

- Assurez-vous que WAMP est démarré et que MySQL est en cours d'exécution
- Le port par défaut de MySQL est 3306
- L'utilisateur par défaut est `root` avec un mot de passe vide (modifiez selon votre configuration)
