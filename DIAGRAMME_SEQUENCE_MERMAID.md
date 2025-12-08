# Diagrammes de Séquence - Moovly (Format Mermaid)

Ce document contient tous les diagrammes de séquence de l'application Moovly au format Mermaid.

---

## 1. Inscription et Vérification Email

```mermaid
sequenceDiagram
    actor Utilisateur
    participant Frontend as Frontend (React)
    participant AuthController as AuthController (Laravel)
    participant UserModel as User Model
    participant EmailService as Email Service
    participant DB as Base de données (MySQL)

    Utilisateur->>Frontend: 1. Remplir formulaire d'inscription
    activate Frontend
    
    Frontend->>AuthController: 2. POST /api/register<br/>{email, password, username}
    activate AuthController
    
    AuthController->>UserModel: 3. create(userData)
    activate UserModel
    
    UserModel->>DB: 4. INSERT INTO users
    activate DB
    DB-->>UserModel: 5. User créé (id, email, etc.)
    deactivate DB
    
    UserModel->>UserModel: 6. Générer code de vérification (6 chiffres)
    UserModel->>UserModel: 7. Calculer expiration (expires_at = now + 15 min)
    
    UserModel->>DB: 8. UPDATE users SET verification_code
    activate DB
    DB-->>UserModel: 9. Code sauvegardé
    deactivate DB
    
    UserModel-->>AuthController: 10. User créé avec code
    deactivate UserModel
    
    AuthController->>EmailService: 11. sendVerificationCode(email, code)
    activate EmailService
    EmailService->>EmailService: 12. Envoyer email avec code
    EmailService-->>AuthController: 13. Email envoyé
    deactivate EmailService
    
    AuthController-->>Frontend: 14. 201 Created<br/>{message: "Code envoyé"}
    deactivate AuthController
    
    Frontend-->>Utilisateur: 15. Afficher message "Code envoyé"
    deactivate Frontend
    
    Note over EmailService: Code de vérification :<br/>- 6 chiffres aléatoires<br/>- Expire dans 15 minutes<br/>- Stocké dans users.verification_code
    
    Utilisateur->>Frontend: 16. Saisir code de vérification
    activate Frontend
    
    Frontend->>AuthController: 17. POST /api/verify-email<br/>{email, code}
    activate AuthController
    
    AuthController->>UserModel: 18. where('email', email)->first()
    activate UserModel
    
    UserModel->>DB: 19. SELECT * FROM users WHERE email
    activate DB
    DB-->>UserModel: 20. User trouvé
    deactivate DB
    
    UserModel->>UserModel: 21. Vérifier code et expiration
    
    alt Code valide et non expiré
        UserModel->>DB: 22. UPDATE users SET<br/>email_verified_at = now()
        activate DB
        DB-->>UserModel: 23. Email vérifié
        deactivate DB
        UserModel-->>AuthController: 24. Email vérifié
    else Code invalide ou expiré
        UserModel-->>AuthController: 25. Erreur : Code invalide
    end
    deactivate UserModel
    
    alt Email vérifié
        AuthController-->>Frontend: 26. 200 OK<br/>{message: "Email vérifié"}
        Frontend-->>Utilisateur: 27. Rediriger vers connexion
    else Code invalide
        AuthController-->>Frontend: 28. 400 Bad Request<br/>{error: "Code invalide"}
        Frontend-->>Utilisateur: 29. Afficher erreur
    end
    deactivate AuthController
    deactivate Frontend
```

---

## 2. Connexion Utilisateur

