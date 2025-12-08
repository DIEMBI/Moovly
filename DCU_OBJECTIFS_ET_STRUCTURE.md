# Diagramme de Cas d'Utilisation (DCU) - Objectifs et Structure

## Objectifs du DCU

### ✅ Objectif 1 : Identifier les acteurs qui interagissent avec le système

Le diagramme identifie **3 acteurs principaux** qui interagissent avec le système Moovly :

#### 1. Utilisateur Gratuit
- **Rôle** : Utilisateur avec accès limité
- **Droits** : 3 vidéos/jour, exercices débutants uniquement
- **Interactions** : Authentification, consultation vidéos/exercices (limités), gestion abonnements, notifications, avis

#### 2. Utilisateur Basic
- **Rôle** : Utilisateur avec accès étendu
- **Droits** : Vidéos illimitées, tous les exercices, favoris, notation
- **Interactions** : Toutes les fonctionnalités de Gratuit + favoris et notation des vidéos

#### 3. Utilisateur Premium
- **Rôle** : Utilisateur avec accès complet
- **Droits** : Toutes les fonctionnalités de Basic + Coaching personnalisé + Nutrition avancée
- **Interactions** : Toutes les fonctionnalités + coaching et nutrition

**Représentation dans le diagramme :**
```plantuml
actor "Utilisateur\nGratuit" as FreeUser
actor "Utilisateur\nBasic" as BasicUser
actor "Utilisateur\nPremium" as PremiumUser
```

---

### ✅ Objectif 2 : Identifier les cas d'utilisation

Le diagramme identifie **8 groupes fonctionnels** contenant **plus de 40 cas d'utilisation** :

#### Groupe 1 : Authentification et Profil (7 cas d'utilisation)
- S'inscrire
- Se connecter
- Se déconnecter
- Vérifier son email
- Consulter son profil
- Modifier son profil
- Consulter les statistiques

#### Groupe 2 : Gestion des Vidéos (7 cas d'utilisation)
- Consulter les vidéos
- Consulter une vidéo
- Ajouter aux favoris
- Retirer des favoris
- Noter une vidéo
- Consulter les avis
- Vérifier limite d'abonnement (inclus)

#### Groupe 3 : Gestion des Exercices (6 cas d'utilisation)
- Consulter les exercices
- Consulter un exercice
- Compléter un exercice
- Vérifier niveau utilisateur (inclus)
- Attribuer points (inclus)
- Mettre à jour progression (inclus)

#### Groupe 4 : Gestion des Abonnements (7 cas d'utilisation)
- Consulter les abonnements
- Souscrire à un abonnement
- Consulter son abonnement actuel
- Renouveler un abonnement
- Annuler un abonnement
- Vérifier paiement (inclus)
- Recevoir notification d'abonnement (extension)

#### Groupe 5 : Coaching Personnalisé - Premium (9 cas d'utilisation)
- Consulter les sessions de coaching
- Créer une session de coaching
- Modifier une session de coaching
- Supprimer une session de coaching
- Compléter une session
- Consulter les objectifs de coaching
- Créer un objectif de coaching
- Consulter le plan d'entraînement
- Vérifier abonnement Premium (inclus)

#### Groupe 6 : Nutrition Avancée - Premium (5 cas d'utilisation)
- Consulter les plans nutritionnels
- Analyser un repas
- Consulter l'historique des analyses
- Générer un plan nutritionnel hebdomadaire
- Appeler API Edamam (inclus)

#### Groupe 7 : Gestion des Notifications (4 cas d'utilisation)
- Consulter les notifications
- Marquer une notification comme lue
- Marquer toutes les notifications comme lues
- Configurer les préférences de notifications

#### Groupe 8 : Avis et Feedbacks (3 cas d'utilisation)
- Consulter les avis
- Publier un avis
- Supprimer son avis

**Total : 48 cas d'utilisation identifiés**

---

### ✅ Objectif 3 : Construire un diagramme reliant les acteurs et les cas d'utilisation

Le diagramme établit des **associations** entre chaque acteur et les cas d'utilisation qu'il peut exécuter.

#### Exemples d'associations :

**Utilisateur Gratuit :**
```plantuml
FreeUser --> UC_Register
FreeUser --> UC_Login
FreeUser --> UC_ViewVideo
FreeUser --> UC_CompleteExercise
FreeUser --> UC_Subscribe
```

**Utilisateur Basic :**
```plantuml
BasicUser --> UC_AddFavorite
BasicUser --> UC_RateVideo
BasicUser --> UC_ViewRatings
```

**Utilisateur Premium :**
```plantuml
PremiumUser --> UC_CreateCoachingSession
PremiumUser --> UC_AnalyzeMeal
PremiumUser --> UC_GenerateWeeklyPlan
```

---

## Description du DCU

### Les trois concepts fondamentaux

