# Justification du Diagramme de Cas d'Utilisation - Moovly

## 📋 Vue d'ensemble

Ce document explique en détail pourquoi chaque acteur, cas d'utilisation, relation (include, extend, généralisation) et package a été inclus dans le diagramme de cas d'utilisation de l'application Moovly.

---

## 🎯 Justification des Acteurs

### 1. **Utilisateur** - Acteur principal

**Pourquoi cet acteur ?**
- **Raison principale :** Représente tous les types d'utilisateurs de l'application. Acteur abstrait qui généralise les utilisateurs concrets.
- **Rôle :** Permet de définir les fonctionnalités communes à tous les utilisateurs sans duplication.
- **Nécessité métier :** Toutes les fonctionnalités de base (authentification, consultation, etc.) sont accessibles à tous les utilisateurs, quel que soit leur type d'abonnement.

**Justification de la généralisation :**
- **Utilisateur Gratuit** : Accès limité (3 vidéos/jour, exercices débutant uniquement)
- **Utilisateur Basic** : Accès étendu (vidéos illimitées, exercices débutant/intermédiaire)
- **Utilisateur Premium** : Accès complet (toutes les vidéos, tous les exercices, coaching, nutrition)
- **Administrateur** : Gestion complète du système

**Pourquoi cette structure ?**
- Évite la duplication de cas d'utilisation communs
- Clarifie les différences entre types d'utilisateurs
- Respecte le principe DRY (Don't Repeat Yourself) en UML

---

### 2. **Utilisateur Gratuit** - Acteur spécialisé

**Pourquoi cet acteur ?**
- **Raison principale :** Représente les utilisateurs sans abonnement payant. Modèle freemium.
- **Rôle :** Définit les limitations spécifiques (3 vidéos/jour, exercices débutant uniquement).
- **Nécessité métier :** Permet de convertir les utilisateurs gratuits en utilisateurs payants en leur montrant la valeur de l'application.

**Fonctionnalités accessibles :**
- Authentification et profil (comme tous les utilisateurs)
- Consultation limitée des vidéos (3/jour)
- Exercices niveau débutant uniquement
- Consultation des abonnements (pour encourager la conversion)
- Notifications et feedbacks

**Fonctionnalités non accessibles :**
- Coaching personnalisé (réservé Premium)
- Nutrition avancée (réservé Premium)
- Vidéos illimitées (limite de 3/jour)
- Exercices avancés (niveau débutant uniquement)

**Justification métier :**
- Modèle freemium : accès gratuit limité pour encourager l'achat d'abonnement
- Permet de tester l'application avant de payer
- Crée une base d'utilisateurs large

---

### 3. **Utilisateur Basic** - Acteur spécialisé

**Pourquoi cet acteur ?**
- **Raison principale :** Représente les utilisateurs avec abonnement Basic. Niveau intermédiaire entre Gratuit et Premium.
- **Rôle :** Offre un accès étendu sans les fonctionnalités Premium.
- **Nécessité métier :** Crée un niveau d'abonnement intermédiaire pour maximiser les revenus.

**Fonctionnalités accessibles :**
- Toutes les fonctionnalités de base
- Vidéos illimitées (pas de limite de 3/jour)
- Exercices débutant et intermédiaire
- Pas de coaching personnalisé
- Pas de nutrition avancée

**Justification métier :**
- Offre un compromis entre gratuit et Premium
- Permet de monétiser les utilisateurs qui ne veulent pas payer le Premium
- Crée une progression naturelle : Gratuit → Basic → Premium

---

### 4. **Utilisateur Premium** - Acteur spécialisé

**Pourquoi cet acteur ?**
- **Raison principale :** Représente les utilisateurs avec abonnement Premium. Accès complet à toutes les fonctionnalités.
- **Rôle :** Définit les fonctionnalités exclusives Premium (coaching, nutrition avancée).
- **Nécessité métier :** Justifie le prix plus élevé de l'abonnement Premium.

**Fonctionnalités accessibles :**
- Toutes les fonctionnalités de base et Basic
- Coaching personnalisé (sessions, objectifs, plans d'entraînement)
- Nutrition avancée (analyse de repas via API Edamam, plans nutritionnels)
- Accès à toutes les vidéos exclusives Premium

**Justification métier :**
- Fonctionnalités différenciantes qui justifient le prix Premium
- Valeur ajoutée claire : coaching + nutrition = résultats meilleurs
- Crée une incitation forte à passer au Premium

---

### 5. **Administrateur** - Acteur spécialisé

**Pourquoi cet acteur ?**
- **Raison principale :** Représente les administrateurs qui gèrent le système. Accès complet à toutes les fonctionnalités de gestion.
- **Rôle :** Définit les fonctionnalités de gestion (CRUD sur toutes les entités, statistiques, modération).
- **Nécessité métier :** Permet de gérer le contenu, les utilisateurs, et de surveiller le système.

**Fonctionnalités accessibles :**
- Toutes les fonctionnalités utilisateur (peut utiliser l'application comme un utilisateur)
- Gestion complète des utilisateurs (CRUD)
- Gestion complète du contenu (vidéos, exercices)
- Gestion des abonnements
- Gestion des notifications globales
- Modération des avis
- Consultation des statistiques admin

**Justification métier :**
- Nécessaire pour maintenir et faire évoluer l'application
- Permet de gérer le contenu sans accès direct à la base de données
- Supporte la modération et la sécurité

---

### 6. **Système** - Acteur technique

**Pourquoi cet acteur ?**
- **Raison principale :** Représente les processus automatiques du système (notifications, envoi de codes).
- **Rôle :** Définit les actions automatiques qui ne nécessitent pas d'intervention utilisateur.
- **Nécessité métier :** Permet de modéliser les fonctionnalités asynchrones et automatiques.

**Fonctionnalités associées :**
- Envoi automatique de codes de vérification
- Envoi automatique de notifications d'abonnement
- Envoi automatique de notifications de progression

**Justification métier :**
- Clarifie que certaines actions sont automatiques
- Permet de distinguer les actions utilisateur des actions système
- Important pour la compréhension du flux de l'application

---

## 📦 Justification des Packages

### Package 1 : Authentification et Profil

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées à l'identité et au compte utilisateur.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent la gestion du compte utilisateur.
- **Nécessité métier :** Fonctionnalités essentielles pour toute application nécessitant une authentification.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **S'inscrire** | Fonctionnalité de base. Permet de créer un compte. Nécessaire pour utiliser l'application. |
| **Se connecter** | Fonctionnalité de base. Permet d'accéder à son compte. Nécessaire pour utiliser l'application. |
| **Se déconnecter** | Sécurité. Permet de fermer la session. Important pour la sécurité des comptes. |
| **Vérifier son email** | Sécurité. Vérifie que l'email est valide et appartient à l'utilisateur. Réduit les comptes frauduleux. |
| **Consulter son profil** | Information. Permet à l'utilisateur de voir ses informations. Fonctionnalité standard. |
| **Modifier son profil** | Personnalisation. Permet à l'utilisateur de mettre à jour ses informations. Important pour l'engagement. |
| **Consulter les statistiques** | Motivation. Affiche la progression (points, niveau, exercices complétés). Encourage l'utilisation. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **S'inscrire include "Envoyer code de vérification"** | **Toujours nécessaire** : Lors de l'inscription, un code de vérification doit toujours être envoyé. Relation include car c'est obligatoire. |
| **Vérifier son email include "Recevoir code de vérification"** | **Toujours nécessaire** : Pour vérifier l'email, l'utilisateur doit recevoir le code. Relation include car c'est obligatoire. |
| **Consulter les statistiques include "Calculer progression"** | **Toujours nécessaire** : Pour afficher les statistiques, la progression doit toujours être calculée. Relation include car c'est obligatoire. |

---

### Package 2 : Gestion des Vidéos

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées au contenu vidéo, qui est le contenu principal de l'application.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent les vidéos d'entraînement.
- **Nécessité métier :** Les vidéos sont le contenu principal de Moovly. Sans vidéos, pas d'application.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les vidéos** | Fonctionnalité de base. Permet de voir le catalogue de vidéos. Nécessaire pour choisir une vidéo. |
| **Consulter une vidéo** | Fonctionnalité principale. Permet de regarder une vidéo. C'est l'action principale de l'application. |
| **Ajouter aux favoris** | Personnalisation. Permet de sauvegarder les vidéos préférées. Améliore l'expérience utilisateur. |
| **Retirer des favoris** | Personnalisation. Permet de retirer une vidéo des favoris. Fonctionnalité complémentaire nécessaire. |
| **Noter une vidéo** | Feedback. Permet d'évaluer la qualité d'une vidéo. Aide les autres utilisateurs à choisir. |
| **Consulter les avis** | Information. Permet de voir les avis des autres utilisateurs. Aide à choisir une vidéo. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Consulter une vidéo include "Vérifier limite d'abonnement"** | **Toujours nécessaire** : Avant de permettre la consultation d'une vidéo, le système doit toujours vérifier si l'utilisateur a le droit (limite de 3/jour pour gratuit, illimité pour Basic/Premium). Relation include car c'est obligatoire. |

**Relations extend et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Consulter les avis extend "Noter une vidéo"** | **Conditionnel** : L'utilisateur peut consulter les avis sans noter, mais peut aussi noter après avoir consulté. Relation extend car c'est optionnel. |

**Justification métier :**
- Les vidéos sont le contenu principal de l'application
- La limitation pour les utilisateurs gratuits (3/jour) implémente le modèle freemium
- Les favoris et notes améliorent l'engagement utilisateur

---

### Package 3 : Gestion des Exercices

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées aux exercices, qui sont le deuxième type de contenu principal.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent les exercices et leur complétion.
- **Nécessité métier :** Les exercices supportent la gamification (points, niveaux) et permettent la progression structurée.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les exercices** | Fonctionnalité de base. Permet de voir le catalogue d'exercices. Nécessaire pour choisir un exercice. |
| **Consulter un exercice** | Information. Permet de voir les détails d'un exercice (description, niveau, points). Nécessaire avant de compléter. |
| **Compléter un exercice** | Fonctionnalité principale. Permet de marquer un exercice comme complété. Déclenche l'attribution de points et la mise à jour de la progression. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Compléter un exercice include "Vérifier niveau utilisateur"** | **Toujours nécessaire** : Avant de permettre la complétion, le système doit toujours vérifier que le niveau de l'utilisateur est suffisant. Les utilisateurs gratuits ne peuvent compléter que les exercices débutant. Relation include car c'est obligatoire. |
| **Compléter un exercice include "Attribuer points"** | **Toujours nécessaire** : Lors de la complétion, les points doivent toujours être attribués. C'est la base de la gamification. Relation include car c'est obligatoire. |
| **Compléter un exercice include "Mettre à jour progression"** | **Toujours nécessaire** : Après la complétion, la progression doit toujours être mise à jour (niveau, statistiques). Relation include car c'est obligatoire. |

**Relations extend et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Recevoir notification de progression extend "Compléter un exercice"** | **Conditionnel** : Une notification peut être envoyée après la complétion, mais ce n'est pas toujours le cas (préférences utilisateur, erreur d'envoi, etc.). Relation extend car c'est optionnel. |

**Justification métier :**
- Les exercices supportent la gamification (points, niveaux)
- La vérification du niveau implémente la progression structurée
- Les notifications de progression encouragent l'engagement

---

### Package 4 : Gestion des Abonnements

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées aux abonnements, qui sont le modèle économique de l'application.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent la gestion des abonnements.
- **Nécessité métier :** Les abonnements sont la source de revenus. Sans gestion des abonnements, pas de monétisation.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les abonnements** | Information. Permet de voir les plans d'abonnement disponibles. Nécessaire pour choisir un abonnement. |
| **Souscrire à un abonnement** | Fonctionnalité principale. Permet d'acheter un abonnement. C'est l'action qui génère les revenus. |
| **Consulter son abonnement actuel** | Information. Permet de voir les détails de son abonnement actif. Important pour la transparence. |
| **Renouveler un abonnement** | Fonctionnalité de rétention. Permet de prolonger un abonnement. Important pour maintenir les revenus récurrents. |
| **Annuler un abonnement** | Fonctionnalité de gestion. Permet d'annuler un abonnement. Nécessaire pour respecter les droits des utilisateurs. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Souscrire à un abonnement include "Vérifier paiement"** | **Toujours nécessaire** : Avant de valider un abonnement, le paiement doit toujours être vérifié. C'est une étape obligatoire pour la sécurité financière. Relation include car c'est obligatoire. |

**Relations extend et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Recevoir notification d'abonnement extend "Souscrire à un abonnement"** | **Conditionnel** : Une notification peut être envoyée après la souscription, mais ce n'est pas toujours le cas (erreur d'envoi, préférences utilisateur, etc.). Relation extend car c'est optionnel. |

**Justification métier :**
- Les abonnements sont la source de revenus
- La vérification du paiement est essentielle pour la sécurité
- Les notifications améliorent l'expérience utilisateur mais ne sont pas critiques

---

### Package 5 : Coaching Personnalisé (Premium uniquement)

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités Premium liées au coaching personnalisé. Fonctionnalité différenciante.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent le coaching (sessions, objectifs, plans).
- **Nécessité métier :** Justifie le prix Premium. Fonctionnalité exclusive qui crée de la valeur.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les sessions de coaching** | Information. Permet de voir l'historique des sessions. Nécessaire pour suivre le coaching. |
| **Créer une session de coaching** | Fonctionnalité principale. Permet de planifier une nouvelle session. C'est l'action principale du coaching. |
| **Modifier une session de coaching** | Gestion. Permet de mettre à jour une session planifiée. Important pour la flexibilité. |
| **Supprimer une session de coaching** | Gestion. Permet d'annuler une session. Nécessaire pour la gestion. |
| **Compléter une session** | Fonctionnalité principale. Permet de marquer une session comme complétée. Important pour le suivi. |
| **Consulter les objectifs de coaching** | Information. Permet de voir les objectifs définis. Nécessaire pour suivre la progression. |
| **Créer un objectif de coaching** | Fonctionnalité principale. Permet de définir un nouvel objectif. C'est la base du coaching. |
| **Consulter le plan d'entraînement** | Information. Permet de voir le plan d'entraînement personnalisé. Nécessaire pour suivre le programme. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Tous les cas include "Vérifier abonnement Premium"** | **Toujours nécessaire** : Toutes les fonctionnalités de coaching sont réservées aux utilisateurs Premium. Le système doit toujours vérifier l'abonnement avant d'autoriser l'accès. Relation include car c'est obligatoire. |

**Justification métier :**
- Fonctionnalité différenciante Premium
- Justifie le prix plus élevé de l'abonnement Premium
- Améliore les résultats utilisateurs (coaching personnalisé = meilleurs résultats)

---

### Package 6 : Nutrition Avancée (Premium uniquement)

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités Premium liées à la nutrition avancée. Fonctionnalité différenciante.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent la nutrition (analyse, plans, historique).
- **Nécessité métier :** Complète l'offre Premium. Nutrition + Fitness = résultats optimaux.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les plans nutritionnels** | Information. Permet de voir les plans nutritionnels créés. Nécessaire pour suivre la nutrition. |
| **Analyser un repas** | Fonctionnalité principale. Permet d'analyser un repas via l'API Edamam. C'est la fonctionnalité clé de la nutrition avancée. |
| **Consulter l'historique des analyses** | Information. Permet de voir l'historique des analyses de repas. Important pour le suivi nutritionnel. |
| **Générer un plan nutritionnel hebdomadaire** | Fonctionnalité principale. Permet de créer un plan nutritionnel personnalisé. C'est la valeur ajoutée Premium. |

**Relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Tous les cas include "Vérifier abonnement Premium"** | **Toujours nécessaire** : Toutes les fonctionnalités de nutrition avancée sont réservées aux utilisateurs Premium. Le système doit toujours vérifier l'abonnement avant d'autoriser l'accès. Relation include car c'est obligatoire. |
| **Analyser un repas include "Appeler API Edamam"** | **Toujours nécessaire** : Pour analyser un repas, l'API Edamam doit toujours être appelée. C'est la seule façon d'obtenir les informations nutritionnelles. Relation include car c'est obligatoire. |

**Justification métier :**
- Fonctionnalité différenciante Premium
- Complète l'offre fitness avec la nutrition
- Analyse automatique via API Edamam = valeur ajoutée claire
- Nutrition + Fitness = résultats optimaux

---

### Package 7 : Notifications

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées aux notifications. Communication avec les utilisateurs.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent la gestion des notifications.
- **Nécessité métier :** Les notifications améliorent l'engagement et la rétention.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les notifications** | Fonctionnalité de base. Permet de voir les notifications reçues. Nécessaire pour être informé. |
| **Marquer une notification comme lue** | Gestion. Permet de marquer une notification comme lue. Important pour le suivi. |
| **Marquer toutes les notifications comme lues** | Gestion. Permet de marquer toutes les notifications comme lues d'un coup. Améliore l'expérience utilisateur. |
| **Configurer les préférences de notifications** | Personnalisation. Permet de choisir quelles notifications recevoir. Respect du RGPD et amélioration de l'expérience. |

**Justification métier :**
- Les notifications améliorent l'engagement (rappels, encouragements)
- Les préférences respectent le RGPD (consentement utilisateur)
- Les notifications ciblées sont plus efficaces

---

### Package 8 : Avis et Feedbacks

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités liées aux avis et feedbacks. Amélioration continue.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent les retours utilisateurs.
- **Nécessité métier :** Les avis aident à améliorer l'application et guident les autres utilisateurs.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Consulter les avis** | Information. Permet de voir les avis des autres utilisateurs. Aide à choisir du contenu. |
| **Publier un avis** | Feedback. Permet de donner son avis sur l'application. Important pour l'amélioration continue. |
| **Supprimer son avis** | Gestion. Permet de supprimer son propre avis. Nécessaire pour la gestion personnelle. |

**Justification métier :**
- Les avis aident à améliorer l'application (feedback utilisateurs)
- Les avis guident les autres utilisateurs (qualité du contenu)
- Fonctionnalité standard des applications modernes

---

### Package 9 : Administration

**Pourquoi ce package ?**
- **Raison principale :** Regroupe toutes les fonctionnalités de gestion réservées aux administrateurs.
- **Cohésion fonctionnelle :** Tous les cas d'utilisation concernent la gestion du système.
- **Nécessité métier :** Permet de maintenir et faire évoluer l'application sans accès direct à la base de données.

**Cas d'utilisation inclus et leur justification :**

| Cas d'utilisation | Justification |
|-------------------|---------------|
| **Gérer les utilisateurs** | Gestion. Permet de gérer tous les utilisateurs (CRUD). Nécessaire pour la modération et le support. |
| **Gérer les vidéos** | Gestion. Permet de gérer le contenu vidéo (CRUD). Nécessaire pour maintenir le catalogue. |
| **Gérer les exercices** | Gestion. Permet de gérer le catalogue d'exercices (CRUD). Nécessaire pour maintenir le contenu. |
| **Gérer les abonnements** | Gestion. Permet de gérer les plans d'abonnement (CRUD). Nécessaire pour ajuster les offres commerciales. |
| **Gérer les notifications globales** | Communication. Permet d'envoyer des notifications à tous les utilisateurs ou à des groupes. Important pour la communication. |
| **Consulter les statistiques admin** | Analyse. Permet de voir les statistiques du système. Nécessaire pour prendre des décisions stratégiques. |
| **Gérer les avis** | Modération. Permet de modérer les avis (consulter, supprimer). Nécessaire pour maintenir la qualité. |

**Relations de généralisation et leur justification :**

| Relation | Justification |
|----------|---------------|
| **"Gérer les X" généralise "Créer X", "Modifier X", "Supprimer X"** | **Abstraction** : "Gérer les X" est un cas d'utilisation abstrait qui généralise les opérations CRUD concrètes. Cela évite la duplication et clarifie la structure. Relation de généralisation car "Gérer" est plus général que les opérations spécifiques. |

**Justification métier :**
- Permet de gérer le système sans accès direct à la base de données
- Supporte la modération et la sécurité
- Permet de prendre des décisions basées sur les statistiques

---

## 🔗 Justification des Relations

### Relations d'inclusion (<<include>>)

**Pourquoi utiliser <<include>> ?**
- **Définition UML :** Une relation `<<include>>` signifie que le cas d'utilisation inclus est **toujours exécuté** avant le cas d'utilisation principal.
- **Justification :** Utilisé pour les étapes obligatoires qui doivent toujours se produire.

**Exemples de relations include et leur justification :**

| Relation | Justification |
|----------|---------------|
| **S'inscrire include "Envoyer code de vérification"** | **Obligatoire** : Lors de l'inscription, un code de vérification doit toujours être envoyé. C'est une étape obligatoire pour la sécurité. |
| **Vérifier son email include "Recevoir code de vérification"** | **Obligatoire** : Pour vérifier l'email, l'utilisateur doit toujours recevoir le code. C'est une étape obligatoire. |
| **Consulter une vidéo include "Vérifier limite d'abonnement"** | **Obligatoire** : Avant de permettre la consultation, le système doit toujours vérifier les droits d'accès. C'est une étape obligatoire pour la sécurité et le modèle économique. |
| **Compléter un exercice include "Vérifier niveau utilisateur"** | **Obligatoire** : Avant de permettre la complétion, le système doit toujours vérifier que le niveau est suffisant. C'est une étape obligatoire pour la progression structurée. |
| **Compléter un exercice include "Attribuer points"** | **Obligatoire** : Lors de la complétion, les points doivent toujours être attribués. C'est la base de la gamification. |
| **Souscrire à un abonnement include "Vérifier paiement"** | **Obligatoire** : Avant de valider un abonnement, le paiement doit toujours être vérifié. C'est une étape obligatoire pour la sécurité financière. |
| **Tous les cas Premium include "Vérifier abonnement Premium"** | **Obligatoire** : Avant d'autoriser l'accès aux fonctionnalités Premium, le système doit toujours vérifier l'abonnement. C'est une étape obligatoire pour la sécurité et le modèle économique. |

**Règle générale :**
- Utiliser `<<include>>` pour les **vérifications obligatoires** (sécurité, droits d'accès, validations)
- Utiliser `<<include>>` pour les **étapes obligatoires** (envoi de code, attribution de points, calculs)

---

### Relations d'extension (<<extend>>)

**Pourquoi utiliser <<extend>> ?**
- **Définition UML :** Une relation `<<extend>>` signifie que le cas d'utilisation étendu est **exécuté conditionnellement** après le cas d'utilisation principal.
- **Justification :** Utilisé pour les actions optionnelles qui peuvent se produire dans certaines conditions.

**Exemples de relations extend et leur justification :**

| Relation | Justification |
|----------|---------------|
| **Recevoir notification d'abonnement extend "Souscrire à un abonnement"** | **Conditionnel** : Une notification peut être envoyée après la souscription, mais ce n'est pas toujours le cas (erreur d'envoi, préférences utilisateur désactivées, etc.). Relation extend car c'est optionnel. |
| **Consulter les avis extend "Noter une vidéo"** | **Conditionnel** : L'utilisateur peut consulter les avis sans noter, mais peut aussi noter après avoir consulté. Relation extend car c'est optionnel. |
| **Recevoir notification de progression extend "Compléter un exercice"** | **Conditionnel** : Une notification peut être envoyée après la complétion, mais ce n'est pas toujours le cas (préférences utilisateur, erreur d'envoi, etc.). Relation extend car c'est optionnel. |

**Règle générale :**
- Utiliser `<<extend>>` pour les **actions optionnelles** (notifications, actions secondaires)
- Utiliser `<<extend>>` pour les **fonctionnalités conditionnelles** (peuvent ne pas se produire)

---

### Relations de généralisation

**Pourquoi utiliser la généralisation ?**
- **Définition UML :** Une relation de généralisation signifie qu'un élément est une **spécialisation** d'un autre élément plus général.
- **Justification :** Utilisé pour éviter la duplication et clarifier la hiérarchie.

**Exemples de généralisation et leur justification :**

#### Généralisation entre acteurs

| Relation | Justification |
|----------|---------------|
| **Utilisateur Gratuit généralise Utilisateur** | **Spécialisation** : Utilisateur Gratuit est un type spécifique d'utilisateur avec des limitations. Évite la duplication des fonctionnalités communes. |
| **Utilisateur Basic généralise Utilisateur** | **Spécialisation** : Utilisateur Basic est un type spécifique d'utilisateur avec des droits étendus. Évite la duplication. |
| **Utilisateur Premium généralise Utilisateur** | **Spécialisation** : Utilisateur Premium est un type spécifique d'utilisateur avec des droits complets. Évite la duplication. |
| **Administrateur généralise Utilisateur** | **Spécialisation** : Administrateur est un type spécifique d'utilisateur avec des droits de gestion. Évite la duplication. |

**Justification :**
- Tous les types d'utilisateurs partagent les fonctionnalités de base (authentification, consultation)
- La généralisation évite de dupliquer ces fonctionnalités dans chaque diagramme
- Clarifie la hiérarchie : Utilisateur (général) → Types spécifiques (spécialisés)

#### Généralisation entre cas d'utilisation

| Relation | Justification |
|----------|---------------|
| **"Gérer les utilisateurs" généralise "Créer utilisateur", "Modifier utilisateur", "Supprimer utilisateur"** | **Abstraction** : "Gérer les utilisateurs" est un cas d'utilisation abstrait qui généralise les opérations CRUD concrètes. Évite la duplication et clarifie la structure. |
| **"Gérer les vidéos" généralise "Créer vidéo", "Modifier vidéo", "Supprimer vidéo"** | **Abstraction** : "Gérer les vidéos" est un cas d'utilisation abstrait qui généralise les opérations CRUD concrètes. |

**Justification :**
- Les opérations CRUD (Créer, Modifier, Supprimer) sont des spécialisations de "Gérer"
- La généralisation évite la duplication et clarifie la structure
- Permet de montrer que "Gérer" englobe toutes les opérations de gestion

---

## 📊 Résumé des Justifications

### Acteurs (6 acteurs)

| Acteur | Justification principale |
|--------|------------------------|
| **Utilisateur** | Acteur principal qui généralise tous les types d'utilisateurs |
| **Utilisateur Gratuit** | Modèle freemium, accès limité pour encourager l'achat |
| **Utilisateur Basic** | Niveau intermédiaire, compromis entre gratuit et Premium |
| **Utilisateur Premium** | Accès complet, justifie le prix Premium |
| **Administrateur** | Gestion complète du système |
| **Système** | Actions automatiques (notifications, envoi de codes) |

### Packages (9 packages)

| Package | Justification principale |
|---------|------------------------|
| **Authentification et Profil** | Fonctionnalités essentielles pour toute application nécessitant une authentification |
| **Gestion des Vidéos** | Contenu principal de l'application |
| **Gestion des Exercices** | Deuxième type de contenu, supporte la gamification |
| **Gestion des Abonnements** | Modèle économique, source de revenus |
| **Coaching Personnalisé** | Fonctionnalité différenciante Premium |
| **Nutrition Avancée** | Fonctionnalité différenciante Premium, complète l'offre |
| **Notifications** | Améliore l'engagement et la rétention |
| **Avis et Feedbacks** | Amélioration continue, guide les utilisateurs |
| **Administration** | Gestion du système sans accès direct à la base de données |

### Relations

**Relations Include (<<include>>) :**
- Utilisées pour les **vérifications obligatoires** (sécurité, droits d'accès)
- Utilisées pour les **étapes obligatoires** (envoi de code, attribution de points)

**Relations Extend (<<extend>>) :**
- Utilisées pour les **actions optionnelles** (notifications, actions secondaires)
- Utilisées pour les **fonctionnalités conditionnelles**

**Relations de généralisation :**
- Utilisées pour **éviter la duplication** entre acteurs
- Utilisées pour **clarifier la hiérarchie** entre cas d'utilisation

---

## 🎯 Conclusion

**Chaque élément du diagramme de cas d'utilisation a été choisi pour :**
1. **Répondre à un besoin métier** spécifique
2. **Implémenter une fonctionnalité** de l'application
3. **Supporter le modèle économique** (freemium, Premium)
4. **Améliorer l'expérience utilisateur** (personnalisation, engagement)
5. **Respecter les bonnes pratiques UML** (include, extend, généralisation)

**Le diagramme de cas d'utilisation reflète fidèlement les fonctionnalités réelles de l'application Moovly et leur organisation logique.**

---

**Date de création :** 2025-01-XX  
**Version :** 1.0  
**Statut :** ✅ Documentation complète