```mermaid
sequenceDiagram
    actor Utilisateur
    participant Frontend as Frontend (React)
    participant AuthController as AuthController (Laravel)
    participant UserModel as User Model
    participant Sanctum as Laravel Sanctum
    participant DB as Base de données (MySQL)

    Utilisateur->>Frontend: 1. Saisir email et password
    activate Frontend
    
    Frontend->>AuthController: 2. POST /api/login<br/>{email, password}
    activate AuthController
    
    AuthController->>UserModel: 3. where('email', email)->first()
    activate UserModel
    
    UserModel->>DB: 4. SELECT * FROM users WHERE email
    activate DB
    DB-->>UserModel: 5. User trouvé ou null
    deactivate DB
    
    alt User trouvé
        UserModel->>UserModel: 6. Vérifier password (Hash::check)
        
        alt Password correct
            UserModel->>UserModel: 7. Vérifier email_verified_at
            
            alt Email vérifié
                UserModel-->>AuthController: 8. User authentifié
                deactivate UserModel
                
                AuthController->>Sanctum: 9. createToken('auth-token')
                activate Sanctum
                Sanctum->>DB: 10. INSERT INTO personal_access_tokens
                activate DB
                DB-->>Sanctum: 11. Token créé
                deactivate DB
                Sanctum-->>AuthController: 12. Token généré
                deactivate Sanctum
                
                AuthController->>UserModel: 13. Charger relations<br/>(subscriptions, level, points)
                activate UserModel
                UserModel->>DB: 14. SELECT avec relations
                activate DB
                DB-->>UserModel: 15. User avec relations
                deactivate DB
                UserModel-->>AuthController: 16. User complet
                deactivate UserModel
                
                AuthController-->>Frontend: 17. 200 OK<br/>{user, token}
                Frontend->>Frontend: 18. Stocker token (localStorage)
                Frontend-->>Utilisateur: 19. Rediriger vers dashboard
            else Email non vérifié
                UserModel-->>AuthController: 20. Erreur : Email non vérifié
                AuthController-->>Frontend: 21. 403 Forbidden<br/>{error: "Email non vérifié"}
                Frontend-->>Utilisateur: 22. Afficher message
            end
        else Password incorrect
            UserModel-->>AuthController: 23. Erreur : Credentials invalides
            AuthController-->>Frontend: 24. 401 Unauthorized<br/>{error: "Credentials invalides"}
            Frontend-->>Utilisateur: 25. Afficher erreur
        end
    else User non trouvé
        UserModel-->>AuthController: 26. Erreur : User non trouvé
        AuthController-->>Frontend: 27. 401 Unauthorized<br/>{error: "Credentials invalides"}
        Frontend-->>Utilisateur: 28. Afficher erreur
    end
    deactivate UserModel
    deactivate AuthController
    deactivate Frontend
    
    Note over Sanctum: Laravel Sanctum génère un token<br/>d'authentification sécurisé pour<br/>les requêtes API suivantes.
```

---

## 3. Consulter une Vidéo (avec limite)

