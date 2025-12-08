# Diagramme de Cas d'Utilisation - Administrateur
## Liste complète pour Modelio

### Acteur
- **Administrateur**

---

## Cas d'utilisation par package

### 📦 Package 1 : Authentification et Profil

#### Cas d'utilisation principaux
1. **Se connecter**
2. **Se déconnecter**
3. **Consulter son profil**
4. **Modifier son profil**

#### ⚠️ Note importante
**Les administrateurs ne s'inscrivent pas comme les utilisateurs normaux.**

**Processus de création d'un administrateur :**
- Les administrateurs sont créés directement par un autre administrateur via "Créer un utilisateur" avec le rôle "admin"
- Ou créés via un processus spécial (seeder, script, etc.)
- **Pas d'inscription standard** : L'administrateur n'utilise pas le formulaire d'inscription public
- **Pas de vérification d'email** : Les comptes admin sont automatiquement vérifiés lors de leur création
- L'administrateur reçoit directement ses identifiants et peut se connecter immédiatement

---

### 📦 Package 2 : Gestion des Utilisateurs

#### Cas d'utilisation principaux
1. **Gérer les utilisateurs** (cas général)
   - Généralise : "Créer un utilisateur", "Modifier un utilisateur", "Supprimer un utilisateur"
2. **Créer un utilisateur** (spécialisation de "Gérer les utilisateurs")
3. **Modifier un utilisateur** (spécialisation de "Gérer les utilisateurs")
4. **Supprimer un utilisateur** (spécialisation de "Gérer les utilisateurs")
5. **Consulter la liste des utilisateurs**
6. **Consulter les détails d'un utilisateur**
7. **Activer/Désactiver un compte utilisateur**

#### Relations de généralisation
- "Gérer les utilisateurs" généralise "Créer un utilisateur"
- "Gérer les utilisateurs" généralise "Modifier un utilisateur"
- "Gérer les utilisateurs" généralise "Supprimer un utilisateur"

---

### 📦 Package 3 : Gestion des Vidéos

#### Cas d'utilisation principaux
1. **Gérer les vidéos** (cas général)
   - Généralise : "Créer une vidéo", "Modifier une vidéo", "Supprimer une vidéo"
2. **Créer une vidéo** (spécialisation de "Gérer les vidéos")
3. **Modifier une vidéo** (spécialisation de "Gérer les vidéos")
4. **Supprimer une vidéo** (spécialisation de "Gérer les vidéos")
5. **Consulter la liste des vidéos**
6. **Consulter les détails d'une vidéo**
7. **Publier/Dépublier une vidéo**

#### Relations de généralisation
- "Gérer les vidéos" généralise "Créer une vidéo"
- "Gérer les vidéos" généralise "Modifier une vidéo"
- "Gérer les vidéos" généralise "Supprimer une vidéo"

---

### 📦 Package 4 : Gestion des Exercices

#### Cas d'utilisation principaux
1. **Gérer les exercices** (cas général)
   - Généralise : "Créer un exercice", "Modifier un exercice", "Supprimer un exercice"
2. **Créer un exercice** (spécialisation de "Gérer les exercices")
3. **Modifier un exercice** (spécialisation de "Gérer les exercices")
4. **Supprimer un exercice** (spécialisation de "Gérer les exercices")
5. **Consulter la liste des exercices**
6. **Consulter les détails d'un exercice**

#### Relations de généralisation
- "Gérer les exercices" généralise "Créer un exercice"
- "Gérer les exercices" généralise "Modifier un exercice"
- "Gérer les exercices" généralise "Supprimer un exercice"

---

### 📦 Package 5 : Gestion des Abonnements

#### Cas d'utilisation principaux
1. **Gérer les abonnements** (cas général)
   - Généralise : "Créer un abonnement", "Modifier un abonnement", "Supprimer un abonnement"
2. **Créer un abonnement** (spécialisation de "Gérer les abonnements")
3. **Modifier un abonnement** (spécialisation de "Gérer les abonnements")
4. **Supprimer un abonnement** (spécialisation de "Gérer les abonnements")
5. **Consulter la liste des abonnements**
6. **Consulter les détails d'un abonnement**
7. **Gérer les prix des abonnements**

#### Relations de généralisation
- "Gérer les abonnements" généralise "Créer un abonnement"
- "Gérer les abonnements" généralise "Modifier un abonnement"
- "Gérer les abonnements" généralise "Supprimer un abonnement"

---

### 📦 Package 6 : Gestion des Notifications Globales

#### Cas d'utilisation principaux
1. **Gérer les notifications globales** (cas général)
   - Généralise : "Créer une notification globale", "Modifier une notification globale", "Supprimer une notification globale"
