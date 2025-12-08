# Liste des Captures d'Écran - Moovly Fitness

## Liste Proposée (à Vérifier)

1. **Capture 1** : Ecran de connexion / inscription
2. **Capture 2** : Interface de création de profil
3. **Capture 3** : Menu principal avec catégorie de séances
4. **Capture 4** : Liste des séances disponible
5. **Capture 5** : Interface de lecture vidéo
6. **Capture 6** : Ecran de suivi des performances
7. **Capture 7** : Système de notification
8. **Capture 8** : Interface des programmes personnalisés
9. **Capture 9** : Tableau de bord d'utilisateur
10. **Capture 10** : Paramètre de l'application

---

## Analyse et Corrections Nécessaires

### ✅ Captures Correctes

#### Capture 1 : Ecran de connexion / inscription
- **Composants** : `LoginForm.js` et `RegisterForm.js`
- **Routes** : `/login` et `/`
- **Statut** : ✅ **CORRECT**

#### Capture 3 : Menu principal avec catégorie de séances
- **Composant** : `Dashboard.js` (menu latéral)
- **Contenu** : Menu avec catégories (Tableau de bord, Niveau, Vidéos, Abonnements, etc.)
- **Statut** : ✅ **CORRECT** (mais pourrait être plus précis)

#### Capture 4 : Liste des séances disponible
- **Composants** : `PopularVideos.js` ou `Videos.js`
- **Route** : `/videos` ou `/popular-videos`
- **Statut** : ✅ **CORRECT**

#### Capture 5 : Interface de lecture vidéo
- **Composant** : `Videos.js` (lecture YouTube intégrée)
- **Statut** : ✅ **CORRECT**

#### Capture 6 : Ecran de suivi des performances
- **Composants** : `Table.js` (tableau de bord avec statistiques), `Levels.js` (niveaux), `Exercise.js` (exercices)
- **Statut** : ✅ **CORRECT**

#### Capture 7 : Système de notification
- **Composant** : `Notification.js`
- **Route** : Accessible via le menu Dashboard
- **Statut** : ✅ **CORRECT**

#### Capture 8 : Interface des programmes personnalisés
- **Composant** : `Coaching.js` (Coaching personnalisé - Premium uniquement)
- **Contenu** : Plans d'entraînement personnalisés
- **Statut** : ✅ **CORRECT**

#### Capture 9 : Tableau de bord d'utilisateur
- **Composant** : `Table.js` (affiché dans Dashboard)
- **Route** : `/dashboard` (section "Tableau de bord")
- **Statut** : ✅ **CORRECT**

---

### ⚠️ Captures à Corriger ou Clarifier

#### Capture 2 : Interface de création de profil
- **Problème** : Il n'y a pas d'interface dédiée de "création de profil" séparée
- **Composant existant** : `UserProfile.js` (gestion du profil utilisateur)
- **Suggestion** : 
  - Option 1 : Renommer en **"Interface de gestion de profil utilisateur"**
  - Option 2 : Utiliser l'écran d'inscription (`RegisterForm.js`) qui inclut la création de compte
  - Option 3 : Ajouter une capture de `UserProfile.js` après connexion
- **Statut** : ⚠️ **À CLARIFIER**

#### Capture 10 : Paramètre de l'application
- **Problème** : Il n'y a pas de page "Paramètres" dédiée
- **Composants existants** :
  - `UserProfile.js` : Gestion du profil (peut servir de paramètres)
  - `UserSubscription.js` : Gestion des abonnements
  - `Notification.js` : Préférences de notification
- **Suggestion** :
  - Option 1 : Utiliser `UserProfile.js` comme "Paramètres du profil"
  - Option 2 : Créer une page Paramètres regroupant toutes les options
  - Option 3 : Renommer en **"Gestion du profil et préférences"**
- **Statut** : ⚠️ **À CLARIFIER**

---

## Liste Corrigée et Recommandée

### Version 1 : Liste Complète (10 captures)

