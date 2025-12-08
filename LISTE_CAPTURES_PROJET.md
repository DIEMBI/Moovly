# 📸 LISTE DES CAPTURES DU PROJET MOOVLY

## 📋 Vue d'ensemble

**Total de captures :** 10 captures d'écran  
**Objectif :** Documenter visuellement les interfaces et fonctionnalités de l'application Moovly

---

## 📸 CAPTURE 1 : ECRAN DE CONNEXION / INSCRIPTION

### Informations générales
- **Titre :** Ecran de connexion / inscription
- **Où placer dans le mémoire :** Chapitre 2, Section 2.1.3 (Besoins fonctionnels - Authentification & Profil)
- **Légende :** "Capture 1 : Ecran de connexion / inscription"

### Composants concernés
- **Frontend :** `LoginForm.js` et `RegisterForm.js`
- **Backend :** `AuthController.php`

### Comment capturer
1. **Connexion :**
   - Accéder à la page de connexion (`/login`)
   - Afficher le formulaire avec les champs :
     - Username
     - Password
     - Bouton "Se connecter"
   - Interface avec logo Moovly et design Ant Design

2. **Inscription :**
   - Accéder à la page d'inscription (`/register`)
   - Afficher le formulaire avec les champs :
     - First Name
     - Last Name
     - Username
     - Email
     - Password
     - Confirm Password
     - Checkbox "Remember me"
   - Bouton "S'inscrire"

### Éléments à mettre en évidence
- ✅ Design moderne avec Ant Design
- ✅ Logo de l'application
- ✅ Formulaire responsive
- ✅ Validation des champs

---

## 📸 CAPTURE 2 : INTERFACE DE GESTION DE PROFIL UTILISATEUR

### Informations générales
- **Titre :** Interface de gestion de profil utilisateur
- **Où placer dans le mémoire :** Chapitre 2, Section 2.1.3 (Besoins fonctionnels - Authentification & Profil)
- **Légende :** "Capture 2 : Interface de gestion de profil utilisateur"

### Composants concernés
- **Frontend :** `UserProfile.js`
- **Backend :** `UserController.php::updateProfile()`

### Comment capturer
1. Se connecter avec un compte utilisateur
2. Accéder à la page "Mon Profil" (via le menu ou directement)
3. Afficher la carte avec :
   - **Informations utilisateur :**
     - Avatar/Photo de profil
     - Nom complet
     - Username
     - Email
     - Date de naissance
     - Téléphone
   - **Informations fitness :**
     - Poids
     - Taille
     - IMC (calculé automatiquement)
     - Catégorie IMC
     - Âge (calculé)
   - **Bouton "Modifier profil"**

### Éléments à mettre en évidence
- ✅ Affichage des informations personnelles
- ✅ Calcul automatique de l'IMC
- ✅ Interface claire et organisée
- ✅ Bouton de modification

---

## 📸 CAPTURE 3 : MENU PRINCIPAL AVEC NAVIGATION

### Informations générales
- **Titre :** Menu principal avec navigation
- **Où placer dans le mémoire :** Chapitre 3, Section 3.1.2 (Architecture frontend – Composants React)
- **Légende :** "Capture 3 : Menu principal avec navigation"

### Composants concernés
- **Frontend :** `Dashboard.js` (fonction `getMenuItems()`)

### Comment capturer

#### Option 1 : Menu utilisateur gratuit
1. Se connecter avec un compte gratuit
2. Afficher le menu latéral avec les sections :
   - Tableau de bord
   - Niveaux (Niveaux, Exercice)
   - Vidéos (Vidéos populaires)
   - Abonnements (Abonnement utilisateur)
   - Notifications (Mes notifications)
   - Aide et support

#### Option 2 : Menu utilisateur Basic
1. Se connecter avec un compte Basic
2. Afficher le menu avec sections supplémentaires :
   - Communauté (Utilisateurs populaires)
   - Vidéos (Vidéos populaires, Mes favoris)

#### Option 3 : Menu utilisateur Premium (RECOMMANDÉ)
1. Se connecter avec un compte Premium
2. Afficher le menu complet avec :
   - Tableau de bord
   - Communauté (Utilisateurs populaires)
   - Niveaux (Niveaux, Exercice)
   - Vidéos (Vidéos populaires, Mes favoris)
   - Abonnements (Abonnement utilisateur)
   - **Nutrition avancée** (Premium uniquement)
   - **Coaching personnalisé** (Premium uniquement)
   - Notifications (Mes notifications)
   - Aide et support

