# 📥 Guide d'Installation - Projet Moovly

Ce guide explique comment cloner et installer le projet Moovly sur une nouvelle machine.

---

## 🔗 URL du Dépôt GitHub

```
https://github.com/DIEMBI/Moovly.git
```

---

## 📋 Prérequis

### **Pour le Backend (Laravel)**
- **PHP** >= 8.2
- **Composer** (gestionnaire de dépendances PHP)
- **MySQL** (ou WAMP/XAMPP avec MySQL)
- **Git** (pour cloner le projet)

### **Pour le Frontend (React)**
- **Node.js** >= 16.x
- **npm** (inclus avec Node.js) ou **yarn**

---

## 🚀 Installation Complète

### **Étape 1 : Cloner le Projet**

Ouvrez un terminal (PowerShell, CMD, ou Git Bash) et exécutez :

```bash
# Cloner le dépôt
git clone https://github.com/DIEMBI/Moovly.git

# Aller dans le dossier du projet
cd Moovly
```

---

### **Étape 2 : Configuration du Backend (Laravel)**

#### **2.1 Aller dans le dossier backend**

```bash
cd moovly-backend
```

#### **2.2 Installer les dépendances PHP**

```bash
composer install
```

#### **2.3 Configurer l'environnement**

Créez un fichier `.env` à partir de `.env.example` :

```bash
# Sur Windows (PowerShell)
Copy-Item .env.example .env

# Sur Linux/Mac
cp .env.example .env
```

#### **2.4 Modifier le fichier `.env`**

Ouvrez le fichier `.env` et configurez :

```env
APP_NAME=Moovly
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

# Base de données MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=moovly_db
DB_USERNAME=root
DB_PASSWORD=

# API Edamam (Nutrition)
EDAMAM_APP_ID=votre_app_id
EDAMAM_APP_KEY=votre_app_key
```

#### **2.5 Générer la clé d'application**

```bash
php artisan key:generate
```

#### **2.6 Créer la base de données**

1. Ouvrez **phpMyAdmin** (via WAMP/XAMPP) ou votre client MySQL
2. Créez une nouvelle base de données nommée `moovly_db`

#### **2.7 Exécuter les migrations**

```bash
php artisan migrate
```

#### **2.8 Remplir la base de données (optionnel)**

```bash
php artisan db:seed
```

#### **2.9 Démarrer le serveur backend**

```bash
php artisan serve
```

Le backend sera accessible sur : **http://localhost:8000**

---

### **Étape 3 : Configuration du Frontend (React)**

#### **3.1 Ouvrir un nouveau terminal**

Laissez le backend tourner et ouvrez un **nouveau terminal**.

#### **3.2 Aller dans le dossier frontend**

```bash
cd moovly-form
```

#### **3.3 Installer les dépendances Node.js**

```bash
npm install
```

#### **3.4 Configurer l'environnement**

Créez un fichier `.env` dans le dossier `moovly-form` :

```env
REACT_APP_API_URL=http://localhost:8000/api
```

#### **3.5 Démarrer le serveur frontend**

```bash
npm start
```

Le frontend sera accessible sur : **http://localhost:3000**

---

## ✅ Vérification

Une fois les deux serveurs démarrés :

1. **Backend** : http://localhost:8000/api
   - Vous devriez voir un message JSON avec les endpoints disponibles

2. **Frontend** : http://localhost:3000
   - L'application React devrait s'ouvrir dans votre navigateur

---

## 🔧 Résolution de Problèmes

### **Erreur : "SQLSTATE[HY000] [2002] No connection could be made"**

**Solution :**
- Vérifiez que MySQL est démarré (via WAMP/XAMPP)
- Vérifiez les paramètres `DB_HOST` et `DB_PORT` dans `.env`
- Assurez-vous que la base de données `moovly_db` existe

### **Erreur : "Access denied for user"**

**Solution :**
- Vérifiez `DB_USERNAME` et `DB_PASSWORD` dans `.env`
- Par défaut, WAMP utilise `root` avec un mot de passe vide

### **Erreur : "Failed to fetch" dans le frontend**

**Solution :**
- Vérifiez que le backend est démarré sur le port 8000
- Vérifiez que `REACT_APP_API_URL` dans `.env` du frontend pointe vers `http://localhost:8000/api`
- Vérifiez les paramètres CORS dans `moovly-backend/config/cors.php`

### **Erreur : "npm install" échoue**

**Solution :**
- Vérifiez que Node.js est installé : `node --version`
- Essayez de supprimer `node_modules` et `package-lock.json`, puis réinstallez :
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### **Erreur : "composer install" échoue**

**Solution :**
- Vérifiez que Composer est installé : `composer --version`
- Vérifiez que PHP est dans votre PATH
- Essayez de mettre à jour Composer : `composer self-update`

---

## 📁 Structure du Projet

```
Moovly/
├── moovly-backend/          # Backend Laravel
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── .env                 # Configuration (à créer)
│
├── moovly-form/             # Frontend React
│   ├── src/
│   ├── public/
│   └── .env                 # Configuration (à créer)
│
└── README.md
```

---

## 🔄 Mise à Jour du Projet

Pour récupérer les dernières modifications depuis GitHub :

```bash
# Dans le dossier racine du projet
git pull origin main

# Backend : mettre à jour les dépendances
cd moovly-backend
composer install
php artisan migrate

# Frontend : mettre à jour les dépendances
cd ../moovly-form
npm install
```

---

## 🎯 Commandes Utiles

### **Backend**

```bash
# Démarrer le serveur
php artisan serve

# Exécuter les migrations
php artisan migrate

# Remplir la base de données
php artisan db:seed

# Vider le cache
php artisan cache:clear
php artisan config:clear
```

### **Frontend**

```bash
# Démarrer le serveur de développement
npm start

# Créer une version de production
npm run build

# Exécuter les tests
npm test
```

---

## 📝 Notes Importantes

1. **Fichiers `.env`** : Ne sont **PAS** versionnés dans Git (pour la sécurité)
   - Vous devez les créer manuellement sur chaque machine

2. **Base de données** : Vous devez créer la base de données `moovly_db` manuellement

3. **API Edamam** : Pour utiliser la fonctionnalité nutrition, vous devez :
   - Créer un compte sur https://www.edamam.com/
   - Obtenir un `APP_ID` et un `APP_KEY`
   - Les ajouter dans `moovly-backend/.env`

4. **Ports** :
   - Backend : Port **8000**
   - Frontend : Port **3000**
   - MySQL : Port **3306** (par défaut)

---

## 🆘 Support

Si vous rencontrez des problèmes :

1. Vérifiez que tous les prérequis sont installés
2. Vérifiez les fichiers `.env` (backend et frontend)
3. Vérifiez que les serveurs sont démarrés
4. Consultez les logs d'erreur dans la console

---

**Date de création :** 2025-01-XX  
**Version :** 1.0.0