```mermaid
sequenceDiagram
    actor Utilisateur
    participant Frontend as Frontend (React)
    participant VideoController as VideoController (Laravel)
    participant UserModel as User Model
    participant VideoModel as Video Model
    participant UserVideoViewModel as UserVideoView Model
    participant DB as Base de données (MySQL)

    Utilisateur->>Frontend: 1. Cliquer sur une vidéo
    activate Frontend
    
    Frontend->>VideoController: 2. GET /api/videos/{id}<br/>Header: Authorization: Bearer {token}
    activate VideoController
    
    VideoController->>VideoController: 3. Vérifier token (auth:sanctum middleware)
    VideoController->>UserModel: 4. auth()->user()
    activate UserModel
    UserModel->>DB: 5. SELECT user FROM token
    activate DB
    DB-->>UserModel: 6. User authentifié
    deactivate DB
    UserModel-->>VideoController: 7. User object
    deactivate UserModel
    
    VideoController->>VideoModel: 8. findOrFail(id)
    activate VideoModel
    VideoModel->>DB: 9. SELECT * FROM videos WHERE id
    activate DB
    DB-->>VideoModel: 10. Video trouvée
    deactivate DB
    VideoModel-->>VideoController: 11. Video object
    deactivate VideoModel
    
    VideoController->>UserModel: 12. canWatchVideo()
    activate UserModel
    
    UserModel->>UserModel: 13. Vérifier type d'abonnement
    UserModel->>UserVideoViewModel: 14. getTodayVideoViewsCount()
    activate UserVideoViewModel
    
    UserVideoViewModel->>DB: 15. SELECT COUNT(*) FROM user_video_views<br/>WHERE user_id = ? AND DATE(viewed_at) = TODAY
    activate DB
    DB-->>UserVideoViewModel: 16. Nombre de vues aujourd'hui
    deactivate DB
    UserVideoViewModel-->>UserModel: 17. Count (ex: 2)
    deactivate UserVideoViewModel
    
    UserModel->>UserModel: 18. Logique de vérification
    
    alt Utilisateur Gratuit
        alt Nombre de vues < 3
            UserModel-->>VideoController: 19. true (peut voir)
        else Nombre de vues >= 3
            UserModel-->>VideoController: 20. false (limite atteinte)
        end
    else Utilisateur Basic ou Premium
        UserModel-->>VideoController: 21. true (accès illimité)
    end
    deactivate UserModel
    
    alt Peut voir la vidéo
        VideoController->>UserVideoViewModel: 22. create({user_id, video_id, viewed_at})
        activate UserVideoViewModel
        UserVideoViewModel->>DB: 23. INSERT INTO user_video_views
        activate DB
        DB-->>UserVideoViewModel: 24. Vue enregistrée
        deactivate DB
        UserVideoViewModel-->>VideoController: 25. UserVideoView créé
        deactivate UserVideoViewModel
        
        VideoController->>VideoModel: 26. increment('views')
        activate VideoModel
        VideoModel->>DB: 27. UPDATE videos SET views = views + 1
        activate DB
        DB-->>VideoModel: 28. Views incrémentées
        deactivate DB
        VideoModel-->>VideoController: 29. Video mise à jour
        deactivate VideoModel
        
        VideoController-->>Frontend: 30. 200 OK<br/>{video, canWatch: true}
        Frontend-->>Utilisateur: 31. Afficher vidéo YouTube
    else Limite atteinte
        VideoController-->>Frontend: 32. 403 Forbidden<br/>{error: "Limite de 3 vidéos/jour atteinte"}
        Frontend-->>Utilisateur: 33. Afficher message + bouton upgrade
    end
    deactivate VideoController
    deactivate Frontend
    
    Note over UserModel: Vérification de la limite :<br/>- Gratuit : max 3 vidéos/jour<br/>- Basic : illimité<br/>- Premium : illimité
```

---

## 4. Compléter un Exercice

