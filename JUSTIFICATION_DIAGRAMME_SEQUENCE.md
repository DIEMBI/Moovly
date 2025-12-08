# Justification du Diagramme de Séquence - Moovly

## 📋 Vue d'ensemble

Ce document explique en détail pourquoi chaque participant, message, ordre d'interaction, alternative fragment et étape a été inclus dans les diagrammes de séquence de l'application Moovly.

---

## 🎯 Justification des Participants

### 1. **Utilisateur / Utilisateur Premium** - Acteur principal

**Pourquoi cet acteur ?**
- **Raison principale :** Représente l'utilisateur final qui interagit avec l'application. C'est le point d'entrée de toutes les séquences.
- **Rôle :** Initie toutes les actions (cliquer, saisir, choisir). Sans utilisateur, pas d'interaction.
- **Nécessité métier :** Toutes les fonctionnalités sont déclenchées par une action utilisateur.

**Justification de la présence dans chaque diagramme :**
- **Inscription/Connexion :** L'utilisateur doit s'inscrire et se connecter pour utiliser l'application
- **Consulter Vidéo :** L'utilisateur clique sur une vidéo pour la regarder
- **Compléter Exercice :** L'utilisateur déclenche la complétion d'un exercice
- **Souscrire Abonnement :** L'utilisateur choisit un abonnement
- **Analyser Repas :** L'utilisateur Premium saisit un repas à analyser

**Pourquoi c'est essentiel :**
- Montre le point de vue utilisateur (UX)
- Clarifie qui initie chaque action
- Permet de comprendre le flux utilisateur complet

---

### 2. **Frontend (React)** - Interface utilisateur

**Pourquoi ce participant ?**
- **Raison principale :** Représente l'application React qui gère l'interface utilisateur et la communication avec le backend.
- **Rôle :** Reçoit les actions utilisateur, formate les requêtes API, affiche les réponses.
- **Nécessité technique :** Architecture client-serveur. Le frontend est la couche de présentation.

**Justification de la présence :**
- **Séparation des responsabilités :** Le frontend gère l'UI, le backend gère la logique métier
- **Formatage des requêtes :** Le frontend transforme les actions utilisateur en requêtes HTTP
- **Gestion de l'état :** Le frontend stocke le token d'authentification (localStorage)
- **Affichage des résultats :** Le frontend présente les données à l'utilisateur

**Pourquoi c'est essentiel :**
- Montre l'architecture réelle (React + Laravel)
- Clarifie où se fait le formatage des données
- Permet de comprendre le flux de données complet

---

### 3. **AuthController / VideoController / ExerciseController** - Contrôleurs Laravel

**Pourquoi ces participants ?**
- **Raison principale :** Représentent les contrôleurs Laravel qui gèrent les requêtes HTTP et orchestrent la logique métier.
- **Rôle :** Reçoivent les requêtes HTTP, valident les données, appellent les modèles, retournent les réponses JSON.
- **Nécessité technique :** Pattern MVC de Laravel. Les contrôleurs sont la couche de contrôle.

**Justification de la présence :**
- **Point d'entrée API :** Toutes les requêtes HTTP passent par les contrôleurs
- **Validation :** Les contrôleurs valident les données avant traitement
- **Orchestration :** Les contrôleurs coordonnent les appels aux modèles et services
- **Gestion des erreurs :** Les contrôleurs gèrent les erreurs et retournent les codes HTTP appropriés

**Exemples de contrôleurs et leur justification :**

| Contrôleur | Justification |
|------------|---------------|
| **AuthController** | Gère l'authentification (inscription, connexion, vérification email). Point d'entrée pour toutes les actions d'authentification. |
| **VideoController** | Gère les vidéos (liste, détails, vues, favoris). Vérifie les limites d'abonnement avant d'autoriser l'accès. |
| **ExerciseController** | Gère les exercices (liste, détails, complétion). Vérifie le niveau utilisateur et attribue les points. |
| **SubscriptionController** | Gère les abonnements (souscription, renouvellement, annulation). Vérifie les paiements et crée les UserSubscription. |
| **NutritionController** | Gère la nutrition avancée (analyse de repas, plans). Vérifie l'abonnement Premium et appelle l'API Edamam. |

**Pourquoi c'est essentiel :**
- Montre la structure MVC de Laravel
- Clarifie où se fait la validation et l'orchestration
- Permet de comprendre la séparation des responsabilités

---

### 4. **User Model / Video Model / Exercise Model** - Modèles Eloquent

**Pourquoi ces participants ?**
- **Raison principale :** Représentent les modèles Eloquent Laravel qui encapsulent la logique métier et l'accès aux données.
- **Rôle :** Contiennent les méthodes métier (vérifications, calculs), gèrent les relations, interagissent avec la base de données.
- **Nécessité technique :** Pattern MVC. Les modèles contiennent la logique métier et l'accès aux données.

**Justification de la présence :**
- **Logique métier :** Les modèles contiennent les méthodes de vérification (`canWatchVideo()`, `hasPremiumSubscription()`)
- **Calculs :** Les modèles effectuent les calculs (points, progression, niveau)
- **Relations :** Les modèles gèrent les relations Eloquent (hasMany, belongsTo, etc.)
- **Abstraction base de données :** Les modèles cachent les détails SQL

**Exemples de modèles et leur justification :**