#### 1. L'acteur
**Définition** : Un acteur représente un rôle joué par une entité externe (personne, système) qui interagit avec le système.

**Dans Moovly :**
- **Acteurs identifiés** : 3 types d'utilisateurs (Gratuit, Basic, Premium)
- **Représentation** : Symboles d'acteurs dans PlantUML
- **Spécialisation** : Les acteurs Basic et Premium héritent des capacités de Gratuit

#### 2. Le cas d'utilisation
**Définition** : Un cas d'utilisation représente une fonctionnalité du système qui apporte une valeur à un acteur.

**Dans Moovly :**
- **48 cas d'utilisation** organisés en 8 packages fonctionnels
- **Représentation** : Ellipses dans PlantUML
- **Organisation** : Groupés par domaine métier (Vidéos, Exercices, Coaching, etc.)

#### 3. L'interaction entre l'acteur et le cas d'utilisation
**Définition** : Une association (flèche) relie un acteur à un cas d'utilisation, indiquant que l'acteur peut déclencher ce cas d'utilisation.

**Dans Moovly :**
- **Associations** : Chaque acteur est associé aux cas d'utilisation qu'il peut exécuter
- **Représentation** : Flèches simples (`-->`) dans PlantUML
- **Exemple** : `PremiumUser --> UC_AnalyzeMeal` signifie que l'utilisateur Premium peut analyser un repas

---

## Relations entre cas d'utilisation

### 1. Relation d'inclusion : « include »

**Définition** : Une relation d'inclusion (`<<include>>`) indique qu'un cas d'utilisation **doit toujours** inclure un autre cas d'utilisation. C'est une relation **obligatoire** et **systématique**.

**Représentation** : `CasA ..> CasB : <<include>>`

**Exemples dans Moovly :**

| Cas d'utilisation principal | Cas d'utilisation inclus | Raison |
|------------------------------|-------------------------|--------|
| **S'inscrire** | **Envoyer code de vérification** | L'inscription nécessite toujours l'envoi d'un code |
| **Vérifier son email** | **Recevoir code de vérification** | La vérification nécessite toujours la réception du code |
| **Consulter une vidéo** | **Vérifier limite d'abonnement** | Doit vérifier si l'utilisateur gratuit n'a pas dépassé 3 vidéos/jour |
| **Compléter un exercice** | **Vérifier niveau utilisateur** | Doit vérifier que l'utilisateur a le niveau requis |
| **Compléter un exercice** | **Attribuer points** | Les points sont toujours attribués après complétion |
| **Compléter un exercice** | **Mettre à jour progression** | La progression est toujours mise à jour |
| **Souscrire à un abonnement** | **Vérifier paiement** | La souscription nécessite toujours la vérification du paiement |
| **Analyser un repas** | **Vérifier abonnement Premium** | Doit vérifier que l'utilisateur a un abonnement Premium |
| **Analyser un repas** | **Appeler API Edamam** | L'analyse nécessite toujours l'appel à l'API externe |

**Total : 11 relations d'inclusion identifiées**

---

### 2. Relation d'extension : « extend »

**Définition** : Une relation d'extension (`<<extend>>`) indique qu'un cas d'utilisation peut **optionnellement** étendre un autre cas d'utilisation dans certaines conditions. C'est une relation **conditionnelle**.

**Représentation** : `CasA ..> CasB : <<extend>>`

**Exemples dans Moovly :**

| Cas d'utilisation d'extension | Cas d'utilisation étendu | Condition |
|--------------------------------|---------------------------|-----------|
| **Recevoir notification d'abonnement** | **Souscrire à un abonnement** | Si les préférences de notifications sont activées |
| **Consulter les avis** | **Noter une vidéo** | Si l'utilisateur souhaite voir les avis avant de noter |

**Total : 2 relations d'extension identifiées**

**Caractéristiques :**
- **Conditionnelle** : Ne se déclenche pas toujours
- **Optionnelle** : L'utilisateur peut choisir de l'exécuter ou non
- **Dépend du contexte** : Selon les préférences ou les choix de l'utilisateur

---

### 3. Relation de généralisation

**Définition** : Une relation de généralisation (flèche avec triangle) indique qu'un cas d'utilisation ou un acteur est une **spécialisation** d'un autre. C'est une relation d'**héritage**.

**Représentation** : `Spécialisé <|-- Général`

#### Généralisation des acteurs

Dans Moovly, tous les types d'utilisateurs généralisent le concept "Utilisateur" :

```plantuml
User <|-- FreeUser
User <|-- BasicUser
User <|-- PremiumUser
```

**Signification** :
- Les utilisateurs Basic et Premium héritent de toutes les capacités de l'utilisateur Gratuit
- Un utilisateur Premium peut faire tout ce qu'un Basic peut faire
- Un utilisateur Basic peut faire tout ce qu'un Gratuit peut faire

#### Généralisation des cas d'utilisation (exemple avec Administration)