#### Option 4 : Menu administrateur
1. Se connecter avec un compte admin
2. Afficher le menu avec sections admin :
   - Tableau de bord
   - **Gestion des utilisateurs** (Utilisateurs, Utilisateurs populaires)
   - Niveaux (Niveaux, Exercice, **Gestion des exercices**)
   - Vidéos (Vidéos populaires, **Gestion des vidéos**)
   - Abonnements (Abonnement utilisateur, **Ajouter un abonnement**)
   - Notifications (Mes notifications, **Gestion des notifications**, **Gestion des avis**)
   - Aide et support

### Éléments à mettre en évidence
- ✅ Menu latéral avec icônes Ant Design
- ✅ Navigation hiérarchique (sections avec sous-menus)
- ✅ Différenciation selon le type d'utilisateur
- ✅ Sections Premium visibles uniquement pour les abonnés Premium
- ✅ Sections Admin visibles uniquement pour les administrateurs

### Recommandation
**Capturer avec un compte Premium** pour avoir la vue la plus complète du menu.

---

## 📸 CAPTURE 4 : LISTE DES VIDÉOS / SÉANCES DISPONIBLES

### Informations générales
- **Titre :** Liste des vidéos / séances disponibles
- **Où placer dans le mémoire :** Chapitre 3, Section 3.1.2 (Architecture frontend)
- **Légende :** "Capture 4 : Liste des vidéos / séances disponibles"

### Composants concernés
- **Frontend :** `PopularVideos.js`
- **Backend :** `VideoController.php::index()`