```mermaid
sequenceDiagram
    actor Utilisateur
    participant Frontend as Frontend (React)
    participant ExerciseController as ExerciseController (Laravel)
    participant UserModel as User Model
    participant ExerciseModel as Exercise Model
    participant UserExerciseModel as UserExercise Model
    participant DB as Base de données (MySQL)

    Utilisateur->>Frontend: 1. Cliquer "Compléter l'exercice"
    activate Frontend
    
    Frontend->>ExerciseController: 2. POST /api/exercises/{id}/complete<br/>Header: Authorization: Bearer {token}
    activate ExerciseController
    
    ExerciseController->>ExerciseController: 3. Vérifier token (auth:sanctum middleware)
    ExerciseController->>UserModel: 4. auth()->user()
    activate UserModel
    UserModel->>DB: 5. SELECT user FROM token
    activate DB
    DB-->>UserModel: 6. User authentifié
    deactivate DB
    UserModel-->>ExerciseController: 7. User object
    deactivate UserModel
    
    ExerciseController->>ExerciseModel: 8. findOrFail(id)
    activate ExerciseModel
    ExerciseModel->>DB: 9. SELECT * FROM exercises WHERE id
    activate DB
    DB-->>ExerciseModel: 10. Exercise trouvé
    deactivate DB
    ExerciseModel-->>ExerciseController: 11. Exercise object<br/>(level, points_reward)
    deactivate ExerciseModel
    
    ExerciseController->>UserModel: 12. canCompleteExerciseLevel(exercise.level)
    activate UserModel
    
    UserModel->>UserModel: 13. Comparer user.level avec exercise.level
    
    alt Niveau utilisateur >= niveau exercice
        UserModel-->>ExerciseController: 14. true (peut compléter)
    else Niveau utilisateur < niveau exercice
        UserModel-->>ExerciseController: 15. false (niveau insuffisant)
    end
    deactivate UserModel
    
    alt Peut compléter
        ExerciseController->>UserExerciseModel: 16. where('user_id', user.id)<br/>->where('exercise_id', exercise.id)<br/>->exists()
        activate UserExerciseModel
        UserExerciseModel->>DB: 17. SELECT * FROM user_exercises<br/>WHERE user_id AND exercise_id
        activate DB
        DB-->>UserExerciseModel: 18. Résultat (existe ou non)
        deactivate DB
        UserExerciseModel-->>ExerciseController: 19. Déjà complété ? (false)
        deactivate UserExerciseModel
        
        alt Pas encore complété
            ExerciseController->>UserExerciseModel: 20. create({user_id, exercise_id,<br/>completed_at, points_earned})
            activate UserExerciseModel
            UserExerciseModel->>DB: 21. INSERT INTO user_exercises
            activate DB
            DB-->>UserExerciseModel: 22. UserExercise créé
            deactivate DB
            UserExerciseModel-->>ExerciseController: 23. UserExercise object
            deactivate UserExerciseModel
            
            ExerciseController->>UserModel: 24. increment('points', exercise.points_reward)
            activate UserModel
            UserModel->>DB: 25. UPDATE users SET points = points + ?
            activate DB
            DB-->>UserModel: 26. Points mis à jour
            deactivate DB
            UserModel-->>ExerciseController: 27. Points attribués
            deactivate UserModel
            
            ExerciseController->>UserModel: 28. increment('exercises_completed')
            activate UserModel
            UserModel->>DB: 29. UPDATE users SET exercises_completed = exercises_completed + 1
            activate DB
            DB-->>UserModel: 30. Progression mise à jour
            deactivate DB
            UserModel-->>ExerciseController: 31. Progression mise à jour
            deactivate UserModel
            
            ExerciseController->>UserModel: 32. updateLevelFromPoints()
            activate UserModel
            UserModel->>UserModel: 33. Calculer nouveau niveau<br/>basé sur points totaux
            UserModel->>DB: 34. UPDATE users SET level = ?
            activate DB
            DB-->>UserModel: 35. Niveau mis à jour (si changement)
            deactivate DB
            UserModel-->>ExerciseController: 36. Niveau vérifié/mis à jour
            deactivate UserModel
            
            ExerciseController-->>Frontend: 37. 200 OK<br/>{message: "Exercice complété",<br/>points_earned, new_level}
            Frontend-->>Utilisateur: 38. Afficher succès + points gagnés
        else Déjà complété
            ExerciseController-->>Frontend: 39. 400 Bad Request<br/>{error: "Exercice déjà complété"}
            Frontend-->>Utilisateur: 40. Afficher message
        end
    else Niveau insuffisant
        ExerciseController-->>Frontend: 41. 403 Forbidden<br/>{error: "Niveau insuffisant"}
        Frontend-->>Utilisateur: 42. Afficher message + niveau requis
    end
    deactivate ExerciseController
    deactivate Frontend
    
    Note over UserModel: Progression automatique :<br/>- Points attribués<br/>- Nombre d'exercices complétés incrémenté<br/>- Niveau recalculé automatiquement<br/>- Seuils : 0-100 (débutant), 101-500 (intermédiaire), etc.
```

---

## 5. Souscrire à un Abonnement

