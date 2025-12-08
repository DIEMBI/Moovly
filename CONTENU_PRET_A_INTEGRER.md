# Contenu Prêt à Intégrer - Sections 4.2.5 à 4.2.9

## 4.2.5 Nutrition avancée (Premium)

La nutrition avancée est une fonctionnalité exclusive aux abonnés Premium permettant l'analyse détaillée des repas et la création de plans nutritionnels personnalisés. Cette fonctionnalité s'appuie sur l'intégration de l'API Edamam pour l'analyse nutritionnelle en temps réel.

**Modèles développés :**
- `NutritionPlan` : Gère les plans nutritionnels avec objectifs de macros (calories, protéines, glucides, lipides), planning hebdomadaire et suivi de progression
- `MealAnalysis` : Stocke les analyses de repas avec ingrédients, données nutritionnelles et insights générés automatiquement

**Fonctionnalités principales :**
- **Analyse de repas** : Analyse nutritionnelle via API Edamam à partir d'une liste d'ingrédients, avec génération automatique d'avantages, inconvénients et recommandations, calcul d'un score nutritionnel (0-100) et distribution des macros en pourcentages
- **Plans nutritionnels** : Création, modification et suivi de plans personnalisés selon les objectifs (perte de poids, prise de masse, maintien, performance)
- **Génération automatique** : Création de plans alimentaires sur 7 jours avec calcul automatique des macros, intégration Edamam pour suggestions, et système de fallback avec repas prédéfinis
- **Suggestions de repas** : Alternatives de repas selon le type (petit-déjeuner, déjeuner, dîner, collation) et les contraintes caloriques
- **Dashboard nutritionnel** : Vue d'ensemble avec plan actif, résumé hebdomadaire, tendance de progression et distribution des macros
- **Historique** : Sauvegarde et consultation des analyses de repas précédentes

**Exemple d'endpoint :**
```http
POST /api/nutrition/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
    "ingredients": ["200g de poulet", "150g de riz", "légumes verts"]
}
```

---

## 4.2.6 Coaching personnalisé (Premium)

Le coaching personnalisé permet aux utilisateurs Premium de créer et suivre des sessions de coaching, définir des objectifs personnalisés et gérer des plans d'entraînement hebdomadaires.

**Modèles développés :**
- `CoachingSession` : Sessions de coaching avec type (fitness, nutrition, mental, general), statut, date prévue, objectifs et progression
- `CoachingGoal` : Objectifs personnalisés avec catégorie, valeur cible et actuelle, unité de mesure, date limite et calcul automatique du pourcentage de progression
- `WorkoutPlan` : Plans d'entraînement avec planning hebdomadaire (7 jours), exercices recommandés, suivi de progression par semaine et statut (actif, sauvegardé, complété)

**Fonctionnalités principales :**
- **Sessions de coaching** : Création, planification, suivi et complétion de sessions avec notes et progression
- **Objectifs personnalisés** : Définition d'objectifs mesurables avec suivi automatique (marquage comme complété si objectif atteint)
- **Plans d'entraînement** : Création de plans hebdomadaires personnalisés avec planning par jour, exercices recommandés, suivi de complétion quotidien et gestion de plusieurs plans (actif, sauvegardés)
- **Statistiques** : Taux de complétion des sessions, nombre de sessions à venir, en cours et complétées

**Exemple d'endpoint :**
```http
POST /api/coaching/goals
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Perdre 5kg",
    "category": "fitness",
    "target": 5,
    "unit": "kg",
    "deadline": "2025-03-01"
}
```

---

## 4.2.7 Système de notifications

Le système de notifications permet d'envoyer des notifications personnalisées aux utilisateurs selon leur type d'abonnement, avec un système de badge de notifications non lues et des préférences utilisateur configurables.

**Modèles développés :**
- `Notification` : Notifications avec type (success, info, warning, error, update, community, video), ciblage par abonnement (free, basic, premium, all) et statut de lecture
- `UserNotificationPreference` : Préférences utilisateur pour l'activation des notifications email et push

**Fonctionnalités principales :**
- **Notifications personnelles et globales** : Notifications individuelles ou globales selon le type d'abonnement
- **Badge de notifications** : Compteur de notifications non lues accessible via endpoint dédié
- **Gestion de la lecture** : Marquage individuel ou en masse des notifications comme lues
- **Préférences utilisateur** : Configuration des notifications email et push
- **Gestion admin** : Création de notifications globales pour tous les utilisateurs d'un type d'abonnement, avec envoi automatique d'email si activé
- **Statistiques** : Statistiques détaillées par type de notification et par type d'abonnement

