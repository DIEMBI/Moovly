# 🚀 Démarrage rapide pour téléphone

## Méthode la plus simple

### 1️⃣ Trouver votre adresse IP

Ouvrez PowerShell et tapez :
```powershell
ipconfig
```

Cherchez **"Adresse IPv4"** (ex: `192.168.1.100`)

### 2️⃣ Créer le fichier .env

Dans le dossier `moovly-form/`, créez un fichier `.env` avec :
```
HOST=0.0.0.0
PORT=3000
DANGEROUSLY_DISABLE_HOST_CHECK=true
REACT_APP_API_URL=http://VOTRE_IP:8000/api
```

**Remplacez `VOTRE_IP` par votre adresse IP trouvée à l'étape 1**

### 3️⃣ Modifier l'API (temporairement)

Ouvrez `src/config/api.js` et modifiez la ligne 2 :
```javascript
// Avant
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Après (remplacez VOTRE_IP)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://192.168.1.100:8000/api';
```

### 4️⃣ Démarrer le backend Laravel

Dans le dossier `moovly-backend/`, ouvrez un terminal et tapez :
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

### 5️⃣ Démarrer le frontend React

Dans le dossier `moovly-form/`, ouvrez un autre terminal et tapez :
```bash
npm start
```

### 6️⃣ Accéder depuis votre téléphone

1. Assurez-vous que votre téléphone est sur le **même WiFi** que votre ordinateur
2. Ouvrez le navigateur sur votre téléphone
3. Tapez : `http://VOTRE_IP:3000`
   - Exemple : `http://192.168.1.100:3000`

---

## ⚡ Utiliser le script automatique (Windows)

1. Ouvrez PowerShell dans le dossier `moovly-form/`
2. Tapez : `.\start-mobile.ps1`
3. Le script va :
   - Trouver automatiquement votre IP
   - Créer le fichier `.env`
   - Vous donner l'URL à utiliser

---

## ⚠️ Si ça ne fonctionne pas

### Vérifier le pare-feu Windows

1. Ouvrez "Pare-feu Windows Defender"
2. Cliquez sur "Paramètres avancés"
3. Cliquez sur "Règles de trafic entrant"
4. Créez une nouvelle règle pour le port 3000

### Ou désactiver temporairement le pare-feu

**⚠️ Attention : Ne faites cela que sur un réseau de confiance !**

---

## 📱 Alternative : Utiliser ngrok

Si vous avez des problèmes avec le réseau local, utilisez ngrok :

1. Téléchargez ngrok : https://ngrok.com/download
2. Démarrez React : `npm start`
3. Dans un autre terminal : `ngrok http 3000`
4. Utilisez l'URL fournie par ngrok (ex: `https://abc123.ngrok.io`)

**Note :** Vous devrez aussi exposer le backend avec ngrok et mettre à jour l'URL de l'API.

---

## ✅ Checklist

- [ ] IP locale trouvée
- [ ] Fichier `.env` créé avec `HOST=0.0.0.0`
- [ ] URL de l'API mise à jour dans `api.js`
- [ ] Backend Laravel démarré avec `--host=0.0.0.0`
- [ ] Frontend React démarré
- [ ] Téléphone sur le même WiFi
- [ ] Pare-feu configuré (si nécessaire)

---

## 🆘 Besoin d'aide ?

Si vous rencontrez des problèmes :
1. Vérifiez que les deux serveurs (Laravel et React) sont bien démarrés
2. Vérifiez que votre téléphone est sur le même réseau WiFi
3. Essayez d'accéder à `http://VOTRE_IP:3000` depuis un autre ordinateur du même réseau
4. Vérifiez les logs dans les terminaux pour voir les erreurs

