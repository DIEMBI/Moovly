# CHAPITRE 2 : ANALYSE CONCEPTUELLE ET FONCTIONNELLE

## 2.1 Analyse des besoins

### 2.1.1 Méthodologie d'analyse

Pour cerner les attentes réelles des utilisateurs potentiels, une méthodologie d'analyse mixte a été utilisée, combinant approches quantitative et qualitative :

• Enquêtes en ligne menées auprès de 500 personnes âgées de 25 à 45 ans.
• Entretiens approfondis avec 20 utilisateurs de différentes professions et profils sportifs.
• Étude de marché portant sur 15 applications de fitness mobiles existantes.
• Entretiens avec des coachs sportifs et spécialistes UX/UI, afin de comprendre les leviers de motivation des utilisateurs.

Cette démarche a permis d'identifier les facteurs déterminants de l'engagement dans les applications de bien-être, notamment la personnalisation, la simplicité d'utilisation, la flexibilité horaire et la reconnaissance des progrès.

---

### 2.1.2 Profil des utilisateurs cibles

**Utilisateur principal : l'actif pressé**
• Âge : 28 à 42 ans
• Situation : emploi à temps plein, responsabilités familiales
• Contraintes : manque de temps et d'énergie, emploi du temps variable
• Besoins : séances courtes, programmes efficaces, suivi rapide

**Utilisateur secondaire : le débutant motivé**
• Âge : 25 à 35 ans
• Situation : souhaite commencer une activité physique ou reprendre le sport
• Besoins : guidance, encouragement, interface intuitive

**Utilisateur tertiaire : le sportif nomade**
• Âge : 30 à 45 ans
• Situation : sportif confirmé souvent en déplacement
• Besoins : flexibilité, diversité, possibilité d'entraîner sans matériel

---

### 2.1.3 Besoins fonctionnels

• **Authentification et profil utilisateur** : inscription avec vérification email (code à 6 chiffres), connexion, personnalisation du profil, gestion des préférences, système de niveaux (Débutant → Intermédiaire → Avancé → Élite → Légende).

• **Gestion des abonnements** : système d'abonnements à trois niveaux (Gratuit, Basic, Premium) avec gestion des souscriptions, renouvellements et changements de plan.

• **Catalogue d'exercices** : exercices par niveau de difficulté, suivi de progression détaillé, système de points et statistiques.

• **Gestion des vidéos** : vidéos d'entraînement, système de favoris, limites selon l'abonnement, vidéos exclusives Premium, avis et notations.

• **Nutrition avancée (Premium)** : analyse de repas avec intégration de l'API Edamam, calcul automatique des macros (protéines, glucides, lipides), diagrammes visuels, historique des analyses, plans nutritionnels personnalisés.

• **Suivi de progression** : affichage des statistiques, calories brûlées, historique des séances, système de points et progression automatique.

• **Notifications et rappels** : notifications en temps réel (polling automatique), badge de notifications non lues, préférences utilisateur configurables, notifications par type d'abonnement, notifications globales (admin).

• **Mode hors ligne** : fonctionnement hors ligne grâce au Service Worker de la PWA, permettant l'accès aux contenus mis en cache même sans connexion internet.

---

### 2.1.4 Besoins non fonctionnels

• **Performance** : temps de chargement inférieur à 3 secondes, optimisation des requêtes API.

• **Compatibilité** : application web progressive (PWA) compatible avec tous les navigateurs modernes (Chrome, Firefox, Safari, Edge), installation possible sur mobile (Android et iOS via navigateur), responsive design adapté aux différentes tailles d'écran.