| Modèle | Justification |
|--------|---------------|
| **User Model** | Contient toute la logique utilisateur (vérifications d'accès, calculs de niveau, gestion des abonnements). Essentiel pour toutes les vérifications de droits. |
| **Video Model** | Gère les vidéos (incrémentation des vues, calcul de la note moyenne). Contient les méthodes spécifiques aux vidéos. |
| **Exercise Model** | Gère les exercices (points de récompense, niveau requis). Contient les informations sur les exercices. |
| **UserSubscription Model** | Gère les abonnements utilisateur (dates, statut). Contient la logique de vérification d'activité. |
| **MealAnalysis Model** | Gère les analyses nutritionnelles. Stocke les résultats de l'API Edamam. |

**Pourquoi c'est essentiel :**
- Montre où se trouve la logique métier
- Clarifie la séparation entre contrôleurs (orchestration) et modèles (logique)
- Permet de comprendre l'architecture orientée objet

---

### 5. **Base de données (MySQL/SQLite)** - Persistance des données

**Pourquoi ce participant ?**
- **Raison principale :** Représente la base de données qui stocke toutes les données de l'application.
- **Rôle :** Persiste les données (INSERT, UPDATE, SELECT, DELETE). Source unique de vérité.
- **Nécessité technique :** Toutes les données doivent être persistées pour être réutilisables.

**Justification de la présence :**
- **Persistance :** Toutes les données créées/modifiées doivent être sauvegardées
- **Requêtes :** Toutes les lectures de données passent par la base de données
- **Transactions :** La base de données garantit la cohérence des données
- **Performance :** La base de données optimise les requêtes (index, etc.)

**Pourquoi c'est essentiel :**
- Montre où sont stockées les données
- Clarifie les opérations de persistance
- Permet de comprendre le flux de données complet

---

### 6. **Email Service** - Service d'envoi d'emails

**Pourquoi ce participant ?**
- **Raison principale :** Représente le service Laravel qui envoie les emails (codes de vérification, notifications).
- **Rôle :** Envoie les emails via le système de mail de Laravel (SMTP, Mailgun, etc.).
- **Nécessité métier :** L'inscription nécessite la vérification par email pour la sécurité.

**Justification de la présence :**
- **Sécurité :** Vérification email pour éviter les comptes frauduleux
- **Communication :** Envoi de codes de vérification et notifications
- **Asynchrone :** L'envoi d'email peut être asynchrone (queue Laravel)

**Pourquoi c'est essentiel :**
- Montre le processus de vérification email
- Clarifie que l'envoi d'email est une étape séparée
- Permet de comprendre le flux d'inscription complet

---

### 7. **Laravel Sanctum** - Authentification par tokens

**Pourquoi ce participant ?**
- **Raison principale :** Représente le système d'authentification Laravel Sanctum qui génère et valide les tokens API.
- **Rôle :** Génère des tokens sécurisés pour l'authentification API, stocke les tokens dans la base de données.
- **Nécessité technique :** Authentification stateless pour les applications SPA (Single Page Applications).

**Justification de la présence :**
- **Sécurité :** Tokens sécurisés pour l'authentification API
- **Stateless :** Pas de session serveur, chaque requête contient le token
- **Stockage :** Les tokens sont stockés dans `personal_access_tokens`

**Pourquoi c'est essentiel :**
- Montre le mécanisme d'authentification réel
- Clarifie comment les tokens sont générés et stockés
- Permet de comprendre la sécurité de l'application

---

### 8. **Payment Gateway** - Service de paiement externe

**Pourquoi ce participant ?**
- **Raison principale :** Représente le service externe de paiement (Stripe, PayPal, etc.) qui traite les paiements.
- **Rôle :** Vérifie et traite les paiements, retourne le statut (succès/échec).
- **Nécessité métier :** Les abonnements nécessitent un paiement. Le traitement est externalisé pour la sécurité.

**Justification de la présence :**
- **Sécurité :** Les données de paiement ne transitent pas par notre serveur
- **Conformité :** Respect des normes PCI-DSS (sécurité des paiements)
- **Fiabilité :** Services de paiement professionnels et fiables

**Pourquoi c'est essentiel :**
- Montre que le paiement est externalisé (sécurité)
- Clarifie que notre application ne gère pas directement les cartes bancaires
- Permet de comprendre le flux de souscription complet

---

### 9. **EdamamService / API Edamam** - Service d'analyse nutritionnelle

**Pourquoi ce participant ?**
- **Raison principale :** Représente le service externe Edamam qui analyse les repas et retourne les informations nutritionnelles.
- **Rôle :** Analyse les ingrédients (texte ou photo), retourne les calories, macros, vitamines.
- **Nécessité métier :** Fonctionnalité Premium différenciante. Analyse automatique précise.

**Justification de la présence :**
- **Valeur ajoutée Premium :** Fonctionnalité exclusive qui justifie l'abonnement Premium
- **Précision :** Analyse professionnelle avec base de données nutritionnelle complète
- **Automatisation :** Pas besoin de saisie manuelle des valeurs nutritionnelles

**Pourquoi c'est essentiel :**
- Montre l'intégration avec un service externe
- Clarifie que l'analyse est externalisée (pas développée en interne)
- Permet de comprendre le flux d'analyse nutritionnelle complet

---

## 🔄 Justification des Messages et Interactions

### Diagramme 1 : Inscription et Vérification Email

#### Message 1 : "Remplir formulaire d'inscription"

**Pourquoi ce message ?**
- **Raison principale :** Première étape de l'inscription. L'utilisateur doit fournir ses informations.
- **Justification métier :** Sans informations utilisateur, impossible de créer un compte.
- **Justification technique :** Le formulaire collecte les données nécessaires (email, password, username).

**Ordre :** Premier message car c'est l'initiation du processus.

---

#### Message 2 : "POST /api/register"

**Pourquoi ce message ?**
- **Raison principale :** Envoie les données d'inscription au backend pour traitement.
- **Justification technique :** Requête HTTP POST pour créer une nouvelle ressource (utilisateur).
- **Format :** JSON avec `{email, password, username}`

**Ordre :** Après la saisie utilisateur, avant la création en base de données.

---

#### Message 3 : "create(userData)"

**Pourquoi ce message ?**
- **Raison principale :** Crée l'utilisateur dans la base de données via Eloquent ORM.
- **Justification technique :** Méthode Eloquent standard pour créer un enregistrement.
- **Justification métier :** L'utilisateur doit être créé avant de pouvoir recevoir un code de vérification.

**Ordre :** Après la validation des données, avant l'envoi du code.

---

#### Message 4 : "INSERT INTO users"

**Pourquoi ce message ?**
- **Raison principale :** Persiste l'utilisateur dans la base de données.
- **Justification technique :** Toutes les données doivent être persistées pour être réutilisables.
- **Justification métier :** L'utilisateur doit exister en base pour être authentifié plus tard.

**Ordre :** Après la création via Eloquent, avant la génération du code.

---

#### Message 6-7 : "Générer code de vérification" et "Calculer expiration"

**Pourquoi ces messages (self-calls) ?**
- **Raison principale :** Génère un code aléatoire de 6 chiffres et calcule sa date d'expiration.
- **Justification sécurité :** Code aléatoire pour éviter les attaques par force brute.
- **Justification métier :** Le code doit expirer (15 minutes) pour limiter la fenêtre d'attaque.

**Ordre :** Après la création de l'utilisateur, avant l'envoi de l'email.

**Pourquoi self-calls :**
- Montre que la génération est interne au modèle
- Clarifie que c'est une opération locale (pas d'appel externe)

