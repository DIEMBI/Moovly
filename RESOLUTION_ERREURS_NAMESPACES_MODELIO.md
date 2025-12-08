# Résolution des Erreurs de Namespaces Dupliqués dans Modelio

## 🔴 Problème identifié

Vous avez **7 erreurs R2060** indiquant des namespaces dupliqués dans votre modèle Modelio. Cela signifie que plusieurs packages/namespaces portent le même nom dans le même contexte.

---

## 📋 Liste des namespaces dupliqués

1. **"Gestion des vidéos"** (ou "Gestion des Vidéos")
2. **"Gestion des Exercices"**
3. **"notification d'activité"**
4. **"memoire242"**
5. **"Avis et Feedback"**
6. **"Gestion des Abonnements"**
7. **"Authentification"**

---

## 🔧 Solutions pour résoudre les duplications

### Solution 1 : Supprimer les doublons

**Étapes :**

1. **Ouvrir l'explorateur de modèles** dans Modelio
2. **Rechercher chaque namespace dupliqué** :
   - Faire un clic droit sur le modèle
   - Sélectionner "Rechercher" ou utiliser Ctrl+F
   - Entrer le nom du namespace (ex: "Gestion des Vidéos")
3. **Identifier les doublons** :
   - Vérifier où se trouvent les packages dupliqués
   - Noter leur emplacement dans la hiérarchie
4. **Supprimer les doublons** :
   - Garder UN SEUL package de chaque nom
   - Supprimer les autres occurrences
   - **Important** : Vérifier que le package conservé contient tous les cas d'utilisation nécessaires

### Solution 2 : Renommer les packages dupliqués

Si vous avez besoin de garder plusieurs packages similaires (par exemple, un par diagramme), renommez-les :

**Exemples de renommage :**
- "Gestion des Vidéos" → "Gestion des Vidéos (Basic)"
- "Gestion des Vidéos" → "Gestion des Vidéos (Gratuit)"
- "Gestion des Vidéos" → "Gestion des Vidéos (Premium)"

**⚠️ Attention :** Cette solution n'est recommandée que si vous avez vraiment besoin de packages séparés pour chaque diagramme.

### Solution 3 : Réorganiser la structure (RECOMMANDÉ)

**Structure recommandée :**

```
Moovly (Namespace racine)
│
├── Authentification et Profil
│   ├── S'inscrire
│   ├── Se connecter
│   └── ...
│
├── Gestion des Vidéos
│   ├── Consulter les vidéos
│   ├── Consulter une vidéo
│   └── ...
│
├── Gestion des Exercices
│   ├── Consulter les exercices
│   ├── Compléter un exercice
│   └── ...
│
├── Gestion des Abonnements
│   ├── Consulter les abonnements
│   ├── Souscrire à un abonnement
│   └── ...
│
├── Coaching Personnalisé (Premium uniquement)
│   └── ...
│
├── Nutrition Avancée (Premium uniquement)
│   └── ...
│
├── Gestion des Notifications
│   └── ...
│
└── Avis et Feedbacks
    └── ...
```

**Principe :** Un seul package de chaque nom à la racine du modèle, partagé entre tous les diagrammes.

---

## 📝 Guide pas à pas pour corriger

### Étape 1 : Identifier tous les doublons

