# 🎨 LISTE DES FIGURES DU PROJET MOOVLY

## 📋 Vue d'ensemble

**Total de figures :** 12 figures  
**Objectif :** Documenter visuellement l'architecture, les diagrammes UML, les technologies et les interfaces de l'application Moovly

---

## 🎨 FIGURE 1 : LOGO DE L'APPLICATION MOOVLY

### Informations générales
- **Titre :** Logo de l'application Moovly
- **Où placer dans le mémoire :** Chapitre 1, Section 1.1 (Contexte du projet) - Au début du chapitre, après le titre
- **Légende :** "Figure 1 : Logo de l'application Moovly"

### Type de figure
- **Type :** Image/Logo
- **Format :** PNG, JPG ou SVG
- **Source :** Fichier logo de l'application (`assets/logo.png` ou similaire)

### Comment obtenir
1. Localiser le fichier logo dans le projet :
   - `moovly-form/src/assets/logo.png`
   - `moovly-form/public/logo.png`
   - Ou fichier logo dans le dossier assets
2. Si le logo n'existe pas, créer un logo simple avec :
   - Nom "Moovly"
   - Icône de fitness (haltère, silhouette, etc.)
   - Couleurs cohérentes avec l'application

### Éléments à mettre en évidence
- ✅ Logo professionnel et identifiable
- ✅ Nom de l'application clairement visible
- ✅ Design moderne et attractif

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Qualité haute résolution (300 DPI minimum)

---

## 🎨 FIGURE 2 : ARCHITECTURE DE L'APPLICATION MOOVLY

### Informations générales
- **Titre :** Architecture de l'application Moovly
- **Où placer dans le mémoire :** Chapitre 1, Section 1.1.1 ou 1.1.2 (Évolution du marché / Technologies mobiles)
- **Légende :** "Figure 2 : Architecture de l'application Moovly"

### Type de figure
- **Type :** Diagramme d'architecture
- **Format :** PNG, SVG ou PDF
- **Source :** Fichiers Mermaid ou PlantUML

### Fichiers sources disponibles
- `FIGURE_2_ARCHITECTURE_MOOVLY.mmd` (Mermaid)
- `FIGURE_2_ARCHITECTURE_MOOVLY_PLANTUML.puml` (PlantUML)
- `FIGURE_2_ARCHITECTURE_MOOVLY.md` (Documentation)

### Comment obtenir
1. **Option 1 : Export depuis Mermaid**
   - Ouvrir `FIGURE_2_ARCHITECTURE_MOOVLY.mmd`
   - Utiliser un éditeur Mermaid en ligne : https://mermaid.live/
   - Copier le contenu du fichier `.mmd`
   - Exporter en PNG ou SVG

2. **Option 2 : Export depuis PlantUML**
   - Ouvrir `FIGURE_2_ARCHITECTURE_MOOVLY_PLANTUML.puml`
   - Utiliser PlantUML en ligne : http://www.plantuml.com/plantuml/uml/
   - Ou installer PlantUML localement
   - Générer l'image : `java -jar plantuml.jar FIGURE_2_ARCHITECTURE_MOOVLY_PLANTUML.puml`

3. **Option 3 : Utiliser le guide d'export**
   - Consulter `GUIDE_EXPORT_FIGURE_2.md` pour instructions détaillées

### Contenu du diagramme
Le diagramme montre l'architecture 3-tier :
- **Frontend (React 19 - PWA)** : Composants React, Context API, Router, Service Worker
- **Backend (Laravel 12 - API REST)** : Controllers, Services, Models, Sanctum
- **Base de données (MySQL)** : Tables (Users, Subscriptions, Exercises, Videos, etc.)

### Éléments à mettre en évidence
- ✅ Architecture client-serveur claire
- ✅ Séparation Frontend/Backend/Database
- ✅ Technologies utilisées (React, Laravel, MySQL)
- ✅ Flux de données (HTTP/JSON, Eloquent ORM)

