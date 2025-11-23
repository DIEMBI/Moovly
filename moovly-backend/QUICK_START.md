# Guide de démarrage rapide - Moovly Backend

## ✅ Installation terminée !

Votre backend Laravel est maintenant configuré et prêt à être utilisé.

## 🚀 Démarrer le serveur

**Important :** Assurez-vous d'être dans le dossier `moovly-backend` avant de lancer les commandes.

```bash
cd moovly-backend
php artisan serve
```

Le serveur sera accessible sur : **http://localhost:8000**

L'API sera accessible sur : **http://localhost:8000/api**

## 🧪 Tester l'API

### 1. Test d'inscription (POST)

**URL:** `http://localhost:8000/api/register`

**Méthode:** POST

**Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Body (JSON):**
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

**Réponse attendue:**
```json
{
  "message": "Inscription réussie",
  "user": { ... },
  "token": "1|..."
}
```

### 2. Test de connexion (POST)

**URL:** `http://localhost:8000/api/login`

**Méthode:** POST

**Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Body (JSON):**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Réponse attendue:**
```json
{
  "message": "Connexion réussie",
  "user": { ... },
  "token": "2|..."
}
```

### 3. Test avec le token (GET)

**URL:** `http://localhost:8000/api/user`

**Méthode:** GET

**Headers:**
```
Authorization: Bearer {votre_token}
Accept: application/json
```

## 📋 Données initiales créées

Après `php artisan db:seed`, vous avez :

- ✅ **2 Plans d'abonnement:**
  - Basic (9 900 FCFA/mois)
  - Premium (25 000 FCFA/mois)

- ✅ **5 Exercices:**
  - Pompes (Débutant)
  - Squats (Intermédiaire)
  - Burpees (Avancé)
  - Tractions (Élite)
  - Planche 5 min (Légende)

- ✅ **3 Vidéos:**
  - Échauffement - 10 minutes
  - Exercices à domicile - 20 minutes
  - Yoga pour débutants

## 🔗 Connecter le Frontend React

1. **Créer un fichier `.env` dans `moovly-form`:**
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   ```

2. **Utiliser l'API dans vos composants:**
   ```javascript
   import api from './config/api';
   
   // Exemple dans LoginForm.js
   const handleLogin = async () => {
     try {
       const response = await api.post('/login', {
         username: formData.username,
         password: formData.password
       });
       
       // Sauvegarder le token
       localStorage.setItem('auth_token', response.token);
       localStorage.setItem('user', JSON.stringify(response.user));
       
       message.success("Connexion réussie !");
       navigate("/dashboard");
     } catch (error) {
       message.error(error.message || "Erreur lors de la connexion");
     }
   };
   ```

## 📚 Endpoints disponibles

### Authentification
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion
- `POST /api/logout` - Déconnexion (protégé)
- `GET /api/user` - Informations utilisateur (protégé)

### Dashboard
- `GET /api/dashboard/statistics` - Statistiques
- `GET /api/dashboard/weekly-goals` - Objectifs hebdomadaires
- `GET /api/dashboard/community-ranking` - Classement
- `GET /api/dashboard/recent-activities` - Activités récentes

### Vidéos
- `GET /api/videos` - Liste des vidéos
- `GET /api/videos/popular` - Vidéos populaires
- `GET /api/videos/{id}` - Détails d'une vidéo
- `POST /api/videos` - Créer une vidéo (protégé)
- `PUT /api/videos/{id}` - Modifier une vidéo (protégé)
- `DELETE /api/videos/{id}` - Supprimer une vidéo (protégé)

### Exercices
- `GET /api/exercises` - Liste des exercices
- `GET /api/exercises/{id}` - Détails d'un exercice
- `POST /api/exercises/{id}/complete` - Compléter un exercice (protégé)

### Abonnements
- `GET /api/subscriptions` - Liste des abonnements
- `GET /api/current-subscription` - Abonnement actuel (protégé)
- `POST /api/subscribe` - S'abonner (protégé)

### Notifications
- `GET /api/notifications` - Liste des notifications (protégé)
- `GET /api/notifications/count` - Nombre de notifications non lues (protégé)

## ⚠️ Résolution de problèmes

### Le serveur ne démarre pas
- Vérifiez que vous êtes dans le dossier `moovly-backend`
- Vérifiez que PHP est installé : `php --version`
- Vérifiez que le port 8000 n'est pas utilisé

### Erreur de connexion à la base de données
- Vérifiez que WAMP est démarré
- Vérifiez les paramètres dans `.env` :
  ```
  DB_HOST=127.0.0.1
  DB_PORT=3306
  DB_DATABASE=moovly_db
  DB_USERNAME=root
  DB_PASSWORD=
  ```

### Erreur CORS
- Le backend est configuré pour accepter les requêtes depuis `localhost:3000`
- Si vous utilisez un autre port, modifiez `bootstrap/app.php`

## 📖 Documentation complète

Consultez `README.md` pour la documentation complète de l'API.

