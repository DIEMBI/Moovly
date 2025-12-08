# Diagramme de Cas d'Utilisation - Utilisateur Premium
## Liste complète pour Modelio

### Acteur
- **Utilisateur Premium**

---

## Cas d'utilisation par package

### 📦 Package 1 : Authentification et Profil

#### Cas d'utilisation principaux
1. **S'inscrire**
   - Relation include : "Envoyer code de vérification"
2. **Se connecter**
3. **Se déconnecter**
4. **Vérifier son email**
   - Relation include : "Recevoir code de vérification"
5. **Consulter son profil**
6. **Modifier son profil**
7. **Consulter les statistiques**
   - Relation include : "Calculer progression"

#### Cas d'utilisation inclus (toujours exécutés)
- **Envoyer code de vérification** (inclus dans "S'inscrire")
- **Recevoir code de vérification** (inclus dans "Vérifier son email")
- **Calculer progression** (inclus dans "Consulter les statistiques")

---

### 📦 Package 2 : Gestion des Vidéos

#### Cas d'utilisation principaux
1. **Consulter les vidéos**
2. **Consulter une vidéo**
   - Relation include : "Vérifier limite d'abonnement"
   - **Avantage** : Accès illimité aux vidéos
3. **Ajouter aux favoris**
4. **Retirer des favoris**
5. **Noter une vidéo**
6. **Consulter les avis**
   - Relation extend : "Noter une vidéo" (conditionnel)
   - **Condition** : L'utilisateur peut consulter les avis avant de noter

#### Cas d'utilisation inclus
- **Vérifier limite d'abonnement** (inclus dans "Consulter une vidéo")
  - Pour Premium : Accès illimité (pas de limite)

#### Cas d'utilisation d'extension
- **Consulter les avis** (extend "Noter une vidéo")
  - **Condition** : L'utilisateur peut consulter les avis avant de noter une vidéo

---

### 📦 Package 3 : Gestion des Exercices

#### Cas d'utilisation principaux
1. **Consulter les exercices**
2. **Consulter un exercice**
3. **Compléter un exercice**
   - Relation include : "Vérifier niveau utilisateur"
   - Relation include : "Attribuer points"
   - Relation include : "Mettre à jour progression"
   - **Avantage** : Accès à tous les exercices (tous niveaux : débutant, intermédiaire, avancé)

#### Cas d'utilisation inclus
- **Vérifier niveau utilisateur** (inclus dans "Compléter un exercice")
  - Vérifie que l'utilisateur peut accéder à l'exercice (tous niveaux)
- **Attribuer points** (inclus dans "Compléter un exercice")
  - Attribue les points de récompense après complétion
- **Mettre à jour progression** (inclus dans "Compléter un exercice")
  - Met à jour le niveau et les statistiques de l'utilisateur

---

### 📦 Package 4 : Gestion des Abonnements

#### Cas d'utilisation principaux
1. **Consulter les abonnements**
2. **Souscrire à un abonnement**
   - Relation include : "Vérifier paiement"
   - Relation extend : "Recevoir notification d'abonnement" (conditionnel)
3. **Consulter son abonnement actuel**
4. **Renouveler un abonnement**
5. **Annuler un abonnement**

#### Cas d'utilisation inclus
- **Vérifier paiement** (inclus dans "Souscrire à un abonnement")
  - Vérifie que le paiement est valide avant d'activer l'abonnement

#### Cas d'utilisation d'extension
- **Recevoir notification d'abonnement** (extend "Souscrire à un abonnement")
  - **Condition** : Si les préférences de notifications sont activées
  - Notification envoyée automatiquement après souscription réussie

---

### 📦 Package 5 : Coaching Personnalisé (Premium uniquement) ⭐

#### Cas d'utilisation principaux
1. **Consulter les sessions de coaching**
   - Relation include : "Vérifier abonnement Premium"
2. **Créer une session de coaching**
   - Relation include : "Vérifier abonnement Premium"