---

#### Message 11 : "sendVerificationCode(email, code)"

**Pourquoi ce message ?**
- **Raison principale :** Envoie le code de vérification par email à l'utilisateur.
- **Justification métier :** L'utilisateur doit recevoir le code pour vérifier son email.
- **Justification technique :** Service séparé pour l'envoi d'email (séparation des responsabilités).

**Ordre :** Après la génération du code, avant la réponse à l'utilisateur.

**Pourquoi un service séparé :**
- Permet de changer de service d'email facilement
- Permet l'envoi asynchrone (queue)
- Séparation des responsabilités (modèle vs service)

---

#### Message 17 : "POST /api/verify-email"

**Pourquoi ce message ?**
- **Raison principale :** Vérifie le code saisi par l'utilisateur.
- **Justification métier :** L'utilisateur doit confirmer qu'il possède l'email.
- **Justification sécurité :** Évite les comptes avec emails invalides ou volés.

**Ordre :** Après la réception du code par l'utilisateur, avant la mise à jour de `email_verified_at`.

---

#### Alternative Fragment : "Code valide et non expiré" vs "Code invalide ou expiré"

**Pourquoi cette alternative ?**
- **Raison principale :** Le code peut être valide ou invalide. Deux chemins différents.
- **Justification sécurité :** Codes expirés ou invalides doivent être rejetés.
- **Justification UX :** Messages d'erreur différents selon le cas.

**Pourquoi utiliser alt :**
- Montre les deux chemins possibles
- Clarifie les conditions de succès/échec
- Permet de comprendre la gestion des erreurs

---

### Diagramme 2 : Connexion Utilisateur

#### Message 2 : "POST /api/login"

**Pourquoi ce message ?**
- **Raison principale :** Envoie les identifiants (email, password) au backend pour authentification.
- **Justification sécurité :** Les identifiants sont vérifiés côté serveur (jamais côté client).
- **Format :** JSON avec `{email, password}`

**Ordre :** Après la saisie utilisateur, avant la vérification.

---

#### Message 3 : "where('email', email)->first()"

**Pourquoi ce message ?**
- **Raison principale :** Recherche l'utilisateur dans la base de données par email.
- **Justification technique :** Méthode Eloquent standard pour rechercher un enregistrement.
- **Justification métier :** L'utilisateur doit exister pour être authentifié.

**Ordre :** Après la réception de la requête, avant la vérification du password.

---

#### Message 6 : "Vérifier password (Hash::check)"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Vérifie que le password saisi correspond au hash stocké en base.
- **Justification sécurité :** Les passwords sont hashés (bcrypt). Impossible de les comparer directement.
- **Justification technique :** `Hash::check()` compare le password en clair avec le hash.

**Ordre :** Après la récupération de l'utilisateur, avant la génération du token.

**Pourquoi self-call :**
- Montre que la vérification est interne au modèle
- Clarifie que c'est une opération locale (pas d'appel externe)

---

#### Message 7 : "Vérifier email_verified_at"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Vérifie que l'email a été vérifié avant d'autoriser la connexion.
- **Justification sécurité :** Seuls les utilisateurs avec email vérifié peuvent se connecter.
- **Justification métier :** Évite les comptes non vérifiés (spam, fraudes).

**Ordre :** Après la vérification du password, avant la génération du token.

---