Dans le diagramme complet (avec administration), les cas d'utilisation de gestion généralisent leurs opérations CRUD :

```plantuml
UC_ManageUsers <|-- UC_CreateUser
UC_ManageUsers <|-- UC_EditUser
UC_ManageUsers <|-- UC_DeleteUser
```

**Signification** :
- "Gérer les utilisateurs" est un cas d'utilisation général
- "Créer utilisateur", "Modifier utilisateur", "Supprimer utilisateur" sont des spécialisations

---

## Structure complète du diagramme

### Organisation par packages

Le diagramme est organisé en **8 packages fonctionnels** :

1. **Authentification et Profil** : Gestion de l'identité et du profil utilisateur
2. **Gestion des Vidéos** : Consultation, favoris, notation des vidéos
3. **Gestion des Exercices** : Consultation et complétion des exercices
4. **Gestion des Abonnements** : Souscription, renouvellement, annulation
5. **Coaching Personnalisé** (Premium) : Sessions, objectifs, plans d'entraînement
6. **Nutrition Avancée** (Premium) : Analyse de repas, plans nutritionnels
7. **Gestion des Notifications** : Consultation et configuration des notifications
8. **Avis et Feedbacks** : Publication et consultation des avis

### Codes couleur

Le diagramme utilise des codes couleur pour faciliter la lecture :

- **Vert clair** (`#E8F5E9`) : Cas d'utilisation accessibles aux utilisateurs gratuits
- **Bleu clair** (`#BBDEFB`) : Cas d'utilisation accessibles aux utilisateurs Basic
- **Jaune clair** (`#FFF9C4`) : Cas d'utilisation Premium uniquement

---

## Résumé des relations

### Tableau récapitulatif

| Type de relation | Nombre | Exemples |
|------------------|--------|----------|
| **Inclusion (<<include>>)** | 11 | S'inscrire → Envoyer code, Compléter exercice → Attribuer points |
| **Extension (<<extend>>)** | 2 | Recevoir notification → Souscrire, Consulter avis → Noter |
| **Généralisation (acteurs)** | 3 | Premium/Basic/Gratuit → Utilisateur |
| **Associations (acteur → cas)** | 100+ | Chaque acteur associé à ses cas d'utilisation |

---

## Validation des objectifs

### ✅ Objectif 1 : Identifier les acteurs
- **3 acteurs** identifiés et définis
- **Spécialisations** clairement représentées
- **Rôles** et droits d'accès documentés

### ✅ Objectif 2 : Identifier les cas d'utilisation
- **48 cas d'utilisation** identifiés
- **Organisés** en 8 packages fonctionnels
- **Décrits** avec leurs relations

### ✅ Objectif 3 : Construire le diagramme
- **Associations** entre acteurs et cas d'utilisation
- **Relations** include, extend, généralisation
- **Structure** claire et lisible

---

## Fichiers du diagramme

1. **`DIAGRAMME_CAS_UTILISATION_UTILISATEURS.puml`** : Diagramme PlantUML simplifié (utilisateurs uniquement)
2. **`DIAGRAMME_CAS_UTILISATION.puml`** : Diagramme PlantUML complet (avec administration)
3. **`DIAGRAMME_CAS_UTILISATION_UTILISATEURS_DESCRIPTION.md`** : Documentation détaillée
4. **`DCU_OBJECTIFS_ET_STRUCTURE.md`** : Ce document (explication des objectifs)

---

## Utilisation du diagramme

### Visualisation

Pour visualiser le diagramme, utilisez un outil compatible PlantUML :

- **En ligne** : [PlantUML Web Server](http://www.plantuml.com/plantuml/uml/)
- **Extension VS Code** : PlantUML
- **Commande CLI** :
  ```bash
  java -jar plantuml.jar DIAGRAMME_CAS_UTILISATION_UTILISATEURS.puml
  ```

### Applications

Le diagramme peut être utilisé pour :

1. **Documentation** : Comprendre l'ensemble des fonctionnalités
2. **Développement** : Guider l'implémentation
3. **Tests** : Identifier les scénarios de test
4. **Formation** : Former les nouveaux développeurs
5. **Communication** : Présenter les fonctionnalités aux parties prenantes

---

## Conclusion

Le diagramme de cas d'utilisation de Moovly respecte **tous les objectifs** définis :

✅ **Acteurs identifiés** : 3 types d'utilisateurs avec leurs spécialisations  
✅ **Cas d'utilisation identifiés** : 48 cas organisés en 8 packages  
✅ **Diagramme construit** : Associations et relations (include, extend, généralisation)  
✅ **Trois concepts respectés** : Acteurs, cas d'utilisation, interactions  
✅ **Trois relations utilisées** : Inclusion, extension, généralisation

Le diagramme fournit une vue complète et structurée des fonctionnalités de l'application Moovly du point de vue des utilisateurs.