• **Sécurité** : authentification sécurisée par Laravel Sanctum (tokens d'API), conformité RGPD, protection des données utilisateur, validation des entrées, protection CSRF.

• **Accessibilité** : interface intuitive développée avec Ant Design, lisible, adaptée aux écrans de différentes tailles, navigation claire et structurée.

---

## 2.2 État de l'art

L'état de l'art a consisté à étudier les principales applications mobiles du marché du fitness et du bien-être afin d'en dégager les forces, les limites et les opportunités.

### 2.2.1 Présentation générale du marché

Le marché mondial du fitness digital connaît une croissance rapide, portée par :

• la généralisation des smartphones ;
• l'essor des applications santé et bien-être depuis la pandémie de COVID-19 ;
• la recherche d'un équilibre entre vie professionnelle et santé physique.

Selon le rapport Allied Market Research (2024), la valeur du marché mondial des applications de fitness atteindra 30,2 milliards de dollars en 2026, avec un taux de croissance annuel supérieur à 21 %.

---

### 2.2.2 Applications de référence étudiées

| Application | Points forts | Limites | Modèle économique |
|------------|-------------|---------|-------------------|
| Nike Training Club (NTC) | Contenu varié, marque reconnue, interface fluide | Manque de personnalisation, dépendance au matériel | Gratuit avec options Premium |
| Freeletics | Programmes intensifs, communauté active | Difficile pour débutants, abonnement coûteux | Abonnement mensuel |
| 7 Minutes Workout | Séances rapides, validité scientifique | Manque de variété, interface datée | Gratuit avec pub |
| Adidas Training | Interface soignée, suivi détaillé | Certaines fonctions limitées sans abonnement | Freemium |
| FitOn | Cours vidéo animés par des coachs | Accès restreint sans version Premium | Gratuit / Premium |

---

### 2.2.3 Analyse comparative

L'analyse comparative des applications concurrentes révèle plusieurs tendances dominantes :

1. La personnalisation est devenue un facteur clé de différenciation.
2. Les systèmes de motivation (badges, défis, communauté) favorisent la fidélisation.
3. La plupart des applications sont orientées vers les abonnements Premium, limitant parfois l'accès aux fonctionnalités.
4. Peu d'applications offrent un équilibre entre accessibilité, simplicité et adaptabilité pour les utilisateurs pressés.

---

## 2.3 Positionnement de Moovly

### 2.3.1 Vision stratégique

Moovly se positionne comme une solution de fitness intelligente et inclusive, conçue pour les personnes actives qui veulent pratiquer une activité physique efficace sans contrainte de temps, de lieu ou de matériel.

L'application vise à offrir un accompagnement global combinant :

• activité physique,
• bien-être mental,
• nutrition avancée (pour les abonnés Premium),
• et recommandations personnalisées selon le niveau et la disponibilité de l'utilisateur.

---

### 2.3.2 Proposition de valeur de Moovly

| Critère | Autres applications | Moovly |
|---------|---------------------|--------|
| Accessibilité | Souvent nécessite un abonnement Premium | Accès gratuit à la majorité des contenus (plan Gratuit) |
| Matériel requis | Oui, souvent obligatoire | Aucun matériel requis |
| Personnalisation | Limitée (niveau, objectif) | Avancée (niveaux progressifs, système de points, progression automatique) |
| Motivation | Défis communautaires | Système de notifications en temps réel, récompenses progressives, système de niveaux |
| Temps moyen d'une séance | 20–45 min | 5–15 min, adaptable au planning de l'utilisateur |
| Type de contenu | Standardisé | Contextuel et évolutif selon les habitudes et le niveau |
| Technologie backend | Variable | Laravel 12 (PHP) avec API REST sécurisée via Laravel Sanctum |
| Front-end | Variable (React Native, natif, etc.) | React 19 configuré en Progressive Web App (PWA) |
| Base de données | Variable | MySQL avec Eloquent ORM |
| Approche globale | Fitness pur | Bien-être + forme + nutrition avancée + équilibre de vie |
| Mode hors ligne | Souvent limité | Fonctionnement hors ligne complet via Service Worker (PWA) |

---

### 2.3.3 Valeur ajoutée de Moovly

Moovly se distingue par :

• **L'ultra-personnalisation** : un système de niveaux progressifs (Débutant → Intermédiaire → Avancé → Élite → Légende) qui s'adapte automatiquement au profil et aux performances de chaque utilisateur.

• **L'intelligence contextuelle** : les séances et exercices suggérés varient selon le niveau de l'utilisateur, ses performances précédentes et son abonnement.

• **L'accessibilité universelle** : pas besoin de matériel, accessible hors ligne grâce à la technologie PWA, compatible avec tous les navigateurs modernes.

• **La simplicité d'usage** : interface claire développée avec Ant Design, expérience fluide et motivante, navigation intuitive.

• **L'intégration nutritionnelle** : pour les abonnés Premium, analyse nutritionnelle avancée avec intégration de l'API Edamam pour calculer les macros et analyser les repas.

• **La flexibilité technologique** : architecture moderne basée sur React (PWA) et Laravel, permettant une maintenance et une évolution facilitées.

---

### 2.3.4 Synthèse comparative

| Application | Personnalisation | Simplicité d'usage | Accessibilité | Motivation | Technologie |
|------------|-----------------|-------------------|---------------|------------|-------------|
| Nike Training Club | Moyenne | Bonne | Moyenne | Moyenne | Node.js / AWS |
| Freeletics | Élevée | Complexe | Moyenne | Forte | Go / Firebase |
| 7 Minutes Workout | Faible | Excellente | Élevée | Moyenne | Natif Android/iOS |
| FitOn | Moyenne | Bonne | Moyenne | Forte | React / GraphQL |
| **Moovly** | **Très élevée** | **Excellente** | **Très élevée** | **Élevée** | **Laravel 12 + MySQL + React 19 (PWA)** |

---

### 2.3.5 Objectif stratégique

L'objectif global de Moovly est de démocratiser l'accès au fitness digital en créant un environnement :

• simple, intuitif et motivant ;
• fondé sur une technologie fiable et sécurisée (Laravel, React, MySQL) ;
• accessible à tous les publics, y compris ceux disposant de peu de temps libre ;
• fonctionnant hors ligne grâce à la technologie Progressive Web App (PWA) ;
• offrant une progression personnalisée avec un système de niveaux adaptatif.

Moovly ne se contente pas d'offrir un service, mais une expérience de remise en forme complète centrée sur l'utilisateur, combinant activité physique, nutrition avancée (pour Premium) et suivi de progression intelligent.