```mermaid
sequenceDiagram
    actor Utilisateur
    participant Frontend as Frontend (React)
    participant SubscriptionController as SubscriptionController (Laravel)
    participant UserModel as User Model
    participant SubscriptionModel as Subscription Model
    participant UserSubscriptionModel as UserSubscription Model
    participant PaymentGateway as Payment Gateway (Externe)
    participant DB as Base de données (MySQL)

    Utilisateur->>Frontend: 1. Choisir un abonnement
    activate Frontend
    
    Frontend->>SubscriptionController: 2. POST /api/subscribe<br/>{subscription_id}<br/>Header: Authorization: Bearer {token}
    activate SubscriptionController
    
    SubscriptionController->>SubscriptionController: 3. Vérifier token (auth:sanctum middleware)
    SubscriptionController->>UserModel: 4. auth()->user()
    activate UserModel
    UserModel->>DB: 5. SELECT user FROM token
    activate DB
    DB-->>UserModel: 6. User authentifié
    deactivate DB
    UserModel-->>SubscriptionController: 7. User object
    deactivate UserModel
    
    SubscriptionController->>SubscriptionModel: 8. findOrFail(subscription_id)
    activate SubscriptionModel
    SubscriptionModel->>DB: 9. SELECT * FROM subscriptions WHERE id
    activate DB
    DB-->>SubscriptionModel: 10. Subscription trouvée<br/>(price, duration_days, features)
    deactivate DB
    SubscriptionModel-->>SubscriptionController: 11. Subscription object
    deactivate SubscriptionModel
    
    SubscriptionController->>PaymentGateway: 12. processPayment(user, subscription.price)
    activate PaymentGateway
    PaymentGateway->>PaymentGateway: 13. Traiter paiement<br/>(carte, PayPal, etc.)
    
    alt Paiement réussi
        PaymentGateway-->>SubscriptionController: 14. Payment success<br/>{transaction_id}
    else Paiement échoué
        PaymentGateway-->>SubscriptionController: 15. Payment failed<br/>{error}
    end
    deactivate PaymentGateway
    
    alt Paiement réussi
        SubscriptionController->>UserSubscriptionModel: 16. create({user_id, subscription_id,<br/>start_date, end_date, status: 'active'})
        activate UserSubscriptionModel
        
        UserSubscriptionModel->>UserSubscriptionModel: 17. Calculer dates<br/>start_date = now()<br/>end_date = now() + duration_days
        UserSubscriptionModel->>DB: 18. INSERT INTO user_subscriptions
        activate DB
        DB-->>UserSubscriptionModel: 19. UserSubscription créé
        deactivate DB
        UserSubscriptionModel-->>SubscriptionController: 20. UserSubscription object
        deactivate UserSubscriptionModel
        
        SubscriptionController->>UserSubscriptionModel: 21. where('user_id', user.id)<br/>->where('status', 'active')<br/>->where('id', '!=', new_id)<br/>->update(['status' => 'expired'])
        activate UserSubscriptionModel
        UserSubscriptionModel->>DB: 22. UPDATE user_subscriptions SET status = 'expired'
        activate DB
        DB-->>UserSubscriptionModel: 23. Anciens abonnements désactivés
        deactivate DB
        UserSubscriptionModel-->>SubscriptionController: 24. Anciens abonnements mis à jour
        deactivate UserSubscriptionModel
        
        SubscriptionController-->>Frontend: 25. 200 OK<br/>{message: "Abonnement activé", subscription}
        Frontend-->>Utilisateur: 26. Afficher succès
    else Paiement échoué
        SubscriptionController-->>Frontend: 27. 402 Payment Required<br/>{error: "Paiement échoué"}
        Frontend-->>Utilisateur: 28. Afficher erreur + réessayer
    end
    deactivate SubscriptionController
    deactivate Frontend
    
    Note over PaymentGateway: Paiement :<br/>- Peut être via Stripe, PayPal, etc.<br/>- Transaction sécurisée<br/>- Retour immédiat (succès/échec)
```

---

## 6. Analyser un Repas (Premium)

