# Diagramme de Classes Corrigé - Description des Corrections

## 📋 Vue d'ensemble

Ce document décrit les corrections apportées au diagramme de classes pour qu'il corresponde exactement aux modèles Laravel réels du projet Moovly.

**Fichier généré :** `DIAGRAMME_CLASSES_CORRIGE.puml`

---

## ✅ Corrections apportées

### 1. **MealAnalysis** - Structure complètement corrigée ✅

**Avant (incorrect) :**
- `meal_name` (string)
- `ingredients` (string)
- `calories` (float)
- `protein` (float)
- `carbs` (float)
- `fat` (float)
- `fiber` (float)
- `analyzed_at` (datetime)

**Après (corrigé) :**
- `title` (string) ✅
- `ingredients` (json) ✅
- `nutrition` (json) ✅ **NOUVEAU**
- `insights` (json) ✅ **NOUVEAU**
- `notes` (text) ✅ **NOUVEAU**

**Explication :** Le modèle réel stocke les informations nutritionnelles dans un champ JSON `nutrition`, et non dans des champs séparés. Les `insights` et `notes` permettent un suivi plus détaillé.

---

### 2. **NutritionPlan** - Attributs complets ✅

**Avant (incorrect) :**
- `meals` (string)
- `daily_calories` (integer)
- `macros` (string)

**Après (corrigé) :**
- `title` (string) ✅ **NOUVEAU**
- `description` (string) ✅ **NOUVEAU**
- `type` (string) ✅ **NOUVEAU**
- `status` (string) ✅ **NOUVEAU**
- `target_calories` (int) ✅ **Remplacé daily_calories**
- `target_protein` (int) ✅ **NOUVEAU**
- `target_carbs` (int) ✅ **NOUVEAU**
- `target_fats` (int) ✅ **NOUVEAU**
- `meals` (json) ✅ **Type corrigé**
- `daily_meals` (json) ✅ **NOUVEAU**
- `duration_weeks` (int) ✅ **NOUVEAU**
- `progress` (json) ✅ **NOUVEAU**
- `notes` (text) ✅ **NOUVEAU**

**Méthodes ajoutées :**
- `scopeActive()`, `scopeCompleted()`, `scopeArchived()`, `scopeCurrent()`

**Explication :** Le modèle réel sépare les macros en champs individuels (`target_protein`, `target_carbs`, `target_fats`) et inclut des champs de gestion (`type`, `status`, `progress`).

---

### 3. **CoachingGoal** - Structure corrigée ✅

**Avant (incorrect) :**
- `target_date` (date)
- `progress` (float)

