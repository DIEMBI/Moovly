# Justification du Diagramme de Classes - Moovly

## 📋 Vue d'ensemble

Ce document explique en détail pourquoi chaque classe, attribut et opération (méthode) a été incluse dans le diagramme de classes de l'application Moovly.

---

## 🎯 Justification des Classes

### 1. **User** - Classe centrale

**Pourquoi cette classe ?**
- **Raison principale :** User est la classe centrale de l'application. Tous les autres éléments du système sont liés à un utilisateur.
- **Rôle :** Représente tous les types d'utilisateurs (Gratuit, Basic, Premium, Admin) avec leurs droits d'accès différents.
- **Nécessité métier :** Sans User, il n'y a pas d'application. Toutes les fonctionnalités (vidéos, exercices, coaching, nutrition) nécessitent un utilisateur authentifié.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Nécessaire pour toutes les relations avec les autres classes. Clé primaire de la table. |
| `email` | `string` | **Authentification** : Utilisé pour l'inscription, la connexion et la récupération de compte. Identifiant unique. |
| `username` | `string` | **Identification** : Nom d'utilisateur affiché dans l'application. Permet l'authentification alternative. |
| `level` | `string` | **Gamification** : Niveau de progression (beginner, intermediate, advanced, elite, legend). Détermine quels exercices l'utilisateur peut compléter. |
| `points` | `integer` | **Gamification** : Points accumulés par la complétion d'exercices. Utilisé pour calculer le niveau et motiver l'utilisateur. |
| `role` | `string` | **Sécurité** : Détermine les droits d'accès (user, admin). Permet de différencier les administrateurs des utilisateurs normaux. |
| `status` | `string` | **Gestion** : Statut du compte (actif, inactif, suspendu). Permet de désactiver des comptes sans les supprimer. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `isAdmin()` | `boolean` | **Sécurité** : Vérifie si l'utilisateur est administrateur. Utilisé dans les middlewares pour protéger les routes admin. |
| `hasActiveSubscription()` | `boolean` | **Abonnement** : Vérifie si l'utilisateur a un abonnement actif (Basic ou Premium). Détermine l'accès aux fonctionnalités payantes. |
| `hasPremiumSubscription()` | `boolean` | **Abonnement Premium** : Vérifie spécifiquement l'abonnement Premium. Nécessaire pour accéder au coaching et à la nutrition avancée. |
| `isFreeUser()` | `boolean` | **Type d'utilisateur** : Identifie les utilisateurs gratuits. Utilisé pour appliquer les limitations (3 vidéos/jour, exercices débutants uniquement). |
| `canWatchVideo()` | `boolean` | **Limitation vidéos** : Vérifie si l'utilisateur gratuit peut voir une vidéo (limite de 3/jour). Logique métier essentielle pour le modèle freemium. |
| `canCompleteExerciseLevel(level)` | `boolean` | **Gamification** : Vérifie si l'utilisateur peut compléter un exercice selon son niveau. Empêche les utilisateurs de sauter des niveaux. |
| `canAccessPersonalizedCoaching()` | `boolean` | **Accès Premium** : Vérifie l'accès au coaching personnalisé. Réservé aux utilisateurs Premium uniquement. |
| `canAccessAdvancedNutrition()` | `boolean` | **Accès Premium** : Vérifie l'accès à la nutrition avancée. Réservé aux utilisateurs Premium uniquement. |

