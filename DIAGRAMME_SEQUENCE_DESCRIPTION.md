# Diagramme de Séquence - Moovly
## Description des Scénarios

## Vue d'ensemble

Ce document décrit les 6 scénarios principaux du diagramme de séquence de l'application Moovly, montrant les interactions entre les différents composants du système.

---

## Scénario 1 : Inscription et Connexion

### Objectif
Permettre à un nouvel utilisateur de créer un compte, vérifier son email et se connecter à l'application.

### Participants
- **Utilisateur** : L'utilisateur final
- **Interface React** : Frontend de l'application
- **API Laravel** : Backend de l'application
- **Base de Données** : Stockage des données
- **Service Email** : Envoi d'emails de vérification

### Flux principal

1. **Inscription** :
   - L'utilisateur saisit ses informations
   - Le frontend envoie une requête POST à `/api/register`
   - Le backend valide les données et génère un code de vérification
   - Un utilisateur est créé en base de données
   - Un email avec le code est envoyé

2. **Vérification de l'email** :
   - L'utilisateur saisit le code reçu
   - Le frontend envoie une requête POST à `/api/verify-email`
   - Le backend vérifie le code
   - L'email est marqué comme vérifié

3. **Connexion** :
   - L'utilisateur saisit ses identifiants
   - Le frontend envoie une requête POST à `/api/login`
   - Le backend vérifie les identifiants
   - Un token Sanctum est généré et retourné
   - Le token est stocké côté frontend

### Points clés
- Utilisation de Laravel Sanctum pour l'authentification
- Code de vérification avec expiration
- Token stocké pour les requêtes suivantes

---

## Scénario 2 : Consultation d'une Vidéo (Utilisateur Gratuit)

### Objectif
Permettre à un utilisateur gratuit de consulter une vidéo, en respectant la limite de 3 vidéos par jour.

### Participants
- **Utilisateur Gratuit** : Utilisateur sans abonnement
- **Interface React** : Frontend
- **API Laravel** : Backend
- **Modèle User** : Logique métier utilisateur
- **Modèle Video** : Données vidéo
- **Base de Données** : Stockage

### Flux principal

1. L'utilisateur clique sur une vidéo
2. Le frontend demande la vidéo via GET `/api/videos/{id}`
3. Le backend vérifie le token Sanctum
4. Le backend récupère l'utilisateur
5. **Vérification de la limite** : `canWatchVideo()`
   - Compte les vidéos vues aujourd'hui
   - Vérifie si < 3 (pour utilisateur gratuit)
6. Si autorisé :
   - Récupère la vidéo
   - Enregistre la vue (UserVideoView)
   - Retourne les données vidéo
7. Le frontend affiche la vidéo

### Points clés
- Limite de 3 vidéos/jour pour les utilisateurs gratuits
- Illimité pour Basic et Premium
- Enregistrement de chaque vue pour statistiques

---

## Scénario 3 : Souscription à un Abonnement

### Objectif
Permettre à un utilisateur de souscrire à un abonnement (Basic ou Premium).

### Participants
- **Utilisateur** : Utilisateur souhaitant s'abonner
- **Interface React** : Frontend
- **API Laravel** : Backend
- **Service Paiement** : Traitement du paiement
- **Modèle Subscription** : Données abonnement
- **Base de Données** : Stockage
- **Service Notification** : Envoi de notifications

### Flux principal

1. L'utilisateur sélectionne un abonnement
2. Le frontend envoie POST `/api/subscriptions/subscribe`
3. Le backend vérifie le token
4. Le backend récupère les détails de l'abonnement
5. **Vérification du paiement** :
   - Appel au service de paiement
   - Validation de la carte
   - Débit du montant
6. Si paiement validé :
   - Création de UserSubscription
   - Envoi d'une notification (extension conditionnelle)
7. Retour de confirmation

### Points clés
- Vérification du paiement obligatoire (include)
- Notification conditionnelle (extend)
- Dates de début/fin d'abonnement

---

## Scénario 4 : Compléter un Exercice

### Objectif
Permettre à un utilisateur de compléter un exercice et d'obtenir des points, avec vérification du niveau.