1. Dans Modelio, ouvrir **Window → Views → Model Browser** (Explorateur de modèles)
2. Développer toute la hiérarchie
3. Pour chaque namespace dupliqué, noter :
   - Le nombre d'occurrences
   - Leur emplacement exact
   - Leur contenu (cas d'utilisation)

### Étape 2 : Décider quel package conserver

Pour chaque namespace dupliqué, décider :
- **Quel package contient le plus de cas d'utilisation ?**
- **Quel package est le plus complet ?**
- **Quel package est au bon endroit dans la hiérarchie ?**

### Étape 3 : Fusionner ou supprimer

**Option A : Fusionner les packages**
1. Ouvrir le package à conserver
2. Copier tous les cas d'utilisation des packages dupliqués
3. Les coller dans le package à conserver
4. Vérifier qu'il n'y a pas de doublons de cas d'utilisation
5. Supprimer les packages dupliqués

**Option B : Supprimer directement**
1. Si le package dupliqué est vide ou moins complet
2. Sélectionner le package
3. Clic droit → Delete
4. Confirmer la suppression

### Étape 4 : Vérifier les associations

Après suppression des doublons :
1. Ouvrir chaque diagramme
2. Vérifier que les associations avec les acteurs sont toujours présentes
3. Si des associations sont cassées, les recréer

---

## 🎯 Actions spécifiques pour chaque namespace

### 1. "Gestion des vidéos" / "Gestion des Vidéos"

**Problème :** Probablement un package dans chaque diagramme (Gratuit, Basic, Premium)

**Solution :**
- Créer UN SEUL package "Gestion des Vidéos" à la racine
- Supprimer les autres occurrences
- Utiliser ce package unique dans tous les diagrammes

### 2. "Gestion des Exercices"

**Même solution que pour les vidéos**

### 3. "notification d'activité"

**Problème :** Nom incorrect ou package mal nommé

**Solution :**
- Vérifier s'il s'agit de "Gestion des Notifications"
- Renommer ou supprimer le doublon

### 4. "memoire242"

**Problème :** Package de test ou temporaire

**Solution :**
- Supprimer ce package s'il n'est pas nécessaire
- Ou le renommer de manière unique

### 5. "Avis et Feedback" / "Avis et Feedbacks"

**Problème :** Variation du nom (singulier/pluriel)

**Solution :**
- Standardiser le nom : "Avis et Feedbacks"
- Supprimer les doublons

### 6. "Gestion des Abonnements"

**Même solution que pour les vidéos et exercices**

### 7. "Authentification"

**Problème :** Probablement "Authentification et Profil" vs "Authentification"

**Solution :**
- Standardiser sur "Authentification et Profil"
- Supprimer les packages nommés uniquement "Authentification"

---

## ✅ Checklist de vérification

Après correction, vérifier :

- [ ] Plus d'erreurs R2060 dans la liste d'erreurs
- [ ] Un seul package de chaque nom dans le modèle
- [ ] Tous les cas d'utilisation présents dans les packages conservés
- [ ] Toutes les associations avec les acteurs fonctionnelles
- [ ] Tous les diagrammes utilisent les mêmes packages (pas de doublons)

---

## 🔍 Vérification dans Modelio

1. **Ouvrir la vue d'erreurs** : Window → Views → Problems
2. **Actualiser** : F5 ou clic droit → Refresh
3. **Vérifier** : Les erreurs R2060 doivent avoir disparu

---

## 💡 Bonnes pratiques pour éviter les duplications

1. **Créer les packages une seule fois** à la racine du modèle
2. **Réutiliser les packages** dans plusieurs diagrammes plutôt que de les dupliquer
3. **Utiliser des noms standardisés** et cohérents
4. **Vérifier régulièrement** la liste d'erreurs
5. **Organiser la hiérarchie** avant de créer les diagrammes

---

## 🆘 Si les erreurs persistent

Si après suppression des doublons les erreurs persistent :

1. **Vérifier les sous-packages** : Il peut y avoir des packages dupliqués à l'intérieur d'autres packages
2. **Vérifier les diagrammes** : Chaque diagramme peut avoir sa propre copie de packages
3. **Nettoyer le modèle** : Tools → Model Validation → Clean Model
4. **Réimporter** : Si nécessaire, exporter et réimporter le modèle

---

## 📌 Résumé rapide

**Action immédiate :**
1. Ouvrir l'explorateur de modèles
2. Rechercher chaque namespace dupliqué
3. Supprimer les doublons (garder le plus complet)
4. Vérifier que les diagrammes fonctionnent toujours
5. Actualiser la vue d'erreurs

Une fois ces corrections effectuées, vos erreurs R2060 devraient disparaître ! 🎉