**Logique de ciblage :**
- Les administrateurs voient toutes les notifications
- Les utilisateurs Premium voient les notifications 'premium' et 'all'
- Les utilisateurs Basic voient les notifications 'basic' et 'all'
- Les utilisateurs gratuits voient les notifications 'free' et 'all'

**Exemple d'endpoint :**
```http
GET /api/notifications/count
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "count": 3
}
```

---

## 4.2.8 Dashboard et statistiques

Le dashboard fournit une vue d'ensemble des statistiques utilisateur et communautaires, avec des objectifs hebdomadaires, un classement communautaire, des activités récentes et des défis quotidiens.

**Fonctionnalités principales :**
- **Statistiques globales** : Utilisateurs actifs (avec calcul de changement hebdomadaire), sessions du jour, calories brûlées, temps d'entraînement total, score de performance moyen
- **Objectifs hebdomadaires** : Calcul automatique des objectifs selon les exercices complétés dans la semaine :
  - Cardio : Objectif de 5 séances
  - Musculation : Objectif de 4 séances
  - Flexibilité : Objectif de 3 séances
  - Pour chaque catégorie : target, completed, percentage
- **Classement communautaire** : Top 10 des utilisateurs avec abonnement actif, trié par points puis exercices complétés (accès réservé aux abonnés Basic/Premium)
- **Activités récentes** : 20 dernières activités de la communauté avec détection automatique du type (cardio, musculation, flexibilité) selon la catégorie de l'exercice (accès réservé aux abonnés)
- **Défis quotidiens** : Liste de 3 défis prédéfinis (Musculation : 100 pompes, Cardio : 5km, Flexibilité : Split complet) avec points associés

**Exemple d'endpoint :**
```http
GET /api/dashboard/weekly-goals
Authorization: Bearer <token>
```

**Réponse :**
```json
{
    "cardio": {
        "target": 5,
        "completed": 3,
        "percentage": 60
    },
    "strength": {
        "target": 4,
        "completed": 4,
        "percentage": 100
    },
    "flexibility": {
        "target": 3,
        "completed": 2,
        "percentage": 67
    }
}
```

---

## 4.2.9 Système de feedback

Le système de feedback permet aux utilisateurs de soumettre des avis sur l'application (note et/ou commentaire) et aux administrateurs de consulter et gérer ces retours.

**Modèle développé :**
- `AppFeedback` : Feedback avec note optionnelle (0-5) et commentaire optionnel (max 1000 caractères)

**Fonctionnalités principales :**
- **Soumission de feedback** : Création d'un avis avec au moins une note OU un commentaire
- **Consultation** : Liste de tous les feedbacks de l'utilisateur
- **Suppression** : Suppression de ses propres feedbacks
- **Gestion admin** : Consultation de tous les feedbacks avec pagination, statistiques détaillées (note moyenne, répartition par note, feedbacks récents) et suppression de n'importe quel feedback

**Exemple d'endpoint :**
```http
POST /api/feedbacks
Authorization: Bearer <token>
Content-Type: application/json

{
    "rating": 5,
    "comment": "Excellente application, très intuitive et motivante !"
}
```

---

## Tableau récapitulatif

| Section | Fonctionnalités principales | Accès | Modèles |
|---------|---------------------------|-------|---------|
| **4.2.5 Nutrition** | Plans nutritionnels, analyse de repas (Edamam), génération hebdomadaire, dashboard | Premium | NutritionPlan, MealAnalysis |
| **4.2.6 Coaching** | Sessions, objectifs personnalisés, plans d'entraînement hebdomadaires | Premium | CoachingSession, CoachingGoal, WorkoutPlan |
| **4.2.7 Notifications** | Notifications personnelles/globales, préférences, badge non lus | Tous | Notification, UserNotificationPreference |
| **4.2.8 Dashboard** | Statistiques, objectifs hebdomadaires, classement, activités, défis | Tous (certaines fonctions réservées aux abonnés) | - |
| **4.2.9 Feedback** | Soumission d'avis, statistiques | Tous (admin pour stats) | AppFeedback |

---

**Note :** Toutes ces fonctionnalités ont été développées et testées. Les endpoints sont documentés dans le fichier `routes/api.php` et les contrôleurs sont disponibles dans `app/Http/Controllers/Api/`.