### Participants
- **Utilisateur** : Utilisateur complétant un exercice
- **Interface React** : Frontend
- **API Laravel** : Backend
- **Modèle User** : Logique utilisateur
- **Modèle Exercise** : Données exercice
- **Base de Données** : Stockage

### Flux principal

1. L'utilisateur marque un exercice comme complété
2. Le frontend envoie POST `/api/exercises/{id}/complete`
3. Le backend vérifie le token
4. Récupération de l'utilisateur et de l'exercice
5. **Vérification du niveau** : `canCompleteExerciseLevel()`
   - Gratuit : débutant uniquement
   - Basic : débutant + intermédiaire
   - Premium : tous niveaux

6. **Si niveau autorisé** :
   - Création de UserExercise
   - Attribution de points
   - Calcul du nouveau niveau
   - Mise à jour de la progression

7. **Si niveau insuffisant** :
   - Retour d'erreur

### Points clés
- Vérification du niveau obligatoire (include)
- Attribution automatique de points
- Calcul automatique du niveau selon les points
- Mise à jour de la progression

---

## Scénario 5 : Créer une Session de Coaching (Premium)

### Objectif
Permettre à un utilisateur Premium de créer une session de coaching personnalisé.

### Participants
- **Utilisateur Premium** : Utilisateur avec abonnement Premium
- **Interface React** : Frontend
- **API Laravel** : Backend
- **Modèle User** : Vérification Premium
- **Modèle CoachingSession** : Données session
- **Base de Données** : Stockage

### Flux principal

1. L'utilisateur crée une nouvelle session
2. Le frontend envoie POST `/api/coaching/sessions`
3. Le backend vérifie le token
4. Récupération de l'utilisateur
5. **Vérification Premium** : `hasPremiumSubscription()`
   - Vérifie l'abonnement actif
   - Vérifie que c'est Premium

6. **Si Premium actif** :
   - Validation des données
   - Création de la session
   - Retour de confirmation

7. **Si pas Premium** :
   - Retour d'erreur

### Points clés
- Vérification Premium obligatoire (include)
- Accès réservé aux utilisateurs Premium
- Stockage des objectifs et progression en JSON

---

## Scénario 6 : Analyser un Repas (Premium)

### Objectif
Permettre à un utilisateur Premium d'analyser un repas via l'API Edamam.

### Participants
- **Utilisateur Premium** : Utilisateur avec abonnement Premium
- **Interface React** : Frontend
- **API Laravel** : Backend
- **Modèle User** : Vérification Premium
- **Service Edamam** : API externe d'analyse nutritionnelle
- **Modèle MealAnalysis** : Stockage des analyses
- **Base de Données** : Stockage

### Flux principal

1. L'utilisateur saisit un repas à analyser
2. Le frontend envoie POST `/api/nutrition/analyze`
3. Le backend vérifie le token
4. Récupération de l'utilisateur
5. **Vérification Premium** : `hasPremiumSubscription()`

6. **Si Premium actif** :
   - Appel à l'API Edamam (include)
   - Récupération de l'analyse nutritionnelle
   - Enregistrement de l'analyse (MealAnalysis)
   - Retour des résultats

7. **Si pas Premium** :
   - Retour d'erreur

### Points clés
- Vérification Premium obligatoire (include)
- Appel API externe Edamam (include)
- Stockage des macros et calories
- Accès réservé aux utilisateurs Premium

---

## Résumé des relations utilisées

### Relations Include (toujours exécutées)
- Vérification du token Sanctum
- Vérification de la limite vidéo
- Vérification du niveau exercice
- Vérification du paiement
- Vérification Premium
- Appel API Edamam

### Relations Extend (conditionnelles)
- Notification d'abonnement (si préférences activées)

---

## Technologies utilisées

- **Frontend** : React 19 avec Context API
- **Backend** : Laravel 12 avec Sanctum
- **Base de données** : SQLite/MySQL
- **API externe** : Edamam pour la nutrition
- **Authentification** : Laravel Sanctum (tokens)

---

## Points d'attention

1. **Sécurité** : Toutes les requêtes nécessitent un token Sanctum valide
2. **Limites** : Respect des limites selon le type d'abonnement
3. **Vérifications** : Vérifications systématiques avant chaque action
4. **Notifications** : Envoi conditionnel selon les préférences
5. **API externe** : Gestion des erreurs pour les appels externes

