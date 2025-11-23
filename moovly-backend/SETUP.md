# Guide d'installation et de configuration - Moovly Backend

## Étape 1 : Configuration de WAMP et MySQL

1. **Démarrer WAMP**
   - Lancez WAMP Server
   - Vérifiez que l'icône est verte (tous les services sont démarrés)

2. **Créer la base de données**
   - Ouvrez phpMyAdmin : `http://localhost/phpmyadmin`
   - Cliquez sur "Nouvelle base de données"
   - Nom : `moovly_db`
   - Interclassement : `utf8mb4_unicode_ci`
   - Cliquez sur "Créer"

## Étape 2 : Configuration du fichier .env

1. **Copier le fichier .env.example**
   ```bash
   cd moovly-backend
   copy .env.example .env
   ```
   (Ou créez un fichier `.env` manuellement)

2. **Modifier le fichier .env**
   Ouvrez le fichier `.env` et modifiez les paramètres suivants :

   ```env
   APP_NAME=Moovly
   APP_ENV=local
   APP_KEY=
   APP_DEBUG=true
   APP_URL=http://localhost:8000

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=moovly_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   **Note :** Si vous avez un mot de passe pour MySQL, ajoutez-le dans `DB_PASSWORD`

3. **Générer la clé d'application**
   ```bash
   php artisan key:generate
   ```

## Étape 3 : Installation et migration

1. **Installer les dépendances** (si pas déjà fait)
   ```bash
   composer install
   ```

2. **Exécuter les migrations**
   ```bash
   php artisan migrate
   ```
   Cela créera toutes les tables dans votre base de données.

3. **Remplir la base de données avec les données initiales**
   ```bash
   php artisan db:seed
   ```
   Cela ajoutera :
   - Les plans d'abonnement (Basic et Premium)
   - Des exercices d'exemple
   - Des vidéos d'exemple

## Étape 4 : Démarrer le serveur

```bash
php artisan serve
```

Le serveur sera accessible sur : `http://localhost:8000`

L'API sera accessible sur : `http://localhost:8000/api`

## Étape 5 : Tester l'API

Vous pouvez tester l'API avec Postman ou directement depuis le navigateur :

1. **Test d'inscription** (POST)
   ```
   URL: http://localhost:8000/api/register
   Method: POST
   Headers: Content-Type: application/json
   Body (JSON):
   {
     "firstName": "John",
     "lastName": "Doe",
     "username": "johndoe",
     "email": "john@example.com",
     "password": "password123",
     "password_confirmation": "password123"
   }
   ```

2. **Test de connexion** (POST)
   ```
   URL: http://localhost:8000/api/login
   Method: POST
   Headers: Content-Type: application/json
   Body (JSON):
   {
     "username": "johndoe",
     "password": "password123"
   }
   ```

## Étape 6 : Configuration du Frontend React

1. **Créer un fichier .env dans moovly-form**
   Créez un fichier `.env` dans le dossier `moovly-form` avec :
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   ```

2. **Mettre à jour les composants React**
   Utilisez le fichier `src/config/api.js` créé pour faire les appels API.

   Exemple dans `LoginForm.js` :
   ```javascript
   import api from '../config/api';
   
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

## Résolution des problèmes

### Erreur : "SQLSTATE[HY000] [2002] No connection could be made"
- Vérifiez que WAMP est démarré
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les paramètres DB_HOST et DB_PORT dans .env

### Erreur : "Access denied for user"
- Vérifiez DB_USERNAME et DB_PASSWORD dans .env
- Par défaut, WAMP utilise `root` sans mot de passe

### Erreur CORS
- Le backend est déjà configuré pour accepter les requêtes depuis `localhost:3000`
- Si vous utilisez un autre port, modifiez `bootstrap/app.php`

### Port 8000 déjà utilisé
- Utilisez un autre port : `php artisan serve --port=8001`
- Mettez à jour `REACT_APP_API_URL` dans le frontend

## Structure des URLs API

Toutes les routes API commencent par `/api` :

- Authentification : `/api/register`, `/api/login`, `/api/logout`
- Dashboard : `/api/dashboard/*`
- Utilisateurs : `/api/users/*`
- Vidéos : `/api/videos/*`
- Exercices : `/api/exercises/*`
- Abonnements : `/api/subscriptions/*`
- Notifications : `/api/notifications/*`

## Prochaines étapes

1. Connecter le frontend React au backend
2. Tester toutes les fonctionnalités
3. Ajouter plus de données de test si nécessaire
4. Configurer la production (si nécessaire)