2. **Créer une notification globale** (spécialisation de "Gérer les notifications globales")
3. **Modifier une notification globale** (spécialisation de "Gérer les notifications globales")
4. **Supprimer une notification globale** (spécialisation de "Gérer les notifications globales")
5. **Consulter la liste des notifications**
6. **Envoyer une notification à tous les utilisateurs**
7. **Envoyer une notification à un groupe d'utilisateurs**

#### Relations de généralisation
- "Gérer les notifications globales" généralise "Créer une notification globale"
- "Gérer les notifications globales" généralise "Modifier une notification globale"
- "Gérer les notifications globales" généralise "Supprimer une notification globale"

---

### 📦 Package 7 : Gestion des Avis

#### Cas d'utilisation principaux
1. **Gérer les avis** (cas général)
   - Généralise : "Consulter tous les avis", "Supprimer un avis"
2. **Consulter tous les avis** (spécialisation de "Gérer les avis")
3. **Supprimer un avis** (spécialisation de "Gérer les avis")
4. **Consulter les statistiques des avis**
5. **Modérer un avis**

#### Relations de généralisation
- "Gérer les avis" généralise "Consulter tous les avis"
- "Gérer les avis" généralise "Supprimer un avis"

---

### 📦 Package 8 : Statistiques Administrateur

#### Cas d'utilisation principaux
1. **Consulter les statistiques admin**
   - Relation include : "Calculer statistiques"
2. **Consulter les statistiques des utilisateurs**
   - Relation include : "Calculer statistiques"
3. **Consulter les statistiques des vidéos**
   - Relation include : "Calculer statistiques"
4. **Consulter les statistiques des exercices**
   - Relation include : "Calculer statistiques"
5. **Consulter les statistiques des abonnements**
   - Relation include : "Calculer statistiques"
6. **Générer un rapport**

#### Cas d'utilisation inclus
- **Calculer statistiques** (inclus dans tous les cas de consultation de statistiques)
  - Calcule les statistiques à partir des données de la base de données

---

## Résumé des relations

### Relations d'inclusion (<<include>>) - 5 relations

| Cas d'utilisation principal | Cas d'utilisation inclus |
|----------------------------|--------------------------|
| Consulter les statistiques admin | Calculer statistiques |
| Consulter les statistiques des utilisateurs | Calculer statistiques |
| Consulter les statistiques des vidéos | Calculer statistiques |
| Consulter les statistiques des exercices | Calculer statistiques |
| Consulter les statistiques des abonnements | Calculer statistiques |

### Relations de généralisation - 15 relations

| Cas général | Cas spécialisés |
|------------|----------------|
| Gérer les utilisateurs | Créer un utilisateur, Modifier un utilisateur, Supprimer un utilisateur |
| Gérer les vidéos | Créer une vidéo, Modifier une vidéo, Supprimer une vidéo |
| Gérer les exercices | Créer un exercice, Modifier un exercice, Supprimer un exercice |
| Gérer les abonnements | Créer un abonnement, Modifier un abonnement, Supprimer un abonnement |
| Gérer les notifications globales | Créer une notification globale, Modifier une notification globale, Supprimer une notification globale |
| Gérer les avis | Consulter tous les avis, Supprimer un avis |

---

## Total des cas d'utilisation

- **Cas d'utilisation principaux** : 43
- **Cas d'utilisation inclus** : 1
- **Cas d'utilisation généraux** : 6
- **Total** : 50 cas d'utilisation

**Note :** "S'inscrire" et "Vérifier son email" ont été retirés car les administrateurs sont créés directement par un autre admin, sans processus d'inscription standard.

---

## Guide pour Modelio

### Étapes de création dans Modelio

1. **Créer l'acteur**
   - Nom : "Administrateur"
   - Type : Actor

2. **Créer les packages**
   - Authentification et Profil
   - Gestion des Utilisateurs
   - Gestion des Vidéos
   - Gestion des Exercices
   - Gestion des Abonnements
   - Gestion des Notifications Globales
   - Gestion des Avis
   - Statistiques Administrateur

3. **Créer les cas d'utilisation**
   - Pour chaque cas d'utilisation, créer un UseCase dans le package correspondant
   - **Attention** : Les cas généraux ("Gérer les X") doivent être créés en premier

4. **Créer les associations**
   - Lier l'acteur "Administrateur" à tous les cas d'utilisation principaux
   - Type de relation : Association

5. **Créer les relations include**
   - Pour chaque relation include, créer une relation de type "Include"
   - Direction : du cas principal vers le cas inclus