#### Message 9 : "createToken('auth-token')"

**Pourquoi ce message ?**
- **Raison principale :** Génère un token d'authentification sécurisé via Laravel Sanctum.
- **Justification sécurité :** Token unique et sécurisé pour authentifier les requêtes suivantes.
- **Justification technique :** Laravel Sanctum génère des tokens cryptographiquement sécurisés.

**Ordre :** Après la vérification des identifiants, avant le retour à l'utilisateur.

**Pourquoi Laravel Sanctum :**
- Solution légère pour SPA (pas de sessions)
- Tokens sécurisés (cryptographie)
- Intégration native avec Laravel

---

#### Message 10 : "INSERT INTO personal_access_tokens"

**Pourquoi ce message ?**
- **Raison principale :** Stocke le token dans la base de données pour validation ultérieure.
- **Justification sécurité :** Les tokens doivent être stockés pour être validés à chaque requête.
- **Justification technique :** Laravel Sanctum stocke les tokens dans `personal_access_tokens`.

**Ordre :** Après la génération du token, avant le retour à l'utilisateur.

---

#### Message 18 : "Stocker token (localStorage)"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Stocke le token côté client pour l'envoyer dans les requêtes suivantes.
- **Justification technique :** Le token doit être accessible pour les requêtes API authentifiées.
- **Justification UX :** L'utilisateur reste connecté même après fermeture du navigateur (si localStorage persiste).

**Ordre :** Après la réception du token, avant la redirection.

**Pourquoi localStorage :**
- Persiste même après fermeture du navigateur
- Accessible depuis JavaScript
- Simple à utiliser (pas de cookies)

---

### Diagramme 3 : Consulter une Vidéo (avec limite)

#### Message 2 : "GET /api/videos/{id} (avec token)"

**Pourquoi ce message ?**
- **Raison principale :** Récupère les détails d'une vidéo et vérifie les droits d'accès.
- **Justification technique :** Requête HTTP GET pour récupérer une ressource.
- **Justification sécurité :** Le token permet d'identifier l'utilisateur et vérifier ses droits.

**Ordre :** Après le clic utilisateur, avant la vérification de la limite.

---

#### Message 3 : "Vérifier token (auth:sanctum middleware)"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Vérifie que le token est valide et identifie l'utilisateur.
- **Justification sécurité :** Seuls les utilisateurs authentifiés peuvent voir les vidéos.
- **Justification technique :** Middleware Laravel qui intercepte la requête avant le contrôleur.

**Ordre :** Avant toute autre opération, première étape de sécurité.

**Pourquoi middleware :**
- Appliqué automatiquement à toutes les routes protégées
- Centralise la vérification d'authentification
- Réutilisable sur toutes les routes

---

#### Message 4 : "auth()->user()"

**Pourquoi ce message ?**
- **Raison principale :** Récupère l'utilisateur authentifié à partir du token.
- **Justification technique :** Laravel Sanctum fournit `auth()->user()` après validation du token.
- **Justification métier :** L'utilisateur est nécessaire pour vérifier les limites d'abonnement.

**Ordre :** Après la vérification du token, avant la vérification de la limite.

---

#### Message 12 : "canWatchVideo()"

**Pourquoi ce message ?**
- **Raison principale :** Vérifie si l'utilisateur peut voir la vidéo selon son type d'abonnement.
- **Justification métier :** Les utilisateurs gratuits ont une limite de 3 vidéos/jour.
- **Justification technique :** Méthode du modèle User qui encapsule la logique de vérification.

**Ordre :** Après la récupération de l'utilisateur, avant l'autorisation d'accès.

**Pourquoi dans le modèle User :**
- Logique métier liée à l'utilisateur
- Réutilisable dans plusieurs contrôleurs
- Encapsulation (DRY)

---

#### Message 14 : "getTodayVideoViewsCount()"

**Pourquoi ce message ?**
- **Raison principale :** Compte le nombre de vidéos vues aujourd'hui par l'utilisateur.
- **Justification métier :** Nécessaire pour vérifier si la limite de 3/jour est atteinte.
- **Justification technique :** Requête SQL optimisée pour compter les vues du jour.

**Ordre :** Après la récupération de l'utilisateur, avant la vérification de la limite.

**Pourquoi une méthode séparée :**
- Logique réutilisable
- Code plus lisible
- Facilite les tests unitaires

---

#### Alternative Fragment : "Peut voir la vidéo" vs "Limite atteinte"

**Pourquoi cette alternative ?**
- **Raison principale :** Deux chemins possibles selon le type d'utilisateur et le nombre de vues.
- **Justification métier :** 
  - Gratuit : Limite de 3/jour
  - Basic/Premium : Accès illimité
- **Justification UX :** Messages différents selon le cas (succès vs erreur + proposition upgrade).

**Pourquoi utiliser alt :**
- Montre clairement les deux chemins
- Clarifie les conditions d'accès
- Permet de comprendre la gestion des limitations

---

#### Message 22 : "create({user_id, video_id, viewed_at})"

**Pourquoi ce message ?**
- **Raison principale :** Enregistre la visualisation de la vidéo pour le suivi et les statistiques.
- **Justification métier :** Permet de compter les vues et de limiter l'accès gratuit.
- **Justification technique :** Crée un enregistrement dans `user_video_views`.

**Ordre :** Après l'autorisation d'accès, avant l'incrémentation des vues.

---

#### Message 26 : "increment('views')"