### Comment capturer
1. Se connecter avec n'importe quel compte (gratuit, Basic, Premium ou Admin)
2. Accéder à "Vidéos" > "Vidéos populaires"
3. Afficher la page avec :
   - **Titre :** "Vidéos Populaires"
   - **Barre de recherche** (recherche par titre, instructeur, catégorie)
   - **Filtre par catégorie** (Select avec toutes les catégories)
   - **Grille de vidéos** (cartes avec :
     - Miniature/Thumbnail
     - Titre de la vidéo
     - Instructeur
     - Catégorie (Tag)
     - Description (avec ellipsis)
     - Note moyenne (Rate) et nombre d'avis
     - Bouton "Regarder"
     - Bouton "Favoris" (si utilisateur a un abonnement)
     - Bouton "Voir les avis" (si utilisateur a un abonnement)

### Éléments à mettre en évidence
- ✅ Interface de recherche et filtrage
- ✅ Affichage en grille responsive
- ✅ Informations complètes sur chaque vidéo
- ✅ Actions disponibles (Regarder, Favoris, Avis)
- ✅ **Important :** Tous les utilisateurs voient la même liste de vidéos (les restrictions d'accès se font lors de la lecture)

---

## 📸 CAPTURE 5 : INTERFACE DE LECTURE VIDÉO

### Informations générales
- **Titre :** Interface de lecture vidéo
- **Où placer dans le mémoire :** Chapitre 3, Section 3.1.2 (Architecture frontend)
- **Légende :** "Capture 5 : Interface de lecture vidéo"

### Composants concernés
- **Frontend :** `PopularVideos.js` (modal de lecture)
- **Backend :** `VideoController.php::show()`

### Comment capturer

#### Option 1 : Lecture complète (utilisateur Premium/Basic)
1. Se connecter avec un compte Premium ou Basic
2. Accéder à "Vidéos" > "Vidéos populaires"
3. Cliquer sur "Regarder" pour une vidéo
4. Afficher la modal avec :
   - **Titre de la vidéo**
   - **Iframe YouTube** (lecture complète)
   - **Bouton de fermeture**

#### Option 2 : Preview 30 secondes (utilisateur gratuit)
1. Se connecter avec un compte gratuit
2. Accéder à "Vidéos" > "Vidéos populaires"
3. Cliquer sur "Regarder" pour une vidéo Premium exclusive
4. Afficher la modal avec :
   - **Titre de la vidéo**
   - **Iframe YouTube** (lecture pendant 30 secondes)
   - **Message d'upgrade** après 30 secondes :
     - "Cette vidéo est réservée aux abonnés Premium"
     - "Mettez à niveau votre abonnement pour accéder à tout le contenu"
     - Bouton "Voir les abonnements"
   - **Bouton de fermeture**

### Éléments à mettre en évidence
- ✅ Modal Ant Design avec iframe YouTube
- ✅ Gestion du preview mode (30 secondes pour les utilisateurs gratuits)
- ✅ Message d'upgrade pour les vidéos Premium
- ✅ Interface responsive

### Recommandation
**Capturer les deux scénarios** (lecture complète et preview) pour montrer la différence d'accès selon l'abonnement.

---

## 📸 CAPTURE 6 : ECRAN DE SUIVI DES PERFORMANCES

### Informations générales
- **Titre :** Ecran de suivi des performances
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.8 (Dashboard et statistiques)
- **Légende :** "Capture 6 : Ecran de suivi des performances"

### Composants concernés
- **Frontend :** `Table.js`
- **Backend :** `DashboardController.php`

### Comment capturer
1. Se connecter avec un compte utilisateur (gratuit, Basic ou Premium)
2. Accéder au "Tableau de bord"
3. Afficher la page avec :

   **Statistiques principales (4 cartes) :**
   - Utilisateurs actifs (avec changement hebdomadaire)
   - Sessions aujourd'hui
   - Calories brûlées
   - Temps d'entraînement

   **Objectifs hebdomadaires (si utilisateur non-admin) :**
   - Cardio : X/5 séances (avec Progress bar)
   - Musculation : X/4 séances (avec Progress bar)
   - Flexibilité : X/3 séances (avec Progress bar)

   **Classement communautaire (si utilisateur a un abonnement) :**
   - Top 10 des utilisateurs
   - Points et exercices complétés
   - Badges/rangs

   **Activités récentes (si utilisateur a un abonnement) :**
   - Liste des 20 dernières activités
   - Type d'activité (Cardio, Musculation, Flexibilité)
   - Utilisateur et date

### Éléments à mettre en évidence
- ✅ Statistiques visuelles avec Ant Design (Statistic, Progress)
- ✅ Objectifs hebdomadaires avec barres de progression
- ✅ Classement communautaire (si accessible)
- ✅ Activités récentes (si accessible)

---

## 📸 CAPTURE 7 : SYSTÈME DE NOTIFICATION

### Informations générales
- **Titre :** Système de notification
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.7 (Système de notifications)
- **Légende :** "Capture 7 : Système de notification"

### Composants concernés
- **Frontend :** `Notification.js`
- **Backend :** `NotificationController.php`

### Comment capturer
1. Se connecter avec un compte utilisateur
2. Accéder à "Notifications" > "Mes notifications"
3. Afficher la page avec deux colonnes :

   **Colonne gauche (Notifications récentes) :**
   - Liste des notifications avec :
     - Type (success, info, warning, error, update, community, video)
     - Titre
     - Message
     - Date
     - Badge "Non lu" (si applicable)
     - Bouton "Marquer comme lu"
   - Bouton "Tout marquer comme lu"
   - Pagination

   **Colonne droite (Paramètres notifications) :**
   - Switch "Notifications push"
   - Switch "Notifications email"
   - Checkboxes pour les types de notifications :
     - Notifications de succès
     - Notifications d'information
     - Notifications d'avertissement
     - Notifications d'erreur
     - Notifications de mise à jour
     - Notifications communautaires
     - Notifications vidéo
   - Bouton "Sauvegarder les Paramètres"

### Éléments à mettre en évidence
- ✅ Liste des notifications avec badges de lecture
- ✅ Paramètres de préférences utilisateur
- ✅ Interface en deux colonnes
- ✅ Gestion des types de notifications

### Note
Si l'utilisateur est admin, il verra également la section "Gestion des notifications" dans le menu pour créer des notifications globales.

---

## 📸 CAPTURE 8 : INTERFACE DES PROGRAMMES PERSONNALISÉS

### Informations générales
- **Titre :** Interface des programmes personnalisés
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.6 (Coaching personnalisé - Premium)
- **Légende :** "Capture 8 : Interface des programmes personnalisés"

### Composants concernés
- **Frontend :** `Coaching.js` (onglet "Plan d'entraînement")
- **Backend :** `WorkoutPlanController.php`

### Comment capturer
1. **Se connecter avec un compte Premium** (obligatoire)
2. Accéder à "Coaching personnalisé"
3. Sélectionner l'onglet "Plan d'entraînement"
4. Afficher la page avec :

   **En-tête avec statistiques (4 cartes) :**
   - Sessions complétées
   - Sessions à venir
   - Taux de complétion
   - Objectifs atteints

   **Plan d'entraînement personnalisé :**
   - Grille de 7 cartes (une par jour de la semaine)
   - Chaque carte contient :
     - Jour de la semaine (Lundi, Mardi, etc.)
     - Type d'entraînement (Cardio, Musculation, Flexibilité, Repos)
     - Durée
     - Statut (Complété, En cours, À faire)
     - Bouton "Marquer comme complété"
   - Boutons "Créer un plan" ou "Modifier le plan"

   **Vidéos d'entraînement recommandées :**
   - Liste de vidéos recommandées par jour
   - Miniatures et titres

   **Exercices recommandés :**
   - Liste d'exercices avec descriptions

   **Conseils du coach :**
   - Liste de conseils personnalisés

   **Graphique de progression hebdomadaire :**
   - BarChart (Recharts) montrant la progression

### Éléments à mettre en évidence
- ✅ Planning hebdomadaire personnalisé
- ✅ Statistiques de coaching
- ✅ Vidéos et exercices recommandés
- ✅ Graphique de progression
- ✅ **Important :** Accessible uniquement aux abonnés Premium

### Note
Si l'utilisateur n'a pas de plan, afficher un message "Vous n'avez pas encore de plan d'entraînement personnalisé" avec un bouton "Créer un plan".

---

## 📸 CAPTURE 9 : TABLEAU DE BORD D'UTILISATEUR

### Informations générales
- **Titre :** Tableau de bord d'utilisateur
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.8 (Dashboard et statistiques)
- **Légende :** "Capture 9 : Tableau de bord d'utilisateur"

### Composants concernés
- **Frontend :** `Table.js` (même composant que Capture 6)
- **Backend :** `DashboardController.php`

### Comment capturer
1. Se connecter avec un compte utilisateur ayant un abonnement (Basic ou Premium)
2. Accéder au "Tableau de bord"
3. Afficher la page avec focus sur les **fonctionnalités communautaires** :

   **Statistiques principales** (comme Capture 6)

   **Classement communautaire :**
   - Top 10 des utilisateurs
   - Points et exercices complétés
   - Badges/rangs
   - **Mettre en évidence cette section**

   **Activités récentes :**
   - Liste des 20 dernières activités de la communauté
   - Type d'activité (Cardio, Musculation, Flexibilité)
   - Utilisateur et date
   - **Mettre en évidence cette section**

### Éléments à mettre en évidence
- ✅ **Différenciation avec Capture 6 :** Focus sur les fonctionnalités communautaires
- ✅ Classement communautaire (accès réservé aux abonnés)
- ✅ Activités récentes de la communauté
- ✅ Statistiques personnelles

### Note
**Capture 6 et Capture 9 utilisent le même composant** (`Table.js`). Pour les différencier :
- **Capture 6 :** Focus sur les statistiques et objectifs personnels
- **Capture 9 :** Focus sur le classement communautaire et les activités récentes

---

## 📸 CAPTURE 10 : PARAMÈTRE ET GESTION DU PROFIL

### Informations générales
- **Titre :** Paramètre et gestion du profil
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.1 (Authentification et gestion des utilisateurs)
- **Légende :** "Capture 10 : Paramètre et gestion du profil"

### Composants concernés
- **Frontend :** `UserProfile.js` (modal de modification)
- **Backend :** `UserController.php::updateProfile()`

### Comment capturer
1. Se connecter avec un compte utilisateur
2. Accéder à "Mon Profil"
3. Cliquer sur "Modifier profil"
4. Afficher la **modal de modification** avec le formulaire :

   **Champs du formulaire :**
   - First Name
   - Last Name
   - Username
   - Email
   - Date of Birth (DatePicker)
   - Phone
   - Gender (Select : Homme, Femme, Autre)
   - Weight (Poids en kg)
   - Height (Taille en cm)
   - Bouton "Annuler"
   - Bouton "Enregistrer"

### Éléments à mettre en évidence
- ✅ Modal Ant Design avec formulaire
- ✅ Validation des champs
- ✅ DatePicker pour la date de naissance
- ✅ Select pour le genre
- ✅ **Différenciation avec Capture 2 :** Capture 2 = affichage, Capture 10 = modification

### Note
**Capture 2 et Capture 10 utilisent le même composant** (`UserProfile.js`). Pour les différencier :
- **Capture 2 :** Affichage du profil (carte avec informations)
- **Capture 10 :** Modal de modification du profil (formulaire)

---

## 📊 RÉCAPITULATIF DES CAPTURES

| # | Titre | Chapitre | Section | Composant Frontend | Statut |
|---|-------|----------|---------|-------------------|--------|
| **1** | Ecran de connexion / inscription | Chapitre 2 | 2.1.3 | `LoginForm.js`, `RegisterForm.js` | ✅ |
| **2** | Interface de gestion de profil utilisateur | Chapitre 2 | 2.1.3 | `UserProfile.js` (affichage) | ✅ |
| **3** | Menu principal avec navigation | Chapitre 3 | 3.1.2 | `Dashboard.js` | ✅ |
| **4** | Liste des vidéos / séances disponibles | Chapitre 3 | 3.1.2 | `PopularVideos.js` | ✅ |
| **5** | Interface de lecture vidéo | Chapitre 3 | 3.1.2 | `PopularVideos.js` (modal) | ✅ |
| **6** | Ecran de suivi des performances | Chapitre 4 | 4.2.8 | `Table.js` | ✅ |
| **7** | Système de notification | Chapitre 4 | 4.2.7 | `Notification.js` | ✅ |
| **8** | Interface des programmes personnalisés | Chapitre 4 | 4.2.6 | `Coaching.js` | ✅ |
| **9** | Tableau de bord d'utilisateur | Chapitre 4 | 4.2.8 | `Table.js` | ✅ |
| **10** | Paramètre et gestion du profil | Chapitre 4 | 4.2.1 | `UserProfile.js` (modal) | ✅ |

---

## 📝 NOTES IMPORTANTES

### Captures utilisant le même composant
- **Capture 6 et Capture 9 :** Utilisent `Table.js`
  - **Différenciation :** Capture 6 = focus statistiques personnelles, Capture 9 = focus communautaire
- **Capture 2 et Capture 10 :** Utilisent `UserProfile.js`
  - **Différenciation :** Capture 2 = affichage, Capture 10 = modal de modification

### Captures nécessitant des comptes spécifiques
- **Capture 3 :** Recommandé avec compte Premium pour vue complète
- **Capture 8 :** **Obligatoire** avec compte Premium
- **Capture 6/9 :** Pour fonctionnalités communautaires, nécessite un abonnement (Basic ou Premium)

### Ordre recommandé de capture
1. Capture 1 (Connexion/Inscription)
2. Capture 2 (Profil - affichage)
3. Capture 10 (Profil - modification)
4. Capture 3 (Menu - avec compte Premium)
5. Capture 4 (Liste vidéos)
6. Capture 5 (Lecture vidéo - avec compte gratuit pour preview)
7. Capture 6 (Dashboard - statistiques)
8. Capture 9 (Dashboard - communautaire)
9. Capture 7 (Notifications)
10. Capture 8 (Coaching - avec compte Premium)

---

## ✅ CHECKLIST DE CAPTURE

Avant de capturer, vérifier :
- [ ] Application démarrée (backend + frontend)
- [ ] Base de données avec données de test
- [ ] Comptes de test créés (gratuit, Basic, Premium, Admin)
- [ ] Navigateur en mode plein écran
- [ ] Résolution d'écran optimale (1920x1080 recommandé)
- [ ] Outil de capture configuré (Snipping Tool, ShareX, etc.)
- [ ] Format de sauvegarde : PNG ou JPG haute qualité

---

**Date de création :** 2025-01-XX  
**Version :** 1.0  
**Projet :** Moovly - Application de fitness et bien-être