6. **Créer les relations de généralisation**
   - Pour chaque relation de généralisation, créer une relation de type "Generalization"
   - Direction : du cas spécialisé vers le cas général
   - **Important** : La flèche pointe vers le cas général (parent)

---

## Structure complète pour Modelio

```
Administrateur
│
├── Authentification et Profil
│   ├── Se connecter
│   ├── Se déconnecter
│   ├── Consulter son profil
│   └── Modifier son profil
│
│   ⚠️ Note : Les administrateurs ne s'inscrivent pas.
│   Ils sont créés directement par un autre admin
│   via "Créer un utilisateur" avec le rôle "admin".
│
├── Gestion des Utilisateurs
│   ├── Gérer les utilisateurs (général)
│   │   ├── [généralise] Créer un utilisateur
│   │   ├── [généralise] Modifier un utilisateur
│   │   └── [généralise] Supprimer un utilisateur
│   ├── Consulter la liste des utilisateurs
│   ├── Consulter les détails d'un utilisateur
│   └── Activer/Désactiver un compte utilisateur
│
├── Gestion des Vidéos
│   ├── Gérer les vidéos (général)
│   │   ├── [généralise] Créer une vidéo
│   │   ├── [généralise] Modifier une vidéo
│   │   └── [généralise] Supprimer une vidéo
│   ├── Consulter la liste des vidéos
│   ├── Consulter les détails d'une vidéo
│   └── Publier/Dépublier une vidéo
│
├── Gestion des Exercices
│   ├── Gérer les exercices (général)
│   │   ├── [généralise] Créer un exercice
│   │   ├── [généralise] Modifier un exercice
│   │   └── [généralise] Supprimer un exercice
│   ├── Consulter la liste des exercices
│   └── Consulter les détails d'un exercice
│
├── Gestion des Abonnements
│   ├── Gérer les abonnements (général)
│   │   ├── [généralise] Créer un abonnement
│   │   ├── [généralise] Modifier un abonnement
│   │   └── [généralise] Supprimer un abonnement
│   ├── Consulter la liste des abonnements
│   ├── Consulter les détails d'un abonnement
│   └── Gérer les prix des abonnements
│
├── Gestion des Notifications Globales
│   ├── Gérer les notifications globales (général)
│   │   ├── [généralise] Créer une notification globale
│   │   ├── [généralise] Modifier une notification globale
│   │   └── [généralise] Supprimer une notification globale
│   ├── Consulter la liste des notifications
│   ├── Envoyer une notification à tous les utilisateurs
│   └── Envoyer une notification à un groupe d'utilisateurs
│
├── Gestion des Avis
│   ├── Gérer les avis (général)
│   │   ├── [généralise] Consulter tous les avis
│   │   └── [généralise] Supprimer un avis
│   ├── Consulter les statistiques des avis
│   └── Modérer un avis
│
└── Statistiques Administrateur
    ├── Consulter les statistiques admin
    │   └── [include] Calculer statistiques
    ├── Consulter les statistiques des utilisateurs
    │   └── [include] Calculer statistiques
    ├── Consulter les statistiques des vidéos
    │   └── [include] Calculer statistiques
    ├── Consulter les statistiques des exercices
    │   └── [include] Calculer statistiques
    ├── Consulter les statistiques des abonnements
    │   └── [include] Calculer statistiques
    └── Générer un rapport
```

---

## Notes importantes pour Modelio

1. **Relations Include** : Toujours exécutées, pas de condition
2. **Relations de Généralisation** : Les cas spécialisés héritent du cas général
3. **Packages** : Organiser les cas d'utilisation par domaine fonctionnel
4. **Cas généraux** : Les cas "Gérer les X" sont des cas abstraits qui généralisent les opérations CRUD
5. **Stereotypes** : Utiliser les stéréotypes <<include>> sur les relations include
6. **Direction des flèches** :
   - Include : du cas principal vers le cas inclus
   - Généralisation : du cas spécialisé vers le cas général (parent)

---

## Points clés du diagramme Administrateur

### Cas d'utilisation généraux
- **6 cas généraux** : "Gérer les X" qui regroupent les opérations CRUD
- Chaque cas général a 2-3 spécialisations (Créer, Modifier, Supprimer)

### Fonctionnalités administratives
- **Gestion complète** : Utilisateurs, Vidéos, Exercices, Abonnements
- **Notifications globales** : Envoi de notifications à tous ou à des groupes
- **Modération** : Gestion et modération des avis utilisateurs
- **Statistiques** : Consultation de statistiques détaillées par domaine

### Relations
- **7 relations include** : Pour l'authentification et les statistiques
- **15 relations de généralisation** : Pour les cas généraux et leurs spécialisations

