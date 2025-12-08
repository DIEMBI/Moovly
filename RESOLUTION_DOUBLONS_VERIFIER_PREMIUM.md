# Résolution : Doublons "Vérifier abonnement Premium"

## 🔴 Problème identifié

Dans le package **"Coaching Personnalisé * (Premium uniquement) 3"**, vous avez **6 cas d'utilisation "Vérifier abonnement Premium"** dupliqués.

**Erreur Modelio R2060 :** "Il y a plusieurs Namespaces du même nom dans le Namespace 'Coaching Personnalisé * (Premium uniquement) 3'."

---

## ✅ Solution : Garder UN SEUL cas d'utilisation

### Principe

Le cas d'utilisation **"Vérifier abonnement Premium"** doit exister **une seule fois** dans le package. Tous les autres cas d'utilisation du coaching doivent utiliser ce cas unique via des **relations include**.

---

## 🔧 Correction étape par étape

### Étape 1 : Ouvrir le package Coaching

1. **Ouvrir l'Explorateur de modèles** (`Window → Views → Model Browser`)
2. **Trouver le package** "Coaching Personnalisé * (Premium uniquement) 3"
3. **Développer le package** pour voir tous les cas d'utilisation

### Étape 2 : Identifier les cas d'utilisation

Vous devriez voir dans le package :
- Consulter les sessions de coaching
- Créer une session de coaching
- Modifier une session de coaching
- Supprimer une session de coaching
- Compléter une session
- Consulter les objectifs de coaching
- Créer un objectif de coaching
- Consulter le plan d'entraînement
- **6 occurrences de "Vérifier abonnement Premium"** ❌

### Étape 3 : Vérifier les relations include

1. **Ouvrir le diagramme** qui contient le package Coaching
2. **Vérifier les relations include** :
   - Chaque cas d'utilisation principal doit avoir une relation `<<include>>` vers "Vérifier abonnement Premium"
   - Exemple : "Consulter les sessions de coaching" `<<include>>` "Vérifier abonnement Premium"

### Étape 4 : Garder un seul cas "Vérifier abonnement Premium"

1. **Sélectionner le premier** "Vérifier abonnement Premium"
2. **Vérifier qu'il a des relations include** avec les autres cas
3. **Garder celui-ci**

### Étape 5 : Supprimer les 5 autres doublons

1. **Sélectionner le deuxième** "Vérifier abonnement Premium"
2. **Vérifier s'il a des relations** :
   - Si oui, les transférer vers le cas à conserver
   - Si non, supprimer directement
3. **Supprimer** : Clic droit → Delete (ou `Suppr`)
4. **Répéter** pour les 4 autres doublons

### Étape 6 : Vérifier les relations include

Après suppression, vérifier que **tous les cas principaux** ont une relation include vers le cas unique :

- ✅ Consulter les sessions de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Créer une session de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Modifier une session de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Supprimer une session de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Compléter une session `<<include>>` Vérifier abonnement Premium
- ✅ Consulter les objectifs de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Créer un objectif de coaching `<<include>>` Vérifier abonnement Premium
- ✅ Consulter le plan d'entraînement `<<include>>` Vérifier abonnement Premium

**Si des relations manquent, les créer :**
1. Sélectionner le cas principal
2. Créer une relation `<<include>>` vers "Vérifier abonnement Premium"
3. Ajouter le stéréotype `<<include>>` sur la relation

### Étape 7 : Vérifier que l'erreur est résolue

1. **Ouvrir la vue des problèmes** (`Window → Views → Problems`)
2. **Actualiser** (F5)
3. **Vérifier** : L'erreur R2060 pour "Coaching Personnalisé" devrait avoir disparu

---

## 📊 Structure attendue après correction

```
Package "Coaching Personnalisé (Premium uniquement)"
│
├── Consulter les sessions de coaching
│   └── [include] → Vérifier abonnement Premium
├── Créer une session de coaching
│   └── [include] → Vérifier abonnement Premium
├── Modifier une session de coaching
│   └── [include] → Vérifier abonnement Premium
├── Supprimer une session de coaching
│   └── [include] → Vérifier abonnement Premium
├── Compléter une session
│   └── [include] → Vérifier abonnement Premium
├── Consulter les objectifs de coaching
│   └── [include] → Vérifier abonnement Premium
├── Créer un objectif de coaching
│   └── [include] → Vérifier abonnement Premium
├── Consulter le plan d'entraînement
│   └── [include] → Vérifier abonnement Premium
└── Vérifier abonnement Premium (UN SEUL)
```

---

## ⚠️ Points d'attention

### Ne pas supprimer toutes les occurrences

**❌ ERREUR :** Supprimer tous les "Vérifier abonnement Premium" et en recréer un nouveau

**✅ CORRECT :** Garder un des 6 existants et supprimer les 5 autres

### Vérifier les relations avant suppression

Avant de supprimer un doublon :
1. Vérifier s'il a des relations include
2. Si oui, noter quels cas d'utilisation pointent vers lui
3. Après suppression, recréer ces relations vers le cas conservé

### Un seul cas pour tous les packages Premium

**Important :** Le même principe s'applique au package **"Nutrition Avancée"** :
- Il ne doit y avoir qu'**un seul** cas "Vérifier abonnement Premium"
- Tous les cas de nutrition doivent inclure ce même cas

**Si vous avez un "Vérifier abonnement Premium" dans Nutrition :**
- Option 1 : Supprimer celui de Nutrition et utiliser celui de Coaching (partagé)
- Option 2 : Garder un dans chaque package mais avec des noms différents (non recommandé)

---

## 🔍 Vérification finale

Après correction :

- [ ] Il n'y a plus qu'**un seul** cas "Vérifier abonnement Premium" dans le package Coaching
- [ ] Tous les 8 cas principaux ont une relation `<<include>>` vers ce cas unique
- [ ] L'erreur R2060 a disparu
- [ ] Le diagramme est toujours lisible et fonctionnel

---

## 💡 Pourquoi cette erreur arrive-t-elle ?

Cette erreur survient généralement quand :
1. **Copier-coller** de cas d'utilisation au lieu de créer des relations include
2. **Création manuelle** de plusieurs cas au lieu d'un seul réutilisé
3. **Import/export** de diagrammes qui duplique les éléments

**Solution préventive :** Toujours créer un cas d'utilisation inclus **une seule fois** et le réutiliser via des relations include.

---

## 📝 Résumé rapide

**Pour corriger :**

1. Ouvrir le package "Coaching Personnalisé"
2. Identifier les 6 "Vérifier abonnement Premium"
3. Garder **un seul** (celui qui a déjà des relations)
4. Supprimer les **5 autres**
5. Vérifier que tous les cas principaux ont une relation include vers le cas unique
6. Actualiser la vue des problèmes

**Résultat attendu :** 1 seul cas "Vérifier abonnement Premium" avec 8 relations include pointant vers lui ! 🎉