### Recommandations
- Taille dans le mémoire : Largeur 14-16 cm (pleine largeur)
- Centrer l'image
- Qualité haute résolution pour lisibilité

---

## 🎨 FIGURE 3 : DIAGRAMME DE CAS D'UTILISATION

### Informations générales
- **Titre :** Diagramme de cas d'utilisation
- **Où placer dans le mémoire :** Chapitre 2, Section 2.1 (Analyse des besoins) ou 2.1.3 (Besoins fonctionnels)
- **Légende :** "Figure 3 : Diagramme de cas d'utilisation"

### Type de figure
- **Type :** Diagramme UML (Cas d'utilisation)
- **Format :** PNG, SVG ou PDF
- **Source :** Fichier PlantUML

### Fichiers sources disponibles
- `DIAGRAMME_CAS_UTILISATION.puml` (Version complète avec admin)
- `DIAGRAMME_CAS_UTILISATION_UTILISATEURS.puml` (Version utilisateurs uniquement)
- `DCU_TOUS_UTILISATEURS.puml` (Tous les utilisateurs)
- `DCU_ADMINISTRATEUR.puml` (Administrateur uniquement)
- `DIAGRAMME_CAS_UTILISATION_DESCRIPTION.md` (Documentation)

### Comment obtenir
1. **Ouvrir le fichier PlantUML**
   - Utiliser `DIAGRAMME_CAS_UTILISATION.puml` pour la version complète
   - Ou `DIAGRAMME_CAS_UTILISATION_UTILISATEURS.puml` pour la version simplifiée

2. **Générer l'image**
   - PlantUML en ligne : http://www.plantuml.com/plantuml/uml/
   - Ou localement : `java -jar plantuml.jar DIAGRAMME_CAS_UTILISATION.puml`

3. **Exporter en PNG ou SVG**

### Contenu du diagramme
Le diagramme montre :
- **Acteurs :** Utilisateur Gratuit, Basic, Premium, Administrateur
- **Packages :**
  - Authentification et Profil
  - Gestion des Vidéos
  - Gestion des Exercices
  - Abonnements
  - Coaching Personnalisé (Premium)
  - Nutrition Avancée (Premium)
  - Notifications
  - Administration
- **Relations :** Include, Extend, Généralisation

### Éléments à mettre en évidence
- ✅ Tous les acteurs identifiés
- ✅ Cas d'utilisation organisés par packages
- ✅ Relations entre cas d'utilisation
- ✅ Restrictions d'accès (Premium, Admin)

### Recommandations
- Taille dans le mémoire : Largeur 14-16 cm (pleine largeur)
- Peut nécessiter plusieurs pages si très détaillé
- Qualité haute résolution pour lisibilité

---

## 🎨 FIGURE 4 : DIAGRAMME DE CLASSES

### Informations générales
- **Titre :** Diagramme de classes
- **Où placer dans le mémoire :** Chapitre 2, Section 2.1 (Analyse des besoins) ou après la section 2.1.3
- **Légende :** "Figure 4 : Diagramme de classes"

### Type de figure
- **Type :** Diagramme UML (Classes)
- **Format :** PNG, SVG ou PDF
- **Source :** Fichier PlantUML

### Fichiers sources disponibles
- `DIAGRAMME_CLASSES.puml` (Version complète)
- `DIAGRAMME_CLASSES_CORRIGE.puml` (Version corrigée)
- `DIAGRAMME_CLASSES_ESSENTIEL.puml` (Version simplifiée)
- `DIAGRAMME_CLASSES_COMPLET_PLANTUML.puml` (Version très complète)
- `DIAGRAMME_CLASSES_DESCRIPTION.md` (Documentation)

### Comment obtenir
1. **Ouvrir le fichier PlantUML**
   - Utiliser `DIAGRAMME_CLASSES_CORRIGE.puml` pour la version corrigée
   - Ou `DIAGRAMME_CLASSES_ESSENTIEL.puml` pour une version plus simple

2. **Générer l'image**
   - PlantUML en ligne : http://www.plantuml.com/plantuml/uml/
   - Ou localement : `java -jar plantuml.jar DIAGRAMME_CLASSES_CORRIGE.puml`

3. **Exporter en PNG ou SVG**

### Contenu du diagramme
Le diagramme montre :
- **Classes principales :**
  - User, Exercise, Video, Subscription
  - NutritionPlan, MealAnalysis
  - CoachingSession, CoachingGoal, WorkoutPlan
  - Notification, AppFeedback
- **Relations :** Associations, Héritage, Agrégation
- **Attributs et méthodes** pour chaque classe

### Éléments à mettre en évidence
- ✅ Structure des classes
- ✅ Relations entre entités
- ✅ Attributs et méthodes principaux
- ✅ Cardinalités des relations

### Recommandations
- Taille dans le mémoire : Largeur 14-16 cm (pleine largeur)
- Peut nécessiter plusieurs pages si très détaillé
- Qualité haute résolution pour lisibilité

---

## 🎨 FIGURE 5 : DIAGRAMME DE SÉQUENCE

### Informations générales
- **Titre :** Diagramme de séquence
- **Où placer dans le mémoire :** Chapitre 3, Section 3.1 (Architecture technique) ou 3.1.3 (Architecture backend)
- **Légende :** "Figure 5 : Diagramme de séquence"

### Type de figure
- **Type :** Diagramme UML (Séquence)
- **Format :** PNG, SVG ou PDF
- **Source :** Fichier PlantUML

### Fichiers sources disponibles
- `DIAGRAMME_SEQUENCE.puml` (Version complète)
- `DIAGRAMME_SEQUENCE_DESCRIPTION.md` (Documentation)

### Comment obtenir
1. **Ouvrir le fichier PlantUML**
   - Utiliser `DIAGRAMME_SEQUENCE.puml`

2. **Générer l'image**
   - PlantUML en ligne : http://www.plantuml.com/plantuml/uml/
   - Ou localement : `java -jar plantuml.jar DIAGRAMME_SEQUENCE.puml`

3. **Exporter en PNG ou SVG**

### Contenu du diagramme
Le diagramme montre les interactions pour :
- **Inscription et vérification email**
- **Connexion utilisateur**
- **Complétion d'un exercice**
- **Lecture d'une vidéo**
- **Analyse nutritionnelle (Premium)**

### Éléments à mettre en évidence
- ✅ Flux d'interaction entre composants
- ✅ Ordre chronologique des messages
- ✅ Acteurs et participants (Frontend, Backend, Database)
- ✅ Messages et réponses

### Recommandations
- Taille dans le mémoire : Largeur 14-16 cm (pleine largeur)
- Peut nécessiter plusieurs pages si très détaillé
- Qualité haute résolution pour lisibilité

---

## 🎨 FIGURE 6 : MODÈLE MVC

### Informations générales
- **Titre :** Modèle MVC
- **Où placer dans le mémoire :** Chapitre 3, Section 3.1.3 (Architecture backend – Pattern MVC)
- **Légende :** "Figure 6 : Modèle MVC"

### Type de figure
- **Type :** Diagramme d'architecture (Pattern MVC)
- **Format :** PNG, SVG ou PDF
- **Source :** Fichiers Mermaid ou PlantUML

### Fichiers sources disponibles
- `FIGURE_6_MODELE_MVC.mmd` (Mermaid - Flux MVC)
- `FIGURE_6_MODELE_MVC_STRUCTURE.mmd` (Mermaid - Structure backend)
- `FIGURE_6_MODELE_MVC_PLANTUML.puml` (PlantUML)
- `FIGURE_6_MODELE_MVC.md` (Documentation)

### Comment obtenir
1. **Option 1 : Export depuis Mermaid**
   - Ouvrir `FIGURE_6_MODELE_MVC.mmd` pour le flux MVC
   - Ou `FIGURE_6_MODELE_MVC_STRUCTURE.mmd` pour la structure
   - Utiliser https://mermaid.live/
   - Exporter en PNG ou SVG

2. **Option 2 : Export depuis PlantUML**
   - Ouvrir `FIGURE_6_MODELE_MVC_PLANTUML.puml`
   - Utiliser PlantUML en ligne
   - Générer l'image

### Contenu du diagramme
Le diagramme montre :
- **Flux MVC :** Routes → Middleware → Controller → Service → Model → Database → View (JSON)
- **Structure backend :** Organisation des dossiers (app/, routes/, database/)
- **Composants MVC :** Models, Controllers, Routes, Middleware

### Éléments à mettre en évidence
- ✅ Séparation des responsabilités (MVC)
- ✅ Flux de requête/réponse
- ✅ Structure du backend Laravel
- ✅ Rôle de chaque composant

### Recommandations
- Taille dans le mémoire : Largeur 14-16 cm (pleine largeur)
- Peut utiliser deux diagrammes (flux + structure)
- Qualité haute résolution pour lisibilité

---

## 🎨 FIGURE 7 : LOGO REACT

### Informations générales
- **Titre :** Logo React
- **Où placer dans le mémoire :** Chapitre 3, Section 3.2.1 (Technologies Frontend)
- **Légende :** "Figure 7 : Logo React"

### Type de figure
- **Type :** Logo/Image
- **Format :** PNG, SVG ou JPG
- **Source :** À télécharger

### Comment obtenir
1. **Site officiel React**
   - URL : https://react.dev/
   - Section "Resources" ou "Branding"

2. **Repositories GitHub**
   - React logo : https://github.com/facebook/react/tree/main/packages/react-devtools-extensions/images
   - Rechercher "react logo" sur GitHub

3. **Sites de ressources**
   - https://worldvectorlogo.com/fr/logo/react
   - https://logos-download.com/logo-react-js
   - https://seeklogo.com/vector-logo/320083/react

4. **Format recommandé :** SVG (vectoriel) ou PNG haute résolution

### Éléments à mettre en évidence
- ✅ Logo officiel React
- ✅ Version moderne (React 19)
- ✅ Qualité haute résolution

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Utiliser le logo officiel React (atome bleu)

### Note
Consulter `GUIDE_LOGOS_TECHNOLOGIES.md` pour instructions détaillées.

---

## 🎨 FIGURE 8 : LOGO LARAVEL

### Informations générales
- **Titre :** Logo Laravel
- **Où placer dans le mémoire :** Chapitre 3, Section 3.2.2 (Technologies Backend)
- **Légende :** "Figure 8 : Logo Laravel"

### Type de figure
- **Type :** Logo/Image
- **Format :** PNG, SVG ou JPG
- **Source :** À télécharger

### Comment obtenir
1. **Site officiel Laravel**
   - URL : https://laravel.com/
   - Section "Branding" ou "Resources"

2. **Repositories GitHub**
   - Laravel logo : https://github.com/laravel/framework
   - Rechercher "laravel logo" sur GitHub

3. **Sites de ressources**
   - https://worldvectorlogo.com/fr/logo/laravel
   - https://logos-download.com/logo-laravel
   - https://seeklogo.com/vector-logo/320083/laravel

4. **Format recommandé :** SVG (vectoriel) ou PNG haute résolution

### Éléments à mettre en évidence
- ✅ Logo officiel Laravel
- ✅ Version Laravel 12
- ✅ Qualité haute résolution

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Utiliser le logo officiel Laravel (L rouge)

### Note
Consulter `GUIDE_LOGOS_TECHNOLOGIES.md` pour instructions détaillées.

---

## 🎨 FIGURE 9 : LOGO PHP

### Informations générales
- **Titre :** Logo PHP
- **Où placer dans le mémoire :** Chapitre 3, Section 3.2.2 (Technologies Backend)
- **Légende :** "Figure 9 : Logo PHP"

### Type de figure
- **Type :** Logo/Image
- **Format :** PNG, SVG ou JPG
- **Source :** À télécharger

### Comment obtenir
1. **Site officiel PHP**
   - URL : https://www.php.net/
   - Section "Downloads" ou "Resources"

2. **Repositories GitHub**
   - PHP logo : https://github.com/php/php-src
   - Rechercher "php logo" sur GitHub

3. **Sites de ressources**
   - https://worldvectorlogo.com/fr/logo/php
   - https://logos-download.com/logo-php
   - https://seeklogo.com/vector-logo/320083/php

4. **Format recommandé :** SVG (vectoriel) ou PNG haute résolution

### Éléments à mettre en évidence
- ✅ Logo officiel PHP
- ✅ Version PHP 8.2+
- ✅ Qualité haute résolution

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Utiliser le logo officiel PHP (éléphant bleu)

### Note
Consulter `GUIDE_LOGOS_TECHNOLOGIES.md` pour instructions détaillées.

---

## 🎨 FIGURE 10 : LOGO MYSQL

### Informations générales
- **Titre :** Logo MySQL
- **Où placer dans le mémoire :** Chapitre 3, Section 3.2.2 (Technologies Backend)
- **Légende :** "Figure 10 : Logo MySQL"

### Type de figure
- **Type :** Logo/Image
- **Format :** PNG, SVG ou JPG
- **Source :** À télécharger

### Comment obtenir
1. **Site officiel MySQL**
   - URL : https://www.mysql.com/
   - Section "Resources" ou "Branding"

2. **Repositories GitHub**
   - MySQL logo : https://github.com/mysql/mysql-server
   - Rechercher "mysql logo" sur GitHub

3. **Sites de ressources**
   - https://worldvectorlogo.com/fr/logo/mysql
   - https://logos-download.com/logo-mysql
   - https://seeklogo.com/vector-logo/320083/mysql

4. **Format recommandé :** SVG (vectoriel) ou PNG haute résolution

### Éléments à mettre en évidence
- ✅ Logo officiel MySQL
- ✅ Qualité haute résolution

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Utiliser le logo officiel MySQL (dauphin)

### Note
Consulter `GUIDE_LOGOS_TECHNOLOGIES.md` pour instructions détaillées.

---

## 🎨 FIGURE 11 : LOGO ANT DESIGN

### Informations générales
- **Titre :** Logo Ant Design
- **Où placer dans le mémoire :** Chapitre 3, Section 3.2.1 (Technologies Frontend)
- **Légende :** "Figure 11 : Logo Ant Design"

### Type de figure
- **Type :** Logo/Image
- **Format :** PNG, SVG ou JPG
- **Source :** À télécharger

### Comment obtenir
1. **Site officiel Ant Design**
   - URL : https://ant.design/
   - Section "Resources" ou "Branding"

2. **Repositories GitHub**
   - Ant Design logo : https://github.com/ant-design/ant-design
   - Rechercher "ant design logo" sur GitHub

3. **Sites de ressources**
   - https://worldvectorlogo.com/fr/logo/ant-design
   - https://logos-download.com/logo-ant-design
   - https://seeklogo.com/vector-logo/320083/ant-design

4. **Format recommandé :** SVG (vectoriel) ou PNG haute résolution

### Éléments à mettre en évidence
- ✅ Logo officiel Ant Design
- ✅ Version Ant Design 5.26.7
- ✅ Qualité haute résolution

### Recommandations
- Taille dans le mémoire : Largeur 5-7 cm
- Centrer l'image
- Utiliser le logo officiel Ant Design

### Note
Consulter `GUIDE_LOGOS_TECHNOLOGIES.md` pour instructions détaillées.

---

## 🎨 FIGURE 12 : INTERFACE DE GESTION DE PROFIL UTILISATEUR

### Informations générales
- **Titre :** Interface de gestion de profil utilisateur
- **Où placer dans le mémoire :** Chapitre 4, Section 4.2.1 (Authentification et gestion des utilisateurs)
- **Légende :** "Figure 12 : Interface de gestion de profil utilisateur"

### Type de figure
- **Type :** Capture d'écran (interface utilisateur)
- **Format :** PNG ou JPG
- **Source :** Capture d'écran de l'application

### Composants concernés
- **Frontend :** `UserProfile.js`
- **Backend :** `UserController.php::updateProfile()`

### Comment obtenir
1. **Démarrer l'application**
   - Backend Laravel : `php artisan serve`
   - Frontend React : `npm start`

2. **Se connecter avec un compte utilisateur**
   - Accéder à la page de connexion
   - Se connecter avec un compte existant

3. **Accéder au profil**
   - Cliquer sur "Mon Profil" dans le menu
   - Ou accéder directement à `/profile`

4. **Capturer l'écran**
   - Utiliser un outil de capture (Snipping Tool, ShareX, etc.)
   - Capturer la carte de profil complète

### Contenu de la capture
La capture doit montrer :
- **Carte "Mon Profil"** avec :
  - Avatar/Photo de profil
  - Informations utilisateur :
    - Nom complet
    - Username
    - Email
    - Date de naissance
    - Téléphone
  - Informations fitness :
    - Poids
    - Taille
    - IMC (calculé automatiquement)
    - Catégorie IMC
    - Âge (calculé)
  - Bouton "Modifier profil"

### Éléments à mettre en évidence
- ✅ Interface claire et organisée
- ✅ Affichage des informations personnelles
- ✅ Calcul automatique de l'IMC
- ✅ Design Ant Design professionnel

### Recommandations
- Taille dans le mémoire : Largeur 12-14 cm
- Centrer l'image
- Qualité haute résolution
- **Note :** Cette figure est différente de la Capture 2 (qui est la même interface mais dans le Chapitre 2)

---

## 📊 RÉCAPITULATIF DES FIGURES

| # | Titre | Chapitre | Section | Type | Source | Statut |
|---|-------|----------|---------|------|--------|--------|
| **1** | Logo de l'application Moovly | Chapitre 1 | 1.1 | Image | `assets/logo.png` | ✅ |
| **2** | Architecture de l'application Moovly | Chapitre 1 | 1.1.1/1.1.2 | Diagramme | `FIGURE_2_ARCHITECTURE_MOOVLY.mmd` | ✅ |
| **3** | Diagramme de cas d'utilisation | Chapitre 2 | 2.1/2.1.3 | UML | `DIAGRAMME_CAS_UTILISATION.puml` | ✅ |
| **4** | Diagramme de classes | Chapitre 2 | 2.1 | UML | `DIAGRAMME_CLASSES_CORRIGE.puml` | ✅ |
| **5** | Diagramme de séquence | Chapitre 3 | 3.1/3.1.3 | UML | `DIAGRAMME_SEQUENCE.puml` | ✅ |
| **6** | Modèle MVC | Chapitre 3 | 3.1.3 | Diagramme | `FIGURE_6_MODELE_MVC.mmd` | ✅ |
| **7** | Logo React | Chapitre 3 | 3.2.1 | Logo | À télécharger | ✅ |
| **8** | Logo Laravel | Chapitre 3 | 3.2.2 | Logo | À télécharger | ✅ |
| **9** | Logo PHP | Chapitre 3 | 3.2.2 | Logo | À télécharger | ✅ |
| **10** | Logo MySQL | Chapitre 3 | 3.2.2 | Logo | À télécharger | ✅ |
| **11** | Logo Ant Design | Chapitre 3 | 3.2.1 | Logo | À télécharger | ✅ |
| **12** | Interface de gestion de profil utilisateur | Chapitre 4 | 4.2.1 | Capture | `UserProfile.js` | ✅ |

---

## 📝 NOTES IMPORTANTES

### Figures à générer depuis des fichiers
- **Figure 2** : Architecture (Mermaid/PlantUML)
- **Figure 3** : Cas d'utilisation (PlantUML)
- **Figure 4** : Classes (PlantUML)
- **Figure 5** : Séquence (PlantUML)
- **Figure 6** : MVC (Mermaid/PlantUML)

### Figures à télécharger
- **Figure 7** : Logo React
- **Figure 8** : Logo Laravel
- **Figure 9** : Logo PHP
- **Figure 10** : Logo MySQL
- **Figure 11** : Logo Ant Design

### Figures à capturer
- **Figure 1** : Logo Moovly (si disponible)
- **Figure 12** : Interface profil (capture d'écran)

### Outils nécessaires
1. **Pour Mermaid :**
   - Éditeur en ligne : https://mermaid.live/
   - Ou extension VS Code : Mermaid Preview

2. **Pour PlantUML :**
   - Éditeur en ligne : http://www.plantuml.com/plantuml/uml/
   - Ou installation locale : Java + PlantUML JAR

3. **Pour les logos :**
   - Navigateur web pour télécharger
   - Sites recommandés : worldvectorlogo.com, logos-download.com

4. **Pour les captures :**
   - Outil de capture (Snipping Tool, ShareX, etc.)
   - Application démarrée et fonctionnelle

---

## ✅ CHECKLIST DE PRÉPARATION

Avant de générer/capturer les figures, vérifier :

### Pour les diagrammes (Figures 2-6)
- [ ] Fichiers source disponibles (`.mmd` ou `.puml`)
- [ ] Outil de génération configuré (Mermaid ou PlantUML)
- [ ] Export en format haute résolution (PNG/SVG)
- [ ] Vérification de la lisibilité du texte

### Pour les logos (Figures 7-11)
- [ ] Logos téléchargés depuis sources officielles
- [ ] Format vectoriel (SVG) ou haute résolution (PNG)
- [ ] Logos officiels et à jour
- [ ] Taille appropriée pour le mémoire

### Pour les captures (Figures 1, 12)
- [ ] Application démarrée et fonctionnelle
- [ ] Données de test dans la base de données
- [ ] Compte utilisateur créé et connecté
- [ ] Outil de capture configuré
- [ ] Résolution d'écran optimale

---

## 🎯 ORDRE RECOMMANDÉ DE GÉNÉRATION

1. **Figure 1** : Logo Moovly (si disponible)
2. **Figure 2** : Architecture (générer depuis Mermaid/PlantUML)
3. **Figure 3** : Cas d'utilisation (générer depuis PlantUML)
4. **Figure 4** : Classes (générer depuis PlantUML)
5. **Figure 5** : Séquence (générer depuis PlantUML)
6. **Figure 6** : MVC (générer depuis Mermaid/PlantUML)
7. **Figures 7-11** : Logos (télécharger)
8. **Figure 12** : Interface profil (capturer)

---

## 📚 RESSOURCES UTILES

### Guides disponibles dans le projet
- `GUIDE_EXPORT_FIGURE_2.md` : Instructions pour exporter la Figure 2
- `GUIDE_LOGOS_TECHNOLOGIES.md` : Instructions pour obtenir les logos
- `FIGURE_2_ARCHITECTURE_MOOVLY.md` : Documentation de la Figure 2
- `FIGURE_6_MODELE_MVC.md` : Documentation de la Figure 6

### Sites web utiles
- **Mermaid Live Editor :** https://mermaid.live/
- **PlantUML Online :** http://www.plantuml.com/plantuml/uml/
- **World Vector Logo :** https://worldvectorlogo.com/
- **Logos Download :** https://logos-download.com/

---

**Date de création :** 2025-01-XX  
**Version :** 1.0  
**Projet :** Moovly - Application de fitness et bien-être