**Pourquoi ce message ?**
- **Raison principale :** Incrémente le compteur de vues total de la vidéo.
- **Justification métier :** Permet de connaître la popularité de la vidéo.
- **Justification technique :** Opération atomique (évite les race conditions).

**Ordre :** Après l'enregistrement de la vue utilisateur, avant le retour de la vidéo.

**Pourquoi incrémenter :**
- Statistiques de popularité
- Classement des vidéos
- Métriques pour les administrateurs

---

### Diagramme 4 : Compléter un Exercice

#### Message 2 : "POST /api/exercises/{id}/complete"

**Pourquoi ce message ?**
- **Raison principale :** Envoie la requête de complétion d'exercice au backend.
- **Justification technique :** Requête HTTP POST pour une action (complétion).
- **Justification métier :** L'utilisateur déclenche la complétion en cliquant sur un bouton.

**Ordre :** Après le clic utilisateur, avant la vérification du niveau.

---

#### Message 12 : "canCompleteExerciseLevel(exercise.level)"

**Pourquoi ce message ?**
- **Raison principale :** Vérifie que le niveau de l'utilisateur est suffisant pour compléter l'exercice.
- **Justification métier :** Les utilisateurs gratuits ne peuvent compléter que les exercices débutant.
- **Justification technique :** Méthode du modèle User qui compare les niveaux.

**Ordre :** Après la récupération de l'exercice, avant l'autorisation de complétion.

**Pourquoi cette vérification :**
- Progression structurée (pas de saut de niveaux)
- Gamification (motivation à progresser)
- Équité (tous les utilisateurs suivent la même progression)

---

#### Message 16 : "exists()" - Vérifier si déjà complété

**Pourquoi ce message ?**
- **Raison principale :** Vérifie si l'utilisateur a déjà complété cet exercice.
- **Justification métier :** Évite les complétions multiples (fraude, double comptage).
- **Justification technique :** Requête optimisée pour vérifier l'existence.

**Ordre :** Après la vérification du niveau, avant la création de UserExercise.

**Pourquoi vérifier :**
- Évite les points dupliqués
- Évite les statistiques faussées
- Maintenir l'intégrité des données

---

#### Message 20 : "create({user_id, exercise_id, completed_at, points_earned})"

**Pourquoi ce message ?**
- **Raison principale :** Crée l'enregistrement de complétion dans la table pivot `user_exercises`.
- **Justification métier :** Enregistre l'historique des exercices complétés.
- **Justification technique :** Table pivot pour la relation Many-to-Many User ↔ Exercise.

**Ordre :** Après la vérification, avant l'attribution des points.

---

#### Message 24 : "increment('points', exercise.points_reward)"

**Pourquoi ce message ?**
- **Raison principale :** Ajoute les points de récompense au total de points de l'utilisateur.
- **Justification métier :** Gamification. Les points motivent l'utilisateur.
- **Justification technique :** Opération atomique pour éviter les race conditions.

**Ordre :** Après la création de UserExercise, avant la mise à jour de la progression.

**Pourquoi attribuer des points :**
- Motivation (gamification)
- Calcul du niveau (basé sur les points)
- Engagement utilisateur

---

#### Message 28 : "increment('exercises_completed')"