```mermaid
sequenceDiagram
    actor PremiumUser as Utilisateur Premium
    participant Frontend as Frontend (React)
    participant NutritionController as NutritionController (Laravel)
    participant UserModel as User Model
    participant MealAnalysisModel as MealAnalysis Model
    participant EdamamService as EdamamService (Laravel)
    participant EdamamAPI as API Edamam (Externe)
    participant DB as Base de données (MySQL)

    PremiumUser->>Frontend: 1. Photographier ou décrire un repas
    activate Frontend
    
    Frontend->>NutritionController: 2. POST /api/nutrition/analyze<br/>{title, ingredients, photo}<br/>Header: Authorization: Bearer {token}
    activate NutritionController
    
    NutritionController->>NutritionController: 3. Vérifier token (auth:sanctum middleware)
    NutritionController->>UserModel: 4. auth()->user()
    activate UserModel
    UserModel->>DB: 5. SELECT user FROM token
    activate DB
    DB-->>UserModel: 6. User authentifié
    deactivate DB
    UserModel-->>NutritionController: 7. User object
    deactivate UserModel
    
    NutritionController->>UserModel: 8. hasPremiumSubscription()
    activate UserModel
    UserModel->>UserModel: 9. Vérifier user_subscriptions<br/>status = 'active' AND subscription.type = 'premium'
    UserModel->>DB: 10. SELECT user_subscriptions JOIN subscriptions<br/>WHERE user_id AND status = 'active'
    activate DB
    DB-->>UserModel: 11. Abonnement actif trouvé ou null
    deactivate DB
    UserModel->>UserModel: 12. Vérifier si Premium
    
    alt Abonnement Premium actif
        UserModel-->>NutritionController: 13. true (Premium)
    else Pas Premium
        UserModel-->>NutritionController: 14. false (pas Premium)
    end
    deactivate UserModel
    
    alt Utilisateur Premium
        NutritionController->>EdamamService: 15. analyzeMeal(ingredients, photo)
        activate EdamamService
        
        EdamamService->>EdamamService: 16. Préparer requête API<br/>(ingredients, app_id, app_key)
        EdamamService->>EdamamAPI: 17. POST /api/food-database/v2/parser<br/>{ingredients, ...}
        activate EdamamAPI
        
        EdamamAPI->>EdamamAPI: 18. Analyser ingrédients<br/>(OCR si photo, parsing si texte)
        
        alt Analyse réussie
            EdamamAPI-->>EdamamService: 19. 200 OK<br/>{nutrition: {calories, protein, carbs, fats, ...}}
        else Analyse échouée
            EdamamAPI-->>EdamamService: 20. 400 Bad Request<br/>{error: "Ingrédients non reconnus"}
        end
        deactivate EdamamAPI
        
        alt Analyse réussie
            EdamamService->>EdamamService: 21. Formater données nutritionnelles
            EdamamService-->>NutritionController: 22. Nutrition data<br/>{calories, macros, vitamines, ...}
            deactivate EdamamService
            
            NutritionController->>MealAnalysisModel: 23. create({user_id, title, ingredients, nutrition})
            activate MealAnalysisModel
            MealAnalysisModel->>DB: 24. INSERT INTO meal_analyses
            activate DB
            DB-->>MealAnalysisModel: 25. MealAnalysis créé
            deactivate DB
            MealAnalysisModel-->>NutritionController: 26. MealAnalysis object
            deactivate MealAnalysisModel
            
            NutritionController-->>Frontend: 27. 200 OK<br/>{meal_analysis, nutrition}
            Frontend->>Frontend: 28. Afficher diagrammes nutritionnels (Recharts)
            Frontend-->>PremiumUser: 29. Afficher analyse complète
        else Analyse échouée
            EdamamService-->>NutritionController: 30. Erreur API
            NutritionController-->>Frontend: 31. 400 Bad Request<br/>{error: "Impossible d'analyser le repas"}
            Frontend-->>PremiumUser: 32. Afficher erreur
        end
    else Pas Premium
        NutritionController-->>Frontend: 33. 403 Forbidden<br/>{error: "Fonctionnalité Premium uniquement"}
        Frontend-->>PremiumUser: 34. Afficher message + bouton upgrade
    end
    deactivate NutritionController
    deactivate Frontend
    
    Note over EdamamAPI: API Edamam :<br/>- Analyse nutritionnelle automatique<br/>- Supporte photos (OCR) et texte<br/>- Retourne calories, macros, vitamines<br/>- Nécessite app_id et app_key
    
    Note over UserModel: Vérification Premium :<br/>- Doit avoir un abonnement actif<br/>- Type d'abonnement = 'premium'<br/>- Status = 'active'
```