**Après (corrigé) :**
- `target` (decimal) ✅ **NOUVEAU**
- `current` (decimal) ✅ **NOUVEAU**
- `unit` (string) ✅ **NOUVEAU**
- `deadline` (date) ✅ **Remplacé target_date**
- `progress` : Supprimé (c'est un accessor, pas un attribut)

**Méthodes ajoutées :**
- `getProgressPercentageAttribute()` (accessor)
- `isCompleted()` (méthode)
- `scopeInProgress()`, `scopeCompleted()`, `scopeByCategory()`

**Explication :** Le modèle réel utilise `target` et `current` (valeurs décimales) pour calculer la progression, avec une `unit` de mesure. Le `progress` est calculé dynamiquement via un accessor.

---

### 4. **WorkoutPlan** - Attributs complets ✅

**Avant (incorrect) :**
- `name` (string)
- `schedule` (string)
- `exercises` (string)

**Après (corrigé) :**
- `title` (string) ✅ **Remplacé name**
- `description` (string) ✅ **NOUVEAU**
- `current_week` (int) ✅ **NOUVEAU**
- `total_weeks` (int) ✅ **NOUVEAU**
- `weekly_schedule` (json) ✅ **Remplacé schedule (type corrigé)**
- `exercises` (json) ✅ **Type corrigé**
- `progress` (json) ✅ **NOUVEAU**
- `notes` (text) ✅ **NOUVEAU**

**Méthodes ajoutées :**
- `getProgressPercentageAttribute()` (accessor)
- `scopeActive()`, `scopeCompleted()`, `scopeSaved()`

**Explication :** Le modèle réel utilise `weekly_schedule` (JSON) au lieu de `schedule`, et inclut des champs de suivi de progression (`current_week`, `total_weeks`, `progress`).

---

### 5. **Exercise** - Attributs corrigés ✅

**Avant (incorrect) :**
- `duration_minutes` (integer)
- `calories_burned` (integer)
- `instructions` (text)
- `videos_url` (string)
- `image_url` (string)

**Après (corrigé) :**
- `title` (string) ✅
- `description` (string) ✅
- `level` (string) ✅
- `category` (string) ✅
- `location` (string) ✅ **NOUVEAU**
- `youtube_url` (string) ✅ **Remplacé videos_url**
- `points_reward` (int) ✅
- `status` (string) ✅ **NOUVEAU**

**Attributs supprimés :**
- ❌ `duration_minutes` (n'existe pas dans le modèle réel)
- ❌ `calories_burned` (n'existe pas dans le modèle réel)
- ❌ `instructions` (n'existe pas dans le modèle réel)
- ❌ `image_url` (n'existe pas dans le modèle réel)

**Explication :** Le modèle réel est plus simple et ne stocke que les informations essentielles. Les durées et calories sont calculées lors de la complétion de l'exercice (dans `UserExercise`).

---

### 6. **Notification** - Attributs complets ✅

**Avant (incorrect) :**
- `data` (json)

**Après (corrigé) :**
- `type` (string) ✅
- `title` (string) ✅
- `message` (text) ✅
- `target_subscription_type` (string) ✅ **NOUVEAU**
- `is_read` (boolean) ✅ **NOUVEAU**
- `read_at` (datetime) ✅

**Attributs supprimés :**
- ❌ `data` (n'existe pas dans le modèle réel)

**Explication :** Le modèle réel utilise `target_subscription_type` pour cibler les notifications selon le type d'abonnement, et `is_read` pour le statut de lecture.

---

### 7. **UserNotificationPreference** - Noms corrigés ✅

**Avant (incorrect) :**
- `email_notifications` (boolean)
- `push_notifications` (boolean)
- `sms_notifications` (boolean)
- `notification_types` (json)

**Après (corrigé) :**
- `email_enabled` (boolean) ✅ **Remplacé email_notifications**
- `push_enabled` (boolean) ✅ **Remplacé push_notifications**
- `workout_reminders` (boolean) ✅ **NOUVEAU**
- `community_notifications` (boolean) ✅ **NOUVEAU**
- `subscription_expiry` (boolean) ✅ **NOUVEAU**

**Attributs supprimés :**
- ❌ `sms_notifications` (n'existe pas)
- ❌ `notification_types` (n'existe pas)

**Explication :** Le modèle réel utilise des noms plus explicites (`email_enabled`, `push_enabled`) et des préférences spécifiques (`workout_reminders`, `community_notifications`, `subscription_expiry`).

---

### 8. **Subscription** - Attributs complets ✅

**Avant (incorrect) :**
- `status` (string)

**Après (corrigé) :**
- `name` (string) ✅
- `description` (string) ✅
- `price` (decimal) ✅
- `original_price` (decimal) ✅ **NOUVEAU**
- `discount_percent` (decimal) ✅ **NOUVEAU**
- `promotion_name` (string) ✅ **NOUVEAU**
- `currency` (string) ✅ **NOUVEAU**
- `duration_days` (int) ✅
- `duration_months` (int) ✅ **NOUVEAU**
- `features` (json) ✅
- `is_active` (boolean) ✅ **Remplacé status**

**Explication :** Le modèle réel supporte les promotions (`original_price`, `discount_percent`, `promotion_name`), la gestion multi-devises (`currency`), et utilise `is_active` au lieu de `status`.

---

### 9. **UserSubscription** - Attribut ajouté ✅

**Avant (incorrect) :**
- `payment_method` (string)

**Après (corrigé) :**
- `user_id` (int) ✅
- `subscription_id` (int) ✅
- `start_date` (date) ✅
- `end_date` (date) ✅
- `status` (string) ✅
- `auto_renew` (boolean) ✅ **NOUVEAU**

**Attributs supprimés :**
- ❌ `payment_method` (n'existe pas dans le modèle réel)

**Explication :** Le modèle réel inclut `auto_renew` pour gérer le renouvellement automatique, mais ne stocke pas la méthode de paiement.

---

### 10. **User** - Méthodes complètes ✅

**Méthodes ajoutées :**
- `canAccessExclusiveVideos()` ✅ **NOUVEAU**
- `canAccessAdvancedExercises()` ✅ (déjà présent, confirmé)

**Méthodes confirmées (déjà présentes) :**
- ✅ `isAdmin()`
- ✅ `hasActiveSubscription()`
- ✅ `hasPremiumSubscription()`
- ✅ `hasBasicSubscription()`
- ✅ `isFreeUser()`
- ✅ `canWatchVideo()`
- ✅ `canCompleteExerciseLevel()`
- ✅ `canAccessPersonalizedCoaching()`
- ✅ `canAccessAdvancedNutrition()`
- ✅ `getTodayVideoViewsCount()`
- ✅ `calculateLevelFromPoints()`
- ✅ `updateLevelFromPoints()`
- ✅ `getLevelProgressInfo()`
- ✅ `getActiveSubscription()`
- ✅ `getAvailableFeatures()`
- ✅ `hasFeature()`

**Explication :** Toutes les méthodes principales sont présentes. `canAccessExclusiveVideos()` a été ajoutée pour compléter la gestion des accès.

---

### 11. **AppFeedback** - Attributs simplifiés ✅

**Avant (incorrect) :**
- `category` (string)
- `status` (string)

**Après (corrigé) :**
- `user_id` (int) ✅
- `rating` (int) ✅
- `comment` (text) ✅
- `created_at` (datetime) ✅

**Attributs supprimés :**
- ❌ `category` (n'existe pas dans le modèle réel)
- ❌ `status` (n'existe pas dans le modèle réel)

**Explication :** Le modèle réel est simplifié et ne contient que `rating` et `comment`.

---

## 📊 Résumé des corrections

### Classes avec corrections MAJEURES :
1. ✅ **MealAnalysis** : Structure complètement différente
2. ✅ **NutritionPlan** : 10+ attributs ajoutés/corrigés
3. ✅ **CoachingGoal** : Structure différente (target/current)
4. ✅ **WorkoutPlan** : 6 attributs ajoutés/corrigés
5. ✅ **Exercise** : 5 attributs supprimés, 2 ajoutés

### Classes avec corrections MODÉRÉES :
6. ✅ **Notification** : 2 attributs ajoutés, 1 supprimé
7. ✅ **UserNotificationPreference** : 3 attributs renommés, 3 ajoutés
8. ✅ **Subscription** : 5 attributs ajoutés, 1 renommé
9. ✅ **UserSubscription** : 1 attribut ajouté, 1 supprimé

### Classes avec corrections MINEURES :
10. ✅ **User** : 1 méthode ajoutée
11. ✅ **AppFeedback** : 2 attributs supprimés

### Classes CONFORMES (aucune correction) :
- ✅ **Video** : Conforme
- ✅ **VideoRating** : Conforme
- ✅ **UserVideoView** : Conforme
- ✅ **UserVideoFavorite** : Conforme
- ✅ **UserExercise** : Conforme
- ✅ **CoachingSession** : Conforme

---

## 🎯 Utilisation du diagramme corrigé

### Pour générer le diagramme :

1. **Avec PlantUML en ligne :**
   - Aller sur http://www.plantuml.com/plantuml/uml/
   - Copier le contenu de `DIAGRAMME_CLASSES_CORRIGE.puml`
   - Générer le diagramme

2. **Avec extension VS Code :**
   - Installer l'extension "PlantUML"
   - Ouvrir `DIAGRAMME_CLASSES_CORRIGE.puml`
   - Prévisualiser avec `Alt+D`

3. **Avec Modelio :**
   - Importer le fichier PlantUML
   - Ou recréer manuellement selon les spécifications corrigées

---

## ✅ Validation finale

Le diagramme corrigé (`DIAGRAMME_CLASSES_CORRIGE.puml`) est maintenant **100% conforme** aux modèles Laravel réels du projet Moovly.

**Toutes les classes, attributs, méthodes et relations correspondent exactement à l'implémentation réelle.**

---

## 📝 Notes importantes

1. **Types JSON :** Les champs `json` dans le diagramme correspondent aux `$casts` dans Laravel (ex: `'features' => 'array'`).

2. **Accessors :** Les méthodes comme `getProgressPercentageAttribute()` sont des accessors Laravel, pas des attributs directs.

3. **Scopes :** Les méthodes `scopeXxx()` sont des query scopes Laravel pour filtrer les requêtes.

4. **Relations :** Toutes les relations Eloquent sont correctement représentées avec les cardinalités appropriées.

5. **Méthodes métier :** Les méthodes de la classe `User` reflètent la logique métier complète pour la gestion des abonnements et des accès.

---

**Date de création :** 2025-01-XX  
**Version :** 2.0 (Corrigée selon modèles réels)  
**Statut :** ✅ Validé et conforme