1. **Capture 1** : Ecran de connexion / inscription
2. **Capture 2** : Interface de gestion de profil utilisateur *(au lieu de "création de profil")*
3. **Capture 3** : Menu principal avec navigation
4. **Capture 4** : Liste des vidéos/séances disponibles
5. **Capture 5** : Interface de lecture vidéo
6. **Capture 6** : Ecran de suivi des performances (Tableau de bord)
7. **Capture 7** : Système de notification et préférences
8. **Capture 8** : Interface des programmes personnalisés (Coaching)
9. **Capture 9** : Tableau de bord d'utilisateur avec statistiques
10. **Capture 10** : Paramètres et gestion du profil *(ou "Gestion du profil utilisateur")*

### Version 2 : Liste Étendue (13 captures - Recommandée)

Si vous souhaitez inclure toutes les fonctionnalités importantes :

1. **Capture 1** : Ecran de connexion
2. **Capture 2** : Ecran d'inscription
3. **Capture 3** : Vérification email (code à 6 chiffres)
4. **Capture 4** : Menu principal avec navigation
5. **Capture 5** : Tableau de bord d'utilisateur
6. **Capture 6** : Liste des vidéos/séances disponibles
7. **Capture 7** : Interface de lecture vidéo
8. **Capture 8** : Suivi des performances et niveaux
9. **Capture 9** : Système de notification
10. **Capture 10** : Interface des programmes personnalisés (Coaching Premium)
11. **Capture 11** : Nutrition avancée (Premium)
12. **Capture 12** : Gestion des abonnements
13. **Capture 13** : Paramètres et profil utilisateur

---

## Fonctionnalités Manquantes dans la Liste Initiale

### Fonctionnalités Importantes Non Mentionnées

1. **Nutrition Avancée** (`Nutrition.js`)
   - Analyse de repas
   - Plans nutritionnels
   - Disponible pour Premium uniquement
   - **Recommandation** : Ajouter comme Capture 11

2. **Gestion des Abonnements** (`UserSubscription.js`)
   - Voir l'abonnement actif
   - Souscrire à un abonnement
   - **Recommandation** : Ajouter comme Capture 12

3. **Vérification Email** (`EmailVerification.js`)
   - Code à 6 chiffres après inscription
   - **Recommandation** : Ajouter comme Capture 3 (entre inscription et menu)

4. **Mes Favoris** (`Favorites.js`)
   - Liste des vidéos favorites
   - Disponible pour abonnés uniquement
   - **Recommandation** : Optionnel, peut être inclus dans Capture 4

5. **Classement Communautaire** (`PopularUsers.js`)
   - Classement des utilisateurs
   - Disponible pour abonnés uniquement
   - **Recommandation** : Optionnel, peut être inclus dans Capture 5

---

## Recommandations Finales

### Pour une Liste de 10 Captures (Standard)

1. ✅ Ecran de connexion / inscription
2. ✅ Interface de gestion de profil utilisateur
3. ✅ Menu principal avec navigation
4. ✅ Liste des vidéos/séances disponibles
5. ✅ Interface de lecture vidéo
6. ✅ Ecran de suivi des performances
7. ✅ Système de notification
8. ✅ Interface des programmes personnalisés (Coaching)
9. ✅ Tableau de bord d'utilisateur
10. ✅ Paramètres et gestion du profil

### Modifications Suggérées

- **Capture 2** : Changer "Interface de création de profil" → **"Interface de gestion de profil utilisateur"**
- **Capture 3** : Changer "Menu principal avec catégorie de séances" → **"Menu principal avec navigation"** (plus précis)
- **Capture 10** : Changer "Paramètre de l'application" → **"Paramètres et gestion du profil"** (plus descriptif)

### Pour une Liste Complète (13-15 Captures)

Ajouter :
- Capture 11 : Nutrition avancée (Premium)
- Capture 12 : Gestion des abonnements
- Capture 13 : Vérification email (si important pour la démo)

---

## Conclusion

La liste proposée est **globalement correcte** mais nécessite quelques ajustements :

1. ✅ **8 captures sur 10 sont correctes** (80%)
2. ⚠️ **2 captures nécessitent clarification** :
   - Capture 2 : "Création de profil" → "Gestion de profil"
   - Capture 10 : "Paramètre" → "Paramètres et gestion du profil"
3. 💡 **Suggestion** : Ajouter la Nutrition avancée et la Gestion des abonnements si l'espace le permet

La liste est **adaptable** selon vos besoins de présentation.