---

## 7. Créer une Vidéo (Administrateur)

```mermaid
sequenceDiagram
    actor Admin as Administrateur
    participant Frontend as Frontend (React)
    participant VideoController as VideoController (Laravel)
    participant UserModel as User Model
    participant VideoModel as Video Model
    participant DB as Base de données (MySQL)

    Admin->>Frontend: 1. Remplir formulaire création vidéo
    activate Frontend
    
    Frontend->>VideoController: 2. POST /api/videos<br/>{title, instructor, category, youtube_url, ...}<br/>Header: Authorization: Bearer {token}
    activate VideoController
    
    VideoController->>VideoController: 3. Vérifier token (auth:sanctum middleware)
    VideoController->>UserModel: 4. auth()->user()
    activate UserModel
    UserModel->>DB: 5. SELECT user FROM token
    activate DB
    DB-->>UserModel: 6. User authentifié
    deactivate DB
    UserModel-->>VideoController: 7. User object
    deactivate UserModel
    
    VideoController->>UserModel: 8. isAdmin()
    activate UserModel
    UserModel->>UserModel: 9. Vérifier user.role = 'admin'
    
    alt Rôle admin
        UserModel-->>VideoController: 10. true (admin)
    else Pas admin
        UserModel-->>VideoController: 11. false (pas admin)
    end
    deactivate UserModel
    
    alt Utilisateur admin
        VideoController->>VideoController: 12. validate(request, rules)
        
        alt Données valides
            VideoController->>VideoModel: 13. create(videoData)
            activate VideoModel
            VideoModel->>DB: 14. INSERT INTO videos
            activate DB
            DB-->>VideoModel: 15. Video créée
            deactivate DB
            VideoModel-->>VideoController: 16. Video object
            deactivate VideoModel
            
            VideoController-->>Frontend: 17. 201 Created<br/>{video}
            Frontend-->>Admin: 18. Afficher succès + rediriger
        else Données invalides
            VideoController-->>Frontend: 19. 422 Unprocessable Entity<br/>{errors: {...}}
            Frontend-->>Admin: 20. Afficher erreurs de validation
        end
    else Pas admin
        VideoController-->>Frontend: 21. 403 Forbidden<br/>{error: "Accès refusé"}
        Frontend-->>Admin: 22. Afficher erreur
    end
    deactivate VideoController
    deactivate Frontend
    
    Note over UserModel: Vérification admin :<br/>- Middleware 'admin' vérifie user.role<br/>- Seuls les admins peuvent créer/modifier/supprimer
```

---

## 📝 Notes sur les Diagrammes

### Participants Communs
- **Utilisateur/Utilisateur Premium/Administrateur** : Acteurs initiant les actions
- **Frontend (React)** : Interface utilisateur
- **Controllers (Laravel)** : Gestion des requêtes API
- **Models (Laravel)** : Logique métier et accès données
- **Base de données (MySQL)** : Stockage persistant
- **Services externes** : API Edamam, Payment Gateway

### Types de Messages
- **Requêtes HTTP** : POST, GET, PUT, DELETE
- **Appels de méthodes** : Méthodes des modèles et services
- **Requêtes SQL** : INSERT, SELECT, UPDATE

### Alternatives (alt)
- Gestion des cas de succès/échec
- Vérifications de permissions
- Conditions métier (Premium, Admin, etc.)

### Notes
- Les notes expliquent les règles métier importantes
- Les activations/désactivations montrent les périodes d'activité des participants

---

**Format :** Mermaid  
**Version :** 1.0.0  
**Date :** 2025-01-XX

