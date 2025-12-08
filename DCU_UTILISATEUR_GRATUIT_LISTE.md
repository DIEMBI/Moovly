# Diagramme de Cas d'Utilisation - Utilisateur Gratuit
## Liste complète pour Modelio

### Acteur
- **Utilisateur Gratuit**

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
   - **Restriction** : Maximum 3 vidéos par jour

#### Cas d'utilisation inclus
- **Vérifier limite d'abonnement** (inclus dans "Consulter une vidéo")
  - Vérifie que l'utilisateur gratuit n'a pas dépassé 3 vidéos/jour

---

### 📦 Package 3 : Gestion des Exercices

#### Cas d'utilisation principaux
1. **Consulter les exercices**
2. **Consulter un exercice**
3. **Compléter un exercice**
   - Relation include : "Vérifier niveau utilisateur"
   - Relation include : "Attribuer points"
   - Relation include : "Mettre à jour progression"
   - **Restriction** : Accès uniquement aux exercices de niveau débutant

#### Cas d'utilisation inclus
- **Vérifier niveau utilisateur** (inclus dans "Compléter un exercice")
  - Vérifie que l'utilisateur peut accéder à l'exercice (débutant uniquement)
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

### 📦 Package 5 : Gestion des Notifications

#### Cas d'utilisation principaux
1. **Consulter les notifications**
2. **Marquer une notification comme lue**
3. **Marquer toutes les notifications comme lues**
4. **Configurer les préférences de notifications**

---

### 📦 Package 6 : Avis et Feedbacks

#### Cas d'utilisation principaux
1. **Consulter les avis**
2. **Publier un avis**
3. **Supprimer son avis**

---

## Résumé des relations

### Relations d'inclusion (<<include>>) - 8 relations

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

### Relations d'extension (<<extend>>) - 1 relation

| Cas d'utilisation d'extension | Cas d'utilisation étendu | Condition |
|-------------------------------|--------------------------|-----------|
| Recevoir notification d'abonnement | Souscrire à un abonnement | Si préférences notifications activées |

---

## Restrictions pour Utilisateur Gratuit

### ❌ Fonctionnalités non accessibles
- **Favoris vidéos** : Pas d'accès
- **Notation des vidéos** : Pas d'accès
- **Coaching personnalisé** : Pas d'accès (Premium uniquement)
- **Nutrition avancée** : Pas d'accès (Premium uniquement)

### ✅ Fonctionnalités accessibles avec restrictions
- **Vidéos** : Maximum 3 vidéos par jour
- **Exercices** : Niveau débutant uniquement

---

## Total des cas d'utilisation

- **Cas d'utilisation principaux** : 24
- **Cas d'utilisation inclus** : 8
- **Cas d'utilisation d'extension** : 1
- **Total** : 33 cas d'utilisation

---

## Guide pour Modelio

### Étapes de création dans Modelio

1. **Créer l'acteur**
   - Nom : "Utilisateur Gratuit"
   - Type : Actor

2. **Créer les packages**
   - Authentification et Profil
   - Gestion des Vidéos
   - Gestion des Exercices
   - Gestion des Abonnements
   - Gestion des Notifications
   - Avis et Feedbacks

3. **Créer les cas d'utilisation**
   - Pour chaque cas d'utilisation, créer un UseCase dans le package correspondant

4. **Créer les associations**
   - Lier l'acteur "Utilisateur Gratuit" à tous les cas d'utilisation principaux
   - Type de relation : Association

5. **Créer les relations include**
   - Pour chaque relation include, créer une relation de type "Include"
   - Direction : du cas principal vers le cas inclus

6. **Créer les relations extend**
   - Pour chaque relation extend, créer une relation de type "Extend"
   - Direction : du cas d'extension vers le cas étendu
   - Ajouter une condition dans les propriétés de la relation

7. **Ajouter les notes**
   - Ajouter des notes pour expliquer les restrictions (3 vidéos/jour, niveau débutant)

---

## Structure complète pour Modelio

```
Utilisateur Gratuit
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
│   └── Consulter une vidéo
│       └── [include] Vérifier limite d'abonnement (3/jour)
│
├── Gestion des Exercices
│   ├── Consulter les exercices
│   ├── Consulter un exercice
│   └── Compléter un exercice
│       ├── [include] Vérifier niveau utilisateur (débutant)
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

## Notes importantes pour Modelio

1. **Relations Include** : Toujours exécutées, pas de condition
2. **Relations Extend** : Conditionnelles, ajouter la condition dans les propriétés
3. **Packages** : Organiser les cas d'utilisation par domaine fonctionnel
4. **Notes** : Ajouter des notes pour expliquer les restrictions d'accès
5. **Stereotypes** : Utiliser les stéréotypes <<include>> et <<extend>> sur les relations