3. **Modifier une session de coaching**
   - Relation include : "Vérifier abonnement Premium"
4. **Supprimer une session de coaching**
   - Relation include : "Vérifier abonnement Premium"
5. **Compléter une session**
   - Relation include : "Vérifier abonnement Premium"
6. **Consulter les objectifs de coaching**
   - Relation include : "Vérifier abonnement Premium"
7. **Créer un objectif de coaching**
   - Relation include : "Vérifier abonnement Premium"
8. **Consulter le plan d'entraînement**
   - Relation include : "Vérifier abonnement Premium"

#### Cas d'utilisation inclus
- **Vérifier abonnement Premium** (inclus dans tous les cas d'utilisation du coaching)
  - Vérifie que l'utilisateur a un abonnement Premium actif

---

### 📦 Package 6 : Nutrition Avancée (Premium uniquement) ⭐

#### Cas d'utilisation principaux
1. **Consulter les plans nutritionnels**
   - Relation include : "Vérifier abonnement Premium"
2. **Analyser un repas**
   - Relation include : "Vérifier abonnement Premium"
   - Relation include : "Appeler API Edamam"
3. **Consulter l'historique des analyses**
   - Relation include : "Vérifier abonnement Premium"
4. **Générer un plan nutritionnel hebdomadaire**
   - Relation include : "Vérifier abonnement Premium"

#### Cas d'utilisation inclus
- **Vérifier abonnement Premium** (inclus dans tous les cas d'utilisation de la nutrition)
  - Vérifie que l'utilisateur a un abonnement Premium actif
- **Appeler API Edamam** (inclus dans "Analyser un repas")
  - Appel à l'API externe Edamam pour l'analyse nutritionnelle

---

### 📦 Package 7 : Gestion des Notifications

#### Cas d'utilisation principaux
1. **Consulter les notifications**
2. **Marquer une notification comme lue**
3. **Marquer toutes les notifications comme lues**
4. **Configurer les préférences de notifications**

---

### 📦 Package 8 : Avis et Feedbacks

#### Cas d'utilisation principaux
1. **Consulter les avis**
2. **Publier un avis**
3. **Supprimer son avis**

---

## Résumé des relations

### Relations d'inclusion (<<include>>) - 15 relations

| Cas d'utilisation principal | Cas d'utilisation inclus |
|----------------------------|--------------------------|
| S'inscrire | Envoyer code de vérification |
| Vérifier son email | Recevoir code de vérification |
| Consulter les statistiques | Calculer progression |
| Consulter une vidéo | Vérifier limite d'abonnement |
| Compléter un exercice | Vérifier niveau utilisateur |
| Compléter un exercice | Attribuer points |
| Compléter un exercice | Mettre à jour progression |
| Souscrire à un abonnement | Vérifier paiement |
| Consulter les sessions de coaching | Vérifier abonnement Premium |
| Créer une session de coaching | Vérifier abonnement Premium |
| Modifier une session de coaching | Vérifier abonnement Premium |
| Supprimer une session de coaching | Vérifier abonnement Premium |
| Compléter une session | Vérifier abonnement Premium |
| Consulter les objectifs de coaching | Vérifier abonnement Premium |
| Créer un objectif de coaching | Vérifier abonnement Premium |
| Consulter le plan d'entraînement | Vérifier abonnement Premium |
| Consulter les plans nutritionnels | Vérifier abonnement Premium |
| Analyser un repas | Vérifier abonnement Premium |
| Analyser un repas | Appeler API Edamam |
| Consulter l'historique des analyses | Vérifier abonnement Premium |
| Générer un plan nutritionnel hebdomadaire | Vérifier abonnement Premium |

### Relations d'extension (<<extend>>) - 2 relations

| Cas d'utilisation d'extension | Cas d'utilisation étendu | Condition |
|-------------------------------|--------------------------|-----------|
| Recevoir notification d'abonnement | Souscrire à un abonnement | Si préférences notifications activées |
| Consulter les avis | Noter une vidéo | L'utilisateur peut consulter avant de noter |

---

## Avantages de l'Utilisateur Premium

### ✅ Fonctionnalités Premium exclusives
- **Coaching personnalisé** : 
  - Sessions de coaching (créer, modifier, supprimer, compléter)
  - Objectifs de coaching (consulter, créer)
  - Plans d'entraînement personnalisés
- **Nutrition avancée** :
  - Analyse de repas via API Edamam
  - Plans nutritionnels
  - Historique des analyses
  - Génération de plans hebdomadaires

### ✅ Fonctionnalités héritées de Basic
- **Favoris vidéos** : Ajouter/retirer des vidéos des favoris
- **Notation des vidéos** : Noter une vidéo et consulter les avis
- **Vidéos illimitées** : Pas de limite quotidienne
- **Exercices avancés** : Accès à tous les niveaux (débutant, intermédiaire, avancé)

---

## Total des cas d'utilisation

- **Cas d'utilisation principaux** : 40
- **Cas d'utilisation inclus** : 15
- **Cas d'utilisation d'extension** : 2
- **Total** : 57 cas d'utilisation

---

## Guide pour Modelio

### Étapes de création dans Modelio

1. **Créer l'acteur**
   - Nom : "Utilisateur Premium"
   - Type : Actor

2. **Créer les packages**
   - Authentification et Profil
   - Gestion des Vidéos
   - Gestion des Exercices
   - Gestion des Abonnements
   - Coaching Personnalisé (Premium uniquement)
   - Nutrition Avancée (Premium uniquement)
   - Gestion des Notifications
   - Avis et Feedbacks

3. **Créer les cas d'utilisation**
   - Pour chaque cas d'utilisation, créer un UseCase dans le package correspondant
   - **Attention** : Les packages "Coaching Personnalisé" et "Nutrition Avancée" sont exclusifs à Premium

4. **Créer les associations**
   - Lier l'acteur "Utilisateur Premium" à tous les cas d'utilisation principaux
   - Type de relation : Association

5. **Créer les relations include**
   - Pour chaque relation include, créer une relation de type "Include"
   - Direction : du cas principal vers le cas inclus
   - **Important** : Tous les cas d'utilisation Premium (coaching et nutrition) incluent "Vérifier abonnement Premium"

6. **Créer les relations extend**
   - Pour chaque relation extend, créer une relation de type "Extend"
   - Direction : du cas d'extension vers le cas étendu
   - Ajouter une condition dans les propriétés de la relation

7. **Ajouter les notes**
   - Ajouter des notes pour expliquer les avantages Premium
   - Noter l'utilisation de l'API Edamam pour la nutrition

---

## Structure complète pour Modelio

```
Utilisateur Premium
│
├── Authentification et Profil
│   ├── S'inscrire
│   │   └── [include] Envoyer code de vérification
│   ├── Se connecter
│   ├── Se déconnecter
│   ├── Vérifier son email
│   │   └── [include] Recevoir code de vérification
│   ├── Consulter son profil
│   ├── Modifier son profil
│   └── Consulter les statistiques
│       └── [include] Calculer progression
│
├── Gestion des Vidéos
│   ├── Consulter les vidéos
│   ├── Consulter une vidéo
│   │   └── [include] Vérifier limite d'abonnement (illimité)
│   ├── Ajouter aux favoris
│   ├── Retirer des favoris
│   ├── Noter une vidéo
│   └── Consulter les avis
│       └── [extend] Noter une vidéo
│
├── Gestion des Exercices
│   ├── Consulter les exercices
│   ├── Consulter un exercice
│   └── Compléter un exercice
│       ├── [include] Vérifier niveau utilisateur (tous niveaux)
│       ├── [include] Attribuer points
│       └── [include] Mettre à jour progression
│
├── Gestion des Abonnements
│   ├── Consulter les abonnements
│   ├── Souscrire à un abonnement
│   │   ├── [include] Vérifier paiement
│   │   └── [extend] Recevoir notification d'abonnement
│   ├── Consulter son abonnement actuel
│   ├── Renouveler un abonnement
│   └── Annuler un abonnement
│
├── Coaching Personnalisé ⭐ (Premium uniquement)
│   ├── Consulter les sessions de coaching
│   │   └── [include] Vérifier abonnement Premium
│   ├── Créer une session de coaching
│   │   └── [include] Vérifier abonnement Premium
│   ├── Modifier une session de coaching
│   │   └── [include] Vérifier abonnement Premium
│   ├── Supprimer une session de coaching
│   │   └── [include] Vérifier abonnement Premium
│   ├── Compléter une session
│   │   └── [include] Vérifier abonnement Premium
│   ├── Consulter les objectifs de coaching
│   │   └── [include] Vérifier abonnement Premium
│   ├── Créer un objectif de coaching
│   │   └── [include] Vérifier abonnement Premium
│   └── Consulter le plan d'entraînement
│       └── [include] Vérifier abonnement Premium
│
├── Nutrition Avancée ⭐ (Premium uniquement)
│   ├── Consulter les plans nutritionnels
│   │   └── [include] Vérifier abonnement Premium
│   ├── Analyser un repas
│   │   ├── [include] Vérifier abonnement Premium
│   │   └── [include] Appeler API Edamam
│   ├── Consulter l'historique des analyses
│   │   └── [include] Vérifier abonnement Premium
│   └── Générer un plan nutritionnel hebdomadaire
│       └── [include] Vérifier abonnement Premium
│
├── Gestion des Notifications
│   ├── Consulter les notifications
│   ├── Marquer une notification comme lue
│   ├── Marquer toutes les notifications comme lues
│   └── Configurer les préférences de notifications
│
└── Avis et Feedbacks
    ├── Consulter les avis
    ├── Publier un avis
    └── Supprimer son avis
```

---

## Comparaison des abonnements

| Fonctionnalité | Gratuit | Basic | Premium |
|----------------|---------|-------|---------|
| Vidéos | 3/jour | Illimité | Illimité |
| Favoris | ❌ | ✅ | ✅ |
| Notation | ❌ | ✅ | ✅ |
| Exercices | Débutant | Débutant + Intermédiaire | Tous niveaux |
| Coaching | ❌ | ❌ | ✅ |
| Nutrition | ❌ | ❌ | ✅ |

---

## Notes importantes pour Modelio

1. **Relations Include** : Toujours exécutées, pas de condition
2. **Relations Extend** : Conditionnelles, ajouter la condition dans les propriétés
3. **Packages Premium** : Les packages "Coaching Personnalisé" et "Nutrition Avancée" sont exclusifs à Premium
4. **Vérification Premium** : Tous les cas d'utilisation Premium incluent "Vérifier abonnement Premium"
5. **API Externe** : Le cas "Appeler API Edamam" est un cas d'utilisation inclus dans "Analyser un repas"
6. **Stereotypes** : Utiliser les stéréotypes <<include>> et <<extend>> sur les relations
7. **Notes** : Ajouter des notes pour expliquer les avantages Premium et l'utilisation de l'API Edamam

---

## Points clés du diagramme Premium

### Cas d'utilisation exclusifs Premium
- **8 cas d'utilisation de coaching** (sessions, objectifs, plans)
- **4 cas d'utilisation de nutrition** (analyse, plans, historique, génération)

### Relations importantes
- **15 relations include** : Toutes les fonctionnalités Premium vérifient l'abonnement
- **2 relations extend** : Notifications et consultation d'avis (conditionnelles)

### Intégration API externe
- **Appel API Edamam** : Utilisé pour l'analyse nutritionnelle des repas
- Relation include avec "Analyser un repas"