**Pourquoi ces méthodes sont essentielles :**
- Elles encapsulent la **logique métier** de vérification des droits d'accès
- Elles évitent la duplication de code dans les contrôleurs
- Elles rendent le code plus **maintenable** et **testable**
- Elles respectent le principe **DRY** (Don't Repeat Yourself)

---

### 2. **UserSubscription** - Gestion des abonnements

**Pourquoi cette classe ?**
- **Raison principale :** Gère les abonnements actifs des utilisateurs. Table pivot entre User et Subscription.
- **Rôle :** Stocke l'historique des abonnements avec dates de début/fin et statut.
- **Nécessité métier :** Permet de suivre les abonnements, gérer les renouvellements et vérifier l'accès aux fonctionnalités Premium.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Permet de lier l'abonnement à un utilisateur. |
| `subscription_id` | `integer` | **Relation Subscription** : Clé étrangère vers Subscription. Définit le type d'abonnement (Gratuit, Basic, Premium). |
| `start_date` | `date` | **Gestion temporelle** : Date de début de l'abonnement. Utilisé pour calculer la date d'expiration. |
| `end_date` | `date` | **Gestion temporelle** : Date de fin de l'abonnement. Utilisé pour vérifier si l'abonnement est encore actif. |
| `status` | `string` | **Statut** : Statut de l'abonnement (Actif, Expiré, Annulé). Permet de gérer les abonnements sans les supprimer. |
| `auto_renew` | `boolean` | **Renouvellement** : Indique si l'abonnement se renouvelle automatiquement. Fonctionnalité importante pour la rétention. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `isActive()` | `boolean` | **Vérification** : Vérifie si l'abonnement est actif (statut = "Actif" et end_date >= aujourd'hui). Utilisé partout pour vérifier l'accès Premium. |

**Pourquoi cette classe est essentielle :**
- Permet de gérer plusieurs abonnements par utilisateur (historique)
- Facilite la vérification des droits d'accès Premium
- Supporte le renouvellement automatique

---

### 3. **Subscription** - Types d'abonnements

**Pourquoi cette classe ?**
- **Raison principale :** Définit les différents plans d'abonnement disponibles (Gratuit, Basic, Premium).
- **Rôle :** Catalogue des abonnements avec prix, durée et fonctionnalités.
- **Nécessité métier :** Permet de gérer les offres commerciales sans modifier le code.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `name` | `string` | **Identification** : Nom de l'abonnement (Gratuit, Basic, Premium). Affiché à l'utilisateur. |
| `description` | `string` | **Marketing** : Description des fonctionnalités incluses. Aide l'utilisateur à choisir son abonnement. |
| `price` | `decimal` | **Commercial** : Prix de l'abonnement. Nécessaire pour l'affichage et le paiement. |
| `duration_days` | `integer` | **Durée** : Durée de l'abonnement en jours. Utilisé pour calculer la date d'expiration. |
| `features` | `json` | **Fonctionnalités** : Liste des fonctionnalités incluses (JSON). Permet une gestion flexible sans modifier le schéma. |
| `is_active` | `boolean` | **Gestion** : Indique si l'abonnement est disponible à la vente. Permet de désactiver temporairement un plan. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `isActive()` | `boolean` | **Vérification** : Vérifie si l'abonnement est disponible. Utilisé pour filtrer les abonnements affichés. |

**Pourquoi cette classe est essentielle :**
- Séparation des données commerciales (prix, fonctionnalités) de la logique métier
- Permet de modifier les offres sans toucher au code
- Facilite l'ajout de nouveaux plans d'abonnement

---

### 4. **UserNotificationPreference** - Préférences de notifications

**Pourquoi cette classe ?**
- **Raison principale :** Permet à chaque utilisateur de personnaliser les notifications qu'il souhaite recevoir.
- **Rôle :** Stocke les préférences de notifications (email, push) pour chaque utilisateur.
- **Nécessité métier :** Respect du RGPD et amélioration de l'expérience utilisateur (pas de spam).

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Relation One-to-One (un utilisateur = une préférence). |
| `email_enabled` | `boolean` | **Email** : Active/désactive les notifications par email. Respect des préférences utilisateur. |
| `push_enabled` | `boolean` | **Push** : Active/désactive les notifications push. Important pour les applications mobiles. |

**Pourquoi cette classe est essentielle :**
- Respect du RGPD (consentement utilisateur)
- Améliore l'engagement (notifications pertinentes)
- Réduit le taux de désabonnement

---

### 5. **UserVideoView** - Historique des vues

**Pourquoi cette classe ?**
- **Raison principale :** Enregistre chaque visualisation de vidéo pour limiter l'accès gratuit (3 vidéos/jour).
- **Rôle :** Trace l'historique des vidéos vues par chaque utilisateur.
- **Nécessité métier :** Implémente le modèle freemium (limitation pour les utilisateurs gratuits).

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Permet de compter les vues par utilisateur. |
| `video_id` | `integer` | **Relation Video** : Clé étrangère vers Video. Identifie la vidéo vue. |
| `viewed_at` | `datetime` | **Temporalité** : Date et heure de la visualisation. Utilisé pour compter les vues du jour (limite de 3/jour pour gratuit). |

**Pourquoi cette classe est essentielle :**
- Implémente la limitation des vidéos gratuites (3/jour)
- Permet de générer des statistiques de visualisation
- Supporte le modèle économique freemium

---

### 6. **UserVideoFavorite** - Favoris vidéos

**Pourquoi cette classe ?**
- **Raison principale :** Permet aux utilisateurs de sauvegarder leurs vidéos préférées pour un accès rapide.
- **Rôle :** Table pivot pour la relation Many-to-Many entre User et Video (favoris).
- **Nécessité métier :** Améliore l'expérience utilisateur (accès rapide aux contenus préférés).

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. |
| `video_id` | `integer` | **Relation Video** : Clé étrangère vers Video. |

**Pourquoi cette classe est essentielle :**
- Fonctionnalité standard des applications de contenu
- Améliore la rétention (utilisateurs reviennent sur leurs favoris)
- Simple à implémenter (table pivot)

---

### 7. **UserExercise** - Exercices complétés

**Pourquoi cette classe ?**
- **Raison principale :** Table pivot pour la relation Many-to-Many entre User et Exercise. Enregistre les exercices complétés.
- **Rôle :** Stocke l'historique des exercices complétés avec les points gagnés.
- **Nécessité métier :** Permet la gamification (points, progression) et le suivi des performances.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. |
| `exercise_id` | `integer` | **Relation Exercise** : Clé étrangère vers Exercise. |
| `completed_at` | `date` | **Temporalité** : Date de complétion. Permet de suivre l'historique et la progression dans le temps. |
| `points_earned` | `integer` | **Gamification** : Points gagnés lors de la complétion. Utilisé pour calculer le total de points de l'utilisateur. |

**Pourquoi cette classe est essentielle :**
- Implémente la relation Many-to-Many User ↔ Exercise
- Supporte la gamification (points, progression)
- Permet de suivre les performances et l'historique

---

### 8. **Video** - Vidéos d'entraînement

**Pourquoi cette classe ?**
- **Raison principale :** Représente le contenu vidéo principal de l'application (vidéos d'entraînement).
- **Rôle :** Stocke les métadonnées des vidéos (titre, instructeur, catégorie, URL YouTube).
- **Nécessité métier :** Contenu principal de l'application. Sans vidéos, pas d'application.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `title` | `string` | **Identification** : Titre de la vidéo. Affiché à l'utilisateur pour identifier le contenu. |
| `instructor` | `string` | **Métadonnées** : Nom de l'instructeur. Permet de filtrer par instructeur. |
| `category` | `string` | **Classification** : Catégorie (cardio, musculation, yoga, etc.). Permet de filtrer et organiser le contenu. |
| `youtube_url` | `string` | **Contenu** : URL de la vidéo YouTube. Le contenu vidéo est hébergé sur YouTube (pas de stockage local). |
| `status` | `string` | **Gestion** : Statut (publiée, brouillon, archivée). Permet de gérer la publication sans supprimer. |
| `is_exclusive` | `boolean` | **Abonnement** : Indique si la vidéo est exclusive Premium. Implémente la différenciation des abonnements. |
| `views` | `integer` | **Statistiques** : Nombre total de vues. Utilisé pour les statistiques et le classement des vidéos populaires. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `getAverageRatingAttribute()` | `float` | **Statistiques** : Calcule la note moyenne des avis. Accessor Laravel qui calcule dynamiquement la moyenne. Utilisé pour afficher la qualité de la vidéo. |
| `hasUserRating(userId)` | `boolean` | **Logique métier** : Vérifie si un utilisateur a déjà noté cette vidéo. Empêche les doubles notations. |

**Pourquoi cette classe est essentielle :**
- Contenu principal de l'application
- Supporte le modèle freemium (vidéos exclusives Premium)
- Permet les statistiques et le classement

---

### 9. **VideoRating** - Avis sur les vidéos

**Pourquoi cette classe ?**
- **Raison principale :** Permet aux utilisateurs d'évaluer les vidéos (notes et commentaires).
- **Rôle :** Stocke les avis des utilisateurs sur les vidéos.
- **Nécessité métier :** Améliore la qualité du contenu (feedback utilisateurs) et aide les autres utilisateurs à choisir.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Identifie qui a donné l'avis. |
| `video_id` | `integer` | **Relation Video** : Clé étrangère vers Video. Identifie la vidéo notée. |
| `rating` | `integer` | **Note** : Note de 1 à 5 étoiles. Permet de calculer la moyenne et de classer les vidéos. |
| `comment` | `string` | **Commentaire** : Commentaire optionnel. Permet un feedback détaillé. |

**Pourquoi cette classe est essentielle :**
- Améliore la qualité du contenu (feedback)
- Aide les utilisateurs à choisir (avis communautaire)
- Fonctionnalité standard des applications de contenu

---

### 10. **Exercise** - Exercices disponibles

**Pourquoi cette classe ?**
- **Raison principale :** Représente le catalogue d'exercices disponibles dans l'application.
- **Rôle :** Stocke les informations des exercices (titre, description, niveau, catégorie, points).
- **Nécessité métier :** Deuxième type de contenu principal (avec les vidéos). Supporte la gamification.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `title` | `string` | **Identification** : Titre de l'exercice. Affiché à l'utilisateur. |
| `description` | `string` | **Information** : Description détaillée de l'exercice. Aide l'utilisateur à comprendre l'exercice. |
| `level` | `string` | **Gamification** : Niveau de difficulté (beginner, intermediate, advanced, elite, legend). Détermine quels utilisateurs peuvent compléter l'exercice. |
| `category` | `string` | **Classification** : Catégorie (cardio, musculation, yoga, etc.). Permet de filtrer et organiser. |
| `location` | `string` | **Pratique** : Lieu d'exécution (home, gym, outdoor). Aide l'utilisateur à choisir selon son contexte. |
| `points_reward` | `integer` | **Gamification** : Points gagnés lors de la complétion. Motive l'utilisateur et implémente la progression. |

**Pourquoi cette classe est essentielle :**
- Deuxième type de contenu principal
- Supporte la gamification (niveaux, points)
- Permet la progression structurée

---

### 11. **CoachingSession** - Sessions de coaching (Premium)

**Pourquoi cette classe ?**
- **Raison principale :** Gère les sessions de coaching personnalisé réservées aux utilisateurs Premium.
- **Rôle :** Planifie et suit les sessions de coaching avec objectifs et progression.
- **Nécessité métier :** Fonctionnalité différenciante Premium. Justifie l'abonnement payant.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque session appartient à un utilisateur Premium. |
| `title` | `string` | **Identification** : Titre de la session. Permet d'identifier et organiser les sessions. |
| `type` | `string` | **Classification** : Type de session (consultation, suivi, etc.). Permet de catégoriser. |
| `status` | `string` | **Gestion** : Statut (scheduled, in_progress, completed, cancelled). Permet de suivre l'état de la session. |
| `scheduled_at` | `datetime` | **Planning** : Date et heure planifiées. Permet de planifier les sessions à l'avance. |
| `goals` | `json` | **Objectifs** : Objectifs de la session (JSON). Structure flexible pour stocker plusieurs objectifs. |
| `progress` | `json` | **Progression** : Progression enregistrée (JSON). Structure flexible pour stocker les données de progression. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `scopeScheduled(query)` | `QueryBuilder` | **Filtrage** : Scope Laravel pour filtrer les sessions planifiées. Permet des requêtes optimisées. |
| `scopeCompleted(query)` | `QueryBuilder` | **Filtrage** : Scope Laravel pour filtrer les sessions complétées. Utilisé pour l'historique. |

**Pourquoi cette classe est essentielle :**
- Fonctionnalité Premium différenciante
- Justifie l'abonnement payant
- Améliore l'engagement (coaching personnalisé)

---

### 12. **CoachingGoal** - Objectifs de coaching (Premium)

**Pourquoi cette classe ?**
- **Raison principale :** Définit des objectifs mesurables pour les utilisateurs Premium.
- **Rôle :** Suit la progression vers des objectifs spécifiques (perte de poids, gain de masse, etc.).
- **Nécessité métier :** Motive l'utilisateur Premium avec des objectifs clairs et mesurables.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque objectif appartient à un utilisateur Premium. |
| `title` | `string` | **Identification** : Titre de l'objectif. Permet d'identifier l'objectif. |
| `target` | `decimal` | **Valeur cible** : Valeur à atteindre (ex: 70 kg, 10 km). Permet de mesurer la progression. |
| `current` | `decimal` | **Valeur actuelle** : Valeur actuelle (ex: 75 kg, 5 km). Utilisé pour calculer la progression. |
| `deadline` | `date` | **Échéance** : Date limite pour atteindre l'objectif. Crée une urgence et motive l'utilisateur. |
| `status` | `string` | **Statut** : Statut (in_progress, completed, cancelled). Permet de suivre l'état de l'objectif. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `getProgressPercentageAttribute()` | `float` | **Calcul** : Calcule le pourcentage de progression (current / target * 100). Accessor Laravel pour afficher la progression visuellement. |
| `isCompleted()` | `boolean` | **Vérification** : Vérifie si l'objectif est atteint (current >= target). Utilisé pour déclencher des notifications de succès. |

**Pourquoi cette classe est essentielle :**
- Motive l'utilisateur Premium avec des objectifs clairs
- Permet un suivi mesurable de la progression
- Améliore l'engagement (objectifs SMART)

---

### 13. **WorkoutPlan** - Plans d'entraînement (Premium)

**Pourquoi cette classe ?**
- **Raison principale :** Gère les plans d'entraînement personnalisés sur plusieurs semaines pour les utilisateurs Premium.
- **Rôle :** Structure les entraînements avec un planning hebdomadaire et des exercices spécifiques.
- **Nécessité métier :** Fonctionnalité Premium différenciante. Offre un programme structuré.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque plan appartient à un utilisateur Premium. |
| `title` | `string` | **Identification** : Titre du plan. Permet d'identifier le plan. |
| `current_week` | `integer` | **Progression** : Semaine actuelle du plan. Permet de suivre où en est l'utilisateur. |
| `total_weeks` | `integer` | **Durée** : Nombre total de semaines. Permet de calculer le pourcentage de progression. |
| `status` | `string` | **Gestion** : Statut (active, completed, saved). Permet de gérer l'état du plan. |
| `weekly_schedule` | `json` | **Planning** : Planning hebdomadaire (JSON). Structure flexible pour définir les jours et heures d'entraînement. |
| `exercises` | `json` | **Exercices** : Liste des exercices du plan (JSON). Structure flexible pour stocker les exercices par semaine. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `getProgressPercentageAttribute()` | `float` | **Calcul** : Calcule le pourcentage de progression (current_week / total_weeks * 100). Accessor Laravel pour afficher la progression visuellement. |

**Pourquoi cette classe est essentielle :**
- Offre un programme structuré (valeur Premium)
- Permet un suivi de progression sur plusieurs semaines
- Améliore l'engagement (plan clair et mesurable)

---

### 14. **NutritionPlan** - Plans nutritionnels (Premium)

**Pourquoi cette classe ?**
- **Raison principale :** Gère les plans nutritionnels personnalisés avec objectifs de macros pour les utilisateurs Premium.
- **Rôle :** Définit des objectifs nutritionnels (calories, protéines, glucides, lipides) et des plans de repas.
- **Nécessité métier :** Fonctionnalité Premium différenciante. Complète l'offre fitness avec la nutrition.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque plan appartient à un utilisateur Premium. |
| `title` | `string` | **Identification** : Titre du plan. Permet d'identifier le plan. |
| `type` | `string` | **Classification** : Type de plan (weight_loss, muscle_gain, maintenance, etc.). Permet de personnaliser selon l'objectif. |
| `status` | `string` | **Gestion** : Statut (active, completed, archived). Permet de gérer l'état du plan. |
| `target_calories` | `integer` | **Objectif calories** : Objectif de calories par jour. Base de tout plan nutritionnel. |
| `target_protein` | `integer` | **Objectif protéines** : Objectif de protéines en grammes. Important pour la musculation. |
| `target_carbs` | `integer` | **Objectif glucides** : Objectif de glucides en grammes. Important pour l'énergie. |
| `target_fats` | `integer` | **Objectif lipides** : Objectif de lipides en grammes. Important pour la santé. |
| `meals` | `json` | **Repas** : Plan de repas (JSON). Structure flexible pour stocker les repas par jour. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `scopeActive(query)` | `QueryBuilder` | **Filtrage** : Scope Laravel pour filtrer les plans actifs. Utilisé pour afficher le plan en cours. |

**Pourquoi cette classe est essentielle :**
- Complète l'offre fitness avec la nutrition (valeur Premium)
- Permet un suivi nutritionnel précis (macros)
- Améliore les résultats (fitness + nutrition)

---

### 15. **MealAnalysis** - Analyses nutritionnelles (Premium)

**Pourquoi cette classe ?**
- **Raison principale :** Stocke les analyses nutritionnelles de repas effectuées via l'API Edamam.
- **Rôle :** Enregistre les informations nutritionnelles extraites automatiquement des photos/descriptions de repas.
- **Nécessité métier :** Fonctionnalité Premium différenciante. Permet un suivi nutritionnel automatique et précis.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque analyse appartient à un utilisateur Premium. |
| `title` | `string` | **Identification** : Nom du repas analysé. Permet d'identifier le repas. |
| `ingredients` | `json` | **Ingrédients** : Liste des ingrédients identifiés (JSON). Structure flexible pour stocker plusieurs ingrédients. |
| `nutrition` | `json` | **Nutrition** : Informations nutritionnelles complètes (JSON). Contient calories, macros, vitamines, etc. de l'API Edamam. |

**Pourquoi cette classe est essentielle :**
- Fonctionnalité Premium différenciante (analyse automatique)
- Permet un suivi nutritionnel précis sans saisie manuelle
- Améliore l'expérience utilisateur (photo → analyse automatique)

---

### 16. **Notification** - Notifications utilisateur

**Pourquoi cette classe ?**
- **Raison principale :** Gère les notifications envoyées aux utilisateurs (progression, abonnements, etc.).
- **Rôle :** Stocke les notifications avec type, message et statut de lecture.
- **Nécessité métier :** Améliore l'engagement (rappels, encouragements, informations importantes).

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Chaque notification est destinée à un utilisateur. |
| `type` | `string` | **Classification** : Type de notification (system, progress, subscription, etc.). Permet de catégoriser et personnaliser. |
| `title` | `string` | **Titre** : Titre de la notification. Affiché dans la liste des notifications. |
| `message` | `text` | **Contenu** : Message de la notification. Contenu détaillé de la notification. |
| `target_subscription_type` | `string` | **Ciblage** : Cible (all, free, basic, premium). Permet d'envoyer des notifications ciblées selon l'abonnement. |
| `is_read` | `boolean` | **Statut** : Indique si la notification est lue. Permet d'afficher un badge de notifications non lues. |

**Opérations (méthodes) et leur justification :**

| Méthode | Retour | Justification |
|---------|--------|---------------|
| `markAsRead()` | `void` | **Action** : Marque la notification comme lue. Utilisé quand l'utilisateur ouvre la notification. |
| `isRead()` | `boolean` | **Vérification** : Vérifie si la notification est lue. Utilisé pour filtrer les notifications non lues. |

**Pourquoi cette classe est essentielle :**
- Améliore l'engagement (rappels, encouragements)
- Permet la communication avec les utilisateurs
- Supporte le ciblage par type d'abonnement

---

### 17. **AppFeedback** - Avis utilisateurs

**Pourquoi cette classe ?**
- **Raison principale :** Collecte les retours des utilisateurs sur l'application (notes et commentaires).
- **Rôle :** Stocke les avis des utilisateurs pour améliorer l'application.
- **Nécessité métier :** Permet d'améliorer l'application basée sur les retours utilisateurs.

**Attributs essentiels et leur justification :**

| Attribut | Type | Justification |
|----------|------|---------------|
| `id` | `integer` | **Identifiant unique** : Clé primaire. |
| `user_id` | `integer` | **Relation User** : Clé étrangère vers User. Identifie qui a donné l'avis. |
| `rating` | `integer` | **Note** : Note de 1 à 5 étoiles. Permet de mesurer la satisfaction globale. |
| `comment` | `text` | **Commentaire** : Commentaire optionnel. Permet un feedback détaillé pour améliorer l'application. |

**Pourquoi cette classe est essentielle :**
- Permet d'améliorer l'application (feedback utilisateurs)
- Mesure la satisfaction (note globale)
- Fonctionnalité standard des applications

---

## 🔗 Justification des Relations

### Relations One-to-Many (1 → *)

**Pourquoi ces relations ?**
- **User → UserSubscription** : Un utilisateur peut avoir plusieurs abonnements (historique).
- **User → UserVideoView** : Un utilisateur peut voir plusieurs vidéos.
- **User → UserExercise** : Un utilisateur peut compléter plusieurs exercices.
- **Video → VideoRating** : Une vidéo peut avoir plusieurs avis.
- **Subscription → UserSubscription** : Un type d'abonnement peut être souscrit par plusieurs utilisateurs.

**Justification métier :**
- Permet l'historique et le suivi
- Supporte les statistiques
- Facilite les requêtes (toutes les vidéos vues par un utilisateur)

### Relation One-to-One (1 → 1)

**Pourquoi cette relation ?**
- **User → UserNotificationPreference** : Un utilisateur a exactement une préférence de notifications.

**Justification métier :**
- Simplifie la gestion (pas besoin de chercher parmi plusieurs préférences)
- Performance (une seule requête pour récupérer les préférences)

### Relations Many-to-Many (* ↔ *)

**Pourquoi cette relation ?**
- **User ↔ Exercise** : Un utilisateur peut compléter plusieurs exercices, et un exercice peut être complété par plusieurs utilisateurs.

**Justification métier :**
- Relation naturelle (utilisateurs et exercices sont indépendants)
- Table pivot `UserExercise` stocke les données spécifiques (date, points)

---

## 📊 Résumé des Justifications

### Classes essentielles (17 classes)

| Classe | Justification principale |
|--------|-------------------------|
| **User** | Classe centrale, tous les autres éléments sont liés à un utilisateur |
| **UserSubscription** | Gère les abonnements actifs (modèle économique) |
| **Subscription** | Définit les plans d'abonnement (catalogue commercial) |
| **UserNotificationPreference** | Respect RGPD, personnalisation |
| **UserVideoView** | Limitation vidéos gratuites (freemium) |
| **UserVideoFavorite** | Amélioration UX (favoris) |
| **UserExercise** | Gamification (points, progression) |
| **Video** | Contenu principal de l'application |
| **VideoRating** | Qualité du contenu (feedback) |
| **Exercise** | Deuxième type de contenu (gamification) |
| **CoachingSession** | Fonctionnalité Premium différenciante |
| **CoachingGoal** | Motivation Premium (objectifs) |
| **WorkoutPlan** | Programme structuré Premium |
| **NutritionPlan** | Nutrition Premium (complément fitness) |
| **MealAnalysis** | Analyse automatique Premium (API Edamam) |
| **Notification** | Engagement utilisateur |
| **AppFeedback** | Amélioration continue |

### Attributs essentiels

**Pourquoi ces attributs ?**
- **Identification** : `id`, `email`, `username` (authentification, relations)
- **Gamification** : `level`, `points`, `points_reward`, `points_earned` (motivation)
- **Abonnement** : `role`, `status`, `is_active`, `is_exclusive` (gestion des droits)
- **Temporalité** : `start_date`, `end_date`, `scheduled_at`, `deadline` (gestion temporelle)
- **Contenu** : `title`, `description`, `youtube_url` (métadonnées)
- **Statistiques** : `views`, `rating` (métriques)
- **JSON** : `goals`, `progress`, `features`, `meals` (structures flexibles)

### Opérations (méthodes) essentielles

**Pourquoi ces méthodes ?**
- **Vérifications d'accès** : `isAdmin()`, `hasActiveSubscription()`, `canWatchVideo()` (sécurité, droits)
- **Calculs** : `getProgressPercentageAttribute()`, `getAverageRatingAttribute()` (statistiques)
- **Scopes** : `scopeScheduled()`, `scopeActive()` (requêtes optimisées)
- **Actions** : `markAsRead()`, `isCompleted()` (logique métier)

---

## 🎯 Conclusion

**Chaque classe, attribut et méthode a été choisi pour :**
1. **Répondre à un besoin métier** spécifique
2. **Implémenter une fonctionnalité** de l'application
3. **Supporter le modèle économique** (freemium, Premium)
4. **Améliorer l'expérience utilisateur** (gamification, personnalisation)
5. **Respecter les bonnes pratiques** (séparation des responsabilités, DRY)

**Le diagramme de classes reflète fidèlement l'architecture réelle de l'application Moovly.**

---

**Date de création :** 2025-01-XX  
**Version :** 1.0  
**Statut :** ✅ Documentation complète

