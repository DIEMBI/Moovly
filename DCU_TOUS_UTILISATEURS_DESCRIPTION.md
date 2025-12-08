# Diagramme de Cas d'Utilisation - Tous les Utilisateurs
## Description complète du diagramme unifié

## Vue d'ensemble

Ce diagramme regroupe tous les types d'utilisateurs (Gratuit, Basic, Premium) avec leurs relations de généralisation et leurs cas d'utilisation. Il montre clairement l'héritage des droits d'accès entre les différents niveaux d'abonnement.

---

## Structure des acteurs

### Acteur générique
- **Utilisateur** : Acteur de base représentant tous les types d'utilisateurs

### Acteurs spécialisés avec généralisation

```
Utilisateur (générique)
    ↑
    └── Utilisateur Gratuit
            ↑
            └── Utilisateur Basic
                    ↑
                    └── Utilisateur Premium
```

**Relations de généralisation :**
- `Utilisateur Gratuit` généralise `Utilisateur`
- `Utilisateur Basic` généralise `Utilisateur Gratuit`
- `Utilisateur Premium` généralise `Utilisateur Basic`

**Signification :** Chaque niveau hérite de tous les droits du niveau précédent et ajoute de nouvelles fonctionnalités.

---

## Cas d'utilisation par package

### 📦 Package 1 : Authentification et Profil
**Accessible à :** Tous les utilisateurs (Gratuit, Basic, Premium)

- S'inscrire
- Se connecter
- Se déconnecter
- Vérifier son email
- Consulter son profil
- Modifier son profil
- Consulter les statistiques

**Relations include :**
- "S'inscrire" include "Envoyer code de vérification"
- "Vérifier son email" include "Recevoir code de vérification"
- "Consulter les statistiques" include "Calculer progression"

---

### 📦 Package 2 : Gestion des Vidéos
**Accessible à :** Tous les utilisateurs avec restrictions

#### Utilisateur Gratuit
- Consulter les vidéos
- Consulter une vidéo (limité à 3/jour)
- ❌ Pas d'accès : Favoris, Notation

#### Utilisateur Basic
- Consulter les vidéos
- Consulter une vidéo (illimité)
- ✅ Ajouter aux favoris
- ✅ Retirer des favoris
- ✅ Noter une vidéo
- ✅ Consulter les avis

#### Utilisateur Premium
- Tous les droits de Basic

**Relations include :**
- "Consulter une vidéo" include "Vérifier limite d'abonnement"

**Relations extend :**
- "Consulter les avis" extend "Noter une vidéo" (conditionnel)

---

### 📦 Package 3 : Gestion des Exercices
**Accessible à :** Tous les utilisateurs avec restrictions de niveau

#### Utilisateur Gratuit
- Consulter les exercices
- Consulter un exercice
- Compléter un exercice (niveau débutant uniquement)

#### Utilisateur Basic
- Consulter les exercices
- Consulter un exercice
- Compléter un exercice (niveaux débutant + intermédiaire)

#### Utilisateur Premium
- Consulter les exercices
- Consulter un exercice
- Compléter un exercice (tous niveaux : débutant, intermédiaire, avancé)

**Relations include :**
- "Compléter un exercice" include "Vérifier niveau utilisateur"
- "Compléter un exercice" include "Attribuer points"
- "Compléter un exercice" include "Mettre à jour progression"

---

### 📦 Package 4 : Gestion des Abonnements
**Accessible à :** Tous les utilisateurs

- Consulter les abonnements
- Souscrire à un abonnement
- Consulter son abonnement actuel
- Renouveler un abonnement
- Annuler un abonnement

**Relations include :**
- "Souscrire à un abonnement" include "Vérifier paiement"

**Relations extend :**
- "Recevoir notification d'abonnement" extend "Souscrire à un abonnement" (conditionnel)

---

### 📦 Package 5 : Coaching Personnalisé ⭐
**Accessible à :** Utilisateur Premium uniquement

- Consulter les sessions de coaching
- Créer une session de coaching
- Modifier une session de coaching
- Supprimer une session de coaching
- Compléter une session
- Consulter les objectifs de coaching
- Créer un objectif de coaching
- Consulter le plan d'entraînement

**Relations include :**
- Tous les cas d'utilisation incluent "Vérifier abonnement Premium"

---

### 📦 Package 6 : Nutrition Avancée ⭐
**Accessible à :** Utilisateur Premium uniquement

- Consulter les plans nutritionnels
- Analyser un repas
- Consulter l'historique des analyses
- Générer un plan nutritionnel hebdomadaire

**Relations include :**
- "Analyser un repas" include "Vérifier abonnement Premium"
- "Analyser un repas" include "Appeler API Edamam"
- Tous les autres cas incluent "Vérifier abonnement Premium"

---

### 📦 Package 7 : Gestion des Notifications
**Accessible à :** Tous les utilisateurs

- Consulter les notifications
- Marquer une notification comme lue
- Marquer toutes les notifications comme lues
- Configurer les préférences de notifications

---

### 📦 Package 8 : Avis et Feedbacks
**Accessible à :** Tous les utilisateurs

- Consulter les avis
- Publier un avis
- Supprimer son avis

---

## Matrice des droits d'accès