**Pourquoi ce message ?**
- **Raison principale :** Incrémente le compteur d'exercices complétés.
- **Justification métier :** Statistiques de progression (nombre d'exercices complétés).
- **Justification technique :** Compteur séparé pour les statistiques (performance).

**Ordre :** Après l'attribution des points, avant la mise à jour du niveau.

**Pourquoi un compteur séparé :**
- Performance (pas besoin de compter à chaque fois)
- Statistiques rapides
- Métriques pour le dashboard

---

#### Message 32 : "updateLevelFromPoints()"

**Pourquoi ce message ?**
- **Raison principale :** Recalcule le niveau de l'utilisateur basé sur ses points totaux.
- **Justification métier :** Le niveau doit être mis à jour automatiquement quand les points changent.
- **Justification technique :** Méthode du modèle User qui compare les points avec les seuils.

**Ordre :** Après l'attribution des points, avant le retour à l'utilisateur.

**Pourquoi recalculer automatiquement :**
- Progression automatique (pas besoin d'action manuelle)
- Cohérence (niveau toujours à jour)
- Motivation (l'utilisateur voit sa progression)

**Seuils de niveau :**
- 0-100 points : Débutant
- 101-500 points : Intermédiaire
- 501-1500 points : Avancé
- 1501-5000 points : Élite
- 5001+ points : Légende

---

### Diagramme 5 : Souscrire à un Abonnement

#### Message 2 : "POST /api/subscribe"

**Pourquoi ce message ?**
- **Raison principale :** Envoie la demande de souscription au backend.
- **Justification technique :** Requête HTTP POST pour créer une ressource (UserSubscription).
- **Justification métier :** L'utilisateur choisit un abonnement et déclenche la souscription.

**Ordre :** Après le choix utilisateur, avant la vérification du paiement.

---

#### Message 8 : "findOrFail(subscription_id)"

**Pourquoi ce message ?**
- **Raison principale :** Récupère les détails de l'abonnement choisi (prix, durée, fonctionnalités).
- **Justification métier :** Les détails de l'abonnement sont nécessaires pour le paiement.
- **Justification technique :** Méthode Eloquent qui récupère l'enregistrement ou lève une exception.

**Ordre :** Après la réception de la requête, avant la vérification du paiement.

---

#### Message 12 : "processPayment(user, subscription.price)"

**Pourquoi ce message ?**
- **Raison principale :** Traite le paiement via un service externe (Stripe, PayPal, etc.).
- **Justification sécurité :** Les données de paiement ne transitent pas par notre serveur (conformité PCI-DSS).
- **Justification métier :** Le paiement doit être validé avant d'activer l'abonnement.

**Ordre :** Après la récupération de l'abonnement, avant la création de UserSubscription.

**Pourquoi externaliser le paiement :**
- Sécurité (conformité PCI-DSS)
- Fiabilité (services professionnels)
- Maintenance (pas besoin de gérer les cartes bancaires)

---

#### Alternative Fragment : "Paiement réussi" vs "Paiement échoué"

**Pourquoi cette alternative ?**
- **Raison principale :** Le paiement peut réussir ou échouer. Deux chemins différents.
- **Justification métier :** 
  - Succès : Créer l'abonnement
  - Échec : Retourner une erreur, permettre de réessayer
- **Justification UX :** Messages différents selon le cas.

**Pourquoi utiliser alt :**
- Montre les deux chemins possibles
- Clarifie la gestion des erreurs de paiement
- Permet de comprendre le flux complet

---

#### Message 16 : "create({user_id, subscription_id, start_date, end_date, status: 'active'})"

**Pourquoi ce message ?**
- **Raison principale :** Crée l'enregistrement d'abonnement utilisateur dans la base de données.
- **Justification métier :** L'abonnement doit être enregistré pour être utilisé.
- **Justification technique :** Crée un enregistrement dans `user_subscriptions`.

**Ordre :** Après la validation du paiement, avant la désactivation des anciens abonnements.

---

#### Message 17 : "Calculer dates (start_date = now(), end_date = now() + duration_days)"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Calcule les dates de début et de fin de l'abonnement.
- **Justification métier :** Les dates déterminent la durée de validité de l'abonnement.
- **Justification technique :** Calcul simple basé sur `duration_days` de l'abonnement.

**Ordre :** Avant la création de UserSubscription, pour définir les dates.

**Pourquoi self-call :**
- Calcul interne au modèle
- Logique métier simple
- Pas besoin d'appel externe

---

#### Message 21 : "UPDATE user_subscriptions SET status = 'expired'"

**Pourquoi ce message ?**
- **Raison principale :** Désactive les anciens abonnements actifs pour éviter les conflits.
- **Justification métier :** Un utilisateur ne peut avoir qu'un seul abonnement actif à la fois.
- **Justification technique :** Met à jour le statut des anciens abonnements.

**Ordre :** Après la création du nouvel abonnement, avant l'envoi de la notification.

**Pourquoi désactiver les anciens :**
- Évite les conflits (plusieurs abonnements actifs)
- Clarifie l'abonnement actuel
- Historique préservé (statut = 'expired', pas supprimé)

---

#### Message 27 : "Envoyer notification (peut échouer silencieusement)"

**Pourquoi ce message est optionnel (extend) ?**
- **Raison principale :** La notification peut être envoyée, mais ce n'est pas critique.
- **Justification métier :** Améliore l'expérience utilisateur mais n'est pas essentielle.
- **Justification technique :** Peut échouer (service email down, préférences désactivées) sans affecter la souscription.

**Ordre :** Après la création de l'abonnement, mais optionnel.

**Pourquoi optionnel :**
- La souscription est déjà créée (succès)
- L'échec de la notification ne doit pas affecter la souscription
- L'utilisateur peut voir son abonnement dans l'application

---

### Diagramme 6 : Analyser un Repas (Premium)

#### Message 2 : "POST /api/nutrition/analyze"

**Pourquoi ce message ?**
- **Raison principale :** Envoie les données du repas (ingrédients, photo) au backend pour analyse.
- **Justification technique :** Requête HTTP POST pour une action (analyse).
- **Justification métier :** L'utilisateur Premium déclenche l'analyse d'un repas.

**Ordre :** Après la saisie utilisateur, avant la vérification Premium.

---

#### Message 8 : "hasPremiumSubscription()"

**Pourquoi ce message ?**
- **Raison principale :** Vérifie que l'utilisateur a un abonnement Premium actif.
- **Justification métier :** L'analyse nutritionnelle est réservée aux utilisateurs Premium.
- **Justification technique :** Méthode du modèle User qui vérifie les abonnements actifs.

**Ordre :** Après la réception de la requête, avant l'appel à l'API Edamam.

**Pourquoi vérifier Premium :**
- Fonctionnalité différenciante (justifie le prix Premium)
- Coût de l'API Edamam (limiter aux Premium)
- Valeur ajoutée claire

---

#### Message 15 : "analyzeMeal(ingredients, photo)"

**Pourquoi ce message ?**
- **Raison principale :** Appelle le service Edamam pour analyser le repas.
- **Justification technique :** Service séparé qui encapsule l'appel à l'API Edamam.
- **Justification métier :** L'analyse est externalisée (pas développée en interne).

**Ordre :** Après la vérification Premium, avant l'appel à l'API externe.

**Pourquoi un service séparé :**
- Encapsule les détails de l'API Edamam
- Facilite les tests (mock du service)
- Permet de changer d'API facilement

---

#### Message 17 : "POST /api/food-database/v2/parser"

**Pourquoi ce message vers API externe ?**
- **Raison principale :** Appelle l'API Edamam pour analyser les ingrédients.
- **Justification métier :** Edamam a une base de données nutritionnelle complète et précise.
- **Justification technique :** API REST externe qui retourne les données nutritionnelles.

**Ordre :** Après la préparation de la requête, avant le retour des résultats.

**Pourquoi externaliser :**
- Base de données nutritionnelle complète (millions d'aliments)
- Analyse précise (calories, macros, vitamines)
- Supporte photos (OCR) et texte
- Maintenance (pas besoin de maintenir la base de données)

---

#### Message 19 : "Résultats nutritionnels"

**Pourquoi ce message de retour ?**
- **Raison principale :** Retourne les informations nutritionnelles complètes du repas.
- **Justification métier :** L'utilisateur a besoin de ces informations pour suivre sa nutrition.
- **Format :** JSON avec `{calories, protein, carbs, fats, vitamins, ...}`

**Ordre :** Après l'analyse par Edamam, avant la sauvegarde.

---

#### Message 23 : "create({user_id, title, ingredients, nutrition})"

**Pourquoi ce message ?**
- **Raison principale :** Sauvegarde l'analyse dans la base de données pour l'historique.
- **Justification métier :** L'utilisateur peut consulter l'historique de ses analyses.
- **Justification technique :** Crée un enregistrement dans `meal_analyses`.

**Ordre :** Après la réception des résultats, avant le retour à l'utilisateur.

**Pourquoi sauvegarder :**
- Historique des analyses
- Suivi nutritionnel sur le long terme
- Statistiques et graphiques

---

### Diagramme 7 : Créer une Vidéo (Administrateur)

#### Message 8 : "isAdmin()"

**Pourquoi ce message ?**
- **Raison principale :** Vérifie que l'utilisateur est administrateur.
- **Justification sécurité :** Seuls les administrateurs peuvent créer/modifier/supprimer du contenu.
- **Justification technique :** Méthode du modèle User qui vérifie `user.role = 'admin'`.

**Ordre :** Après la réception de la requête, avant la validation des données.

**Pourquoi vérifier admin :**
- Sécurité (pas de création de contenu par n'importe qui)
- Contrôle qualité (seuls les admins gèrent le contenu)
- Conformité (respect des droits d'accès)

---

#### Message 12 : "validate(request, rules)"

**Pourquoi ce message (self-call) ?**
- **Raison principale :** Valide les données avant de créer la vidéo.
- **Justification sécurité :** Évite les données invalides ou malveillantes.
- **Justification technique :** Validation Laravel standard (Form Requests).

**Ordre :** Après la vérification admin, avant la création.

**Pourquoi valider :**
- Sécurité (évite les injections SQL, XSS)
- Intégrité des données (format correct)
- Expérience utilisateur (messages d'erreur clairs)

---

## 🔀 Justification de l'Ordre des Messages

### Principe général : Du général au spécifique

**Ordre logique des interactions :**

1. **Action utilisateur** (initiation)
2. **Requête HTTP** (communication)
3. **Vérification sécurité** (token, admin, Premium)
4. **Récupération données** (modèles, base de données)
5. **Vérification métier** (droits, limites, niveaux)
6. **Traitement** (création, mise à jour, calculs)
7. **Persistance** (sauvegarde en base de données)
8. **Réponse** (retour à l'utilisateur)

**Pourquoi cet ordre ?**
- **Sécurité d'abord :** Vérifications avant traitement
- **Performance :** Récupération des données nécessaires avant traitement
- **Cohérence :** Traitement après validation
- **UX :** Réponse rapide après traitement

---

### Exemple : Ordre dans "Compléter un Exercice"

**Séquence logique :**

1. **Utilisateur → Frontend :** "Cliquer 'Compléter l'exercice'"
   - **Pourquoi en premier :** Action utilisateur (initiation)

2. **Frontend → ExerciseController :** "POST /api/exercises/{id}/complete"
   - **Pourquoi ensuite :** Communication avec le backend

3. **ExerciseController :** "Vérifier token"
   - **Pourquoi ensuite :** Sécurité (authentification)

4. **ExerciseController → UserModel :** "auth()->user()"
   - **Pourquoi ensuite :** Récupération de l'utilisateur (nécessaire pour les vérifications)

5. **ExerciseController → ExerciseModel :** "findOrFail(id)"
   - **Pourquoi ensuite :** Récupération de l'exercice (nécessaire pour vérifier le niveau)

6. **ExerciseController → UserModel :** "canCompleteExerciseLevel()"
   - **Pourquoi ensuite :** Vérification métier (niveau suffisant)

7. **ExerciseController → UserExerciseModel :** "create()"
   - **Pourquoi ensuite :** Traitement (création de l'enregistrement)

8. **UserExerciseModel → DB :** "INSERT INTO user_exercises"
   - **Pourquoi ensuite :** Persistance (sauvegarde)

9. **ExerciseController → UserModel :** "increment('points')"
   - **Pourquoi ensuite :** Traitement (attribution des points)

10. **ExerciseController → UserModel :** "increment('exercises_completed')"
    - **Pourquoi ensuite :** Traitement (mise à jour statistiques)

11. **ExerciseController → UserModel :** "updateLevelFromPoints()"
    - **Pourquoi ensuite :** Traitement (recalcul niveau)

12. **ExerciseController → Frontend :** "200 OK {points_earned, new_level}"
    - **Pourquoi en dernier :** Réponse à l'utilisateur

**Pourquoi cet ordre spécifique :**
- **Sécurité avant tout :** Token vérifié avant traitement
- **Données nécessaires :** User et Exercise récupérés avant vérifications
- **Vérifications avant traitement :** Niveau vérifié avant création
- **Traitement séquentiel :** Création → Points → Statistiques → Niveau
- **Réponse en dernier :** Après tout le traitement

---

## 🔀 Justification des Alternative Fragments

### Alternative Fragment : "Code valide" vs "Code invalide"

**Pourquoi cette alternative ?**
- **Raison principale :** Le code peut être valide ou invalide. Deux chemins différents.
- **Justification métier :** 
  - Valide : Email vérifié, utilisateur peut se connecter
  - Invalide : Erreur, utilisateur doit réessayer
- **Justification UX :** Messages différents selon le cas.

**Structure de l'alternative :**
```
alt Code valide et non expiré
    UPDATE users SET email_verified_at = now()
    Email vérifié
else Code invalide ou expiré
    Erreur : Code invalide
end
```

**Pourquoi utiliser alt :**
- Montre clairement les deux chemins possibles
- Clarifie les conditions de succès/échec
- Permet de comprendre la gestion des erreurs

---

### Alternative Fragment : "Peut voir la vidéo" vs "Limite atteinte"

**Pourquoi cette alternative ?**
- **Raison principale :** L'utilisateur peut ou ne peut pas voir la vidéo selon son abonnement et ses vues.
- **Justification métier :**
  - Peut voir : Afficher la vidéo, enregistrer la vue
  - Limite atteinte : Erreur, proposer upgrade
- **Justification UX :** Expérience différente selon le cas.

**Structure de l'alternative :**
```
alt Peut voir la vidéo
    INSERT UserVideoView
    increment('views')
    Retour vidéo
    Afficher vidéo
else Limite atteinte
    Erreur (limite 3/jour)
    Afficher message + bouton upgrade
end
```

**Pourquoi utiliser alt :**
- Montre les deux chemins possibles
- Clarifie les conditions d'accès
- Permet de comprendre la gestion des limitations

---

### Alternative Fragment : "Paiement réussi" vs "Paiement échoué"

**Pourquoi cette alternative ?**
- **Raison principale :** Le paiement peut réussir ou échouer. Deux chemins différents.
- **Justification métier :**
  - Réussi : Créer l'abonnement, désactiver anciens, envoyer notification
  - Échoué : Erreur, permettre de réessayer
- **Justification UX :** Messages différents selon le cas.

**Structure de l'alternative :**
```
alt Paiement réussi
    INSERT UserSubscription
    UPDATE anciens abonnements
    Notification (optionnel)
    Confirmation
else Paiement échoué
    Erreur paiement
    Afficher erreur + réessayer
end
```

**Pourquoi utiliser alt :**
- Montre les deux chemins possibles
- Clarifie la gestion des erreurs de paiement
- Permet de comprendre le flux complet

---

## 📊 Résumé des Justifications

### Participants (9 types)

| Participant | Justification principale |
|-------------|------------------------|
| **Utilisateur** | Point d'entrée de toutes les interactions |
| **Frontend (React)** | Interface utilisateur, formatage requêtes |
| **Contrôleurs Laravel** | Point d'entrée API, orchestration, validation |
| **Modèles Eloquent** | Logique métier, accès données, relations |
| **Base de données** | Persistance des données |
| **Email Service** | Envoi d'emails (codes, notifications) |
| **Laravel Sanctum** | Authentification par tokens |
| **Payment Gateway** | Traitement des paiements (externe) |
| **API Edamam** | Analyse nutritionnelle (externe) |

### Messages et Interactions

**Types de messages et leur justification :**

| Type de message | Justification |
|----------------|---------------|
| **Requêtes HTTP** | Communication frontend ↔ backend |
| **Appels méthodes** | Logique métier dans les modèles |
| **Requêtes SQL** | Accès aux données |
| **Self-calls** | Opérations internes (calculs, validations) |
| **Appels externes** | Services externes (email, paiement, API) |

### Ordre des Messages

**Principe :** Sécurité → Données → Vérifications → Traitement → Persistance → Réponse

**Justification :**
- Sécurité d'abord (token, admin, Premium)
- Données nécessaires avant traitement
- Vérifications avant traitement
- Traitement séquentiel logique
- Réponse en dernier

### Alternative Fragments

**Utilisés pour :**
- Conditions de succès/échec
- Gestion des erreurs
- Chemins différents selon les droits
- Options conditionnelles

**Justification :**
- Montre clairement les différents chemins
- Clarifie les conditions
- Permet de comprendre la gestion des erreurs

---

## 🎯 Conclusion

**Chaque élément du diagramme de séquence a été choisi pour :**
1. **Réfléter l'architecture réelle** (React + Laravel + Services externes)
2. **Montrer le flux de données complet** (de l'utilisateur à la base de données)
3. **Clarifier les responsabilités** (qui fait quoi)
4. **Expliquer la logique métier** (vérifications, calculs, persistance)
5. **Démontrer la sécurité** (authentification, validation, vérifications)

**Les diagrammes de séquence reflètent fidèlement le fonctionnement réel de l'application Moovly et permettent de comprendre le flux complet de chaque fonctionnalité.**

---

**Date de création :** 2025-01-XX  
**Version :** 1.0  
**Statut :** ✅ Documentation complète

