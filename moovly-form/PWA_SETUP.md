# 📱 Configuration PWA - Moovly

## ✅ Ce qui a été configuré

### 1. Manifest.json
- ✅ Nom de l'application : "Moovly - Votre Coach Fitness Personnel"
- ✅ Icônes configurées (192x192 et 512x512)
- ✅ Thème bleu (#1890ff)
- ✅ Mode standalone (s'ouvre comme une app native)
- ✅ Orientation portrait
- ✅ Raccourcis vers Exercices et Vidéos

### 2. Service Worker
- ✅ Service Worker créé (`public/service-worker.js`)
- ✅ Cache des ressources statiques
- ✅ Mode offline basique
- ✅ Les requêtes API passent toujours en ligne
- ✅ Enregistrement automatique dans `index.js`

### 3. Meta Tags
- ✅ Viewport responsive
- ✅ Theme color pour la barre d'état
- ✅ Support iOS (apple-mobile-web-app)
- ✅ Support Android (mobile-web-app)

### 4. Responsivité
- ✅ Menu sidebar collapsible sur mobile
- ✅ Styles CSS responsive
- ✅ Touch optimisé
- ✅ Empêche le zoom accidentel

---

## 🚀 Comment tester

### 1. Build de production

```bash
cd moovly-form
npm run build
```

### 2. Servir en HTTPS (requis pour PWA)

Les PWA nécessitent HTTPS (sauf localhost). Options :

**Option A : Serveur local HTTPS**
```bash
# Installer serve (si pas déjà installé)
npm install -g serve

# Servir avec HTTPS
serve -s build --ssl-cert cert.pem --ssl-key key.pem
```

**Option B : Utiliser ngrok pour HTTPS**
```bash
# Installer ngrok
# Puis :
ngrok http 3000
```

**Option C : Localhost (fonctionne sans HTTPS)**
```bash
npm start
# Ouvrir http://localhost:3000
```

### 3. Tester l'installation

#### Sur Chrome/Edge (Desktop)
1. Ouvrir l'application
2. Cliquer sur l'icône "Installer" dans la barre d'adresse
3. Ou aller dans Menu > Installer l'application

#### Sur Android (Chrome)
1. Ouvrir l'application dans Chrome
2. Menu (3 points) > "Ajouter à l'écran d'accueil"
3. L'application apparaîtra comme une app native

#### Sur iOS (Safari)
1. Ouvrir l'application dans Safari
2. Partager (icône carré avec flèche) > "Sur l'écran d'accueil"
3. L'application apparaîtra comme une app native

---

## 📋 Vérifications

### Checklist PWA

- [x] Manifest.json configuré
- [x] Service Worker enregistré
- [x] Icônes présentes (192x192, 512x512)
- [x] Meta tags PWA
- [x] HTTPS (ou localhost)
- [x] Responsive design
- [x] Mode standalone

### Tester avec Lighthouse

1. Ouvrir Chrome DevTools (F12)
2. Onglet "Lighthouse"
3. Cocher "Progressive Web App"
4. Cliquer sur "Generate report"
5. Vérifier le score PWA (devrait être > 90)

---

## 🎨 Personnalisation

### Changer les icônes

1. Remplacer `logo192.png` et `logo512.png` dans `public/`
2. Taille minimale : 192x192 et 512x512
3. Format : PNG avec fond transparent recommandé

### Changer les couleurs

Dans `public/manifest.json` :
```json
{
  "theme_color": "#1890ff",  // Couleur de la barre d'état
  "background_color": "#ffffff"  // Couleur de fond au démarrage
}
```

---

## 🔧 Dépannage

### Le Service Worker ne s'enregistre pas

1. Vérifier la console pour les erreurs
2. S'assurer que l'app est servie en HTTPS (ou localhost)
3. Vérifier que `service-worker.js` est dans `public/`

### L'app ne s'installe pas

1. Vérifier que le manifest.json est valide
2. S'assurer que les icônes existent
3. Vérifier que l'app est servie en HTTPS
4. Tester avec Lighthouse pour voir les erreurs

### Problèmes de cache

1. Vider le cache du navigateur
2. Désenregistrer le Service Worker dans DevTools > Application > Service Workers
3. Recharger la page

---

## 📱 Fonctionnalités PWA

### ✅ Disponibles

- Installation sur téléphone
- Mode standalone (sans barre d'adresse)
- Icône sur l'écran d'accueil
- Raccourcis vers sections importantes
- Responsive design
- Cache basique pour performance

### 🎯 Améliorations possibles

- Mode offline complet
- Synchronisation en arrière-plan
- Notifications push
- Partage de contenu
- Mise à jour automatique

---

## 📝 Notes importantes

1. **HTTPS requis** : Les PWA nécessitent HTTPS en production (localhost fonctionne sans)
2. **Service Worker** : Cache les ressources mais les API passent toujours en ligne
3. **Responsive** : L'app utilise Ant Design qui est déjà responsive
4. **Installation** : Les utilisateurs peuvent installer l'app depuis le navigateur

---

**Date de configuration :** 2025-11-15
**Version PWA :** 1.0.0