| Fonctionnalité | Gratuit | Basic | Premium |
|----------------|---------|-------|---------|
| **Vidéos** |
| Consulter les vidéos | ✅ | ✅ | ✅ |
| Consulter une vidéo | ✅ (3/jour) | ✅ (illimité) | ✅ (illimité) |
| Ajouter aux favoris | ❌ | ✅ | ✅ |
| Retirer des favoris | ❌ | ✅ | ✅ |
| Noter une vidéo | ❌ | ✅ | ✅ |
| Consulter les avis | ❌ | ✅ | ✅ |
| **Exercices** |
| Consulter les exercices | ✅ | ✅ | ✅ |
| Compléter un exercice | ✅ (débutant) | ✅ (débutant/intermédiaire) | ✅ (tous niveaux) |
| **Coaching** |
| Sessions de coaching | ❌ | ❌ | ✅ |
| Objectifs de coaching | ❌ | ❌ | ✅ |
| Plans d'entraînement | ❌ | ❌ | ✅ |
| **Nutrition** |
| Analyser un repas | ❌ | ❌ | ✅ |
| Plans nutritionnels | ❌ | ❌ | ✅ |
| **Autres** |
| Abonnements | ✅ | ✅ | ✅ |
| Notifications | ✅ | ✅ | ✅ |
| Avis et Feedbacks | ✅ | ✅ | ✅ |

---

## Relations dans le diagramme

### Relations de généralisation (héritage)
- `Utilisateur Gratuit` --|> `Utilisateur`
- `Utilisateur Basic` --|> `Utilisateur Gratuit`
- `Utilisateur Premium` --|> `Utilisateur Basic`

**Signification :** Chaque niveau hérite de tous les droits du niveau précédent.

### Relations d'inclusion (<<include>>) - 15 relations

| Cas principal | Cas inclus |
|--------------|------------|
| S'inscrire | Envoyer code de vérification |
| Vérifier son email | Recevoir code de vérification |
| Consulter les statistiques | Calculer progression |
| Consulter une vidéo | Vérifier limite d'abonnement |
| Compléter un exercice | Vérifier niveau utilisateur |
| Compléter un exercice | Attribuer points |
| Compléter un exercice | Mettre à jour progression |
| Souscrire à un abonnement | Vérifier paiement |
| Tous les cas de coaching | Vérifier abonnement Premium |
| Analyser un repas | Vérifier abonnement Premium |
| Analyser un repas | Appeler API Edamam |
| Tous les cas de nutrition | Vérifier abonnement Premium |

### Relations d'extension (<<extend>>) - 2 relations

| Cas d'extension | Cas étendu | Condition |
|----------------|------------|-----------|
| Recevoir notification d'abonnement | Souscrire à un abonnement | Si préférences notifications activées |
| Consulter les avis | Noter une vidéo | L'utilisateur peut consulter avant de noter |

---

## Avantages de ce diagramme unifié

### 1. Vue d'ensemble complète
- Tous les types d'utilisateurs dans un seul diagramme
- Relations de généralisation clairement visibles
- Héritage des droits d'accès explicite

### 2. Comparaison facile
- Matrice des droits d'accès visible
- Restrictions et avantages par niveau clairement identifiés
- Fonctionnalités Premium mises en évidence

### 3. Structure hiérarchique
- Généralisation en cascade : Utilisateur → Gratuit → Basic → Premium
- Chaque niveau ajoute des fonctionnalités au précédent
- Packages Premium clairement identifiés par la couleur

### 4. Relations complètes
- Toutes les relations include documentées
- Toutes les relations extend avec leurs conditions
- Généralisation entre acteurs

---

## Guide pour Modelio

### Étapes de création

1. **Créer les acteurs**
   - Créer l'acteur générique "Utilisateur"
   - Créer "Utilisateur Gratuit", "Utilisateur Basic", "Utilisateur Premium"
   - Établir les relations de généralisation (--|>)

2. **Créer les packages**
   - 8 packages fonctionnels
   - Colorier les packages Premium (#FFF9C4)

3. **Créer les cas d'utilisation**
   - Créer tous les cas d'utilisation dans leurs packages respectifs
   - Total : 40 cas principaux + 15 cas inclus

4. **Créer les associations**
   - Lier chaque type d'utilisateur à ses cas d'utilisation
   - Utiliser des couleurs différentes pour chaque niveau

5. **Créer les relations**
   - Relations include (15)
   - Relations extend (2)
   - Généralisation entre acteurs (3)

6. **Ajouter les notes**
   - Expliquer les restrictions par niveau
   - Documenter les conditions d'extension
   - Clarifier l'héritage des droits

---

## Statistiques du diagramme

- **Acteurs** : 4 (1 générique + 3 spécialisés)
- **Cas d'utilisation principaux** : 40
- **Cas d'utilisation inclus** : 15
- **Packages** : 8
- **Relations de généralisation** : 3
- **Relations include** : 15
- **Relations extend** : 2
- **Total des cas d'utilisation** : 55

---

## Points clés à retenir

1. **Héritage des droits** : Chaque niveau hérite de tous les droits du niveau précédent
2. **Fonctionnalités Premium** : Coaching et Nutrition sont exclusifs à Premium
3. **Restrictions par niveau** : Vidéos et exercices ont des restrictions selon l'abonnement
4. **Relations conditionnelles** : Les relations extend sont conditionnelles
5. **Vérifications systématiques** : Les fonctionnalités Premium vérifient toujours l'abonnement

