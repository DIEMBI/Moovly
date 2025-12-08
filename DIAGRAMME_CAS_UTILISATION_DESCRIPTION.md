# Diagramme de Cas d'Utilisation - Moovly

## Description du DCU

Ce document décrit le diagramme de cas d'utilisation (DCU) de l'application Moovly, qui modélise les interactions entre les différents acteurs et le système.

---

## Acteurs

### 1. Utilisateur (Acteur principal)
L'acteur principal représentant tous les utilisateurs de l'application. Il se spécialise en trois types :

- **Utilisateur Gratuit** : Accès limité (3 vidéos/jour, exercices débutants uniquement)
- **Utilisateur Basic** : Accès étendu aux vidéos et exercices
- **Utilisateur Premium** : Accès complet incluant coaching personnalisé et nutrition avancée

### 2. Administrateur
Acteur spécialisé qui hérite de "Utilisateur" et dispose de droits supplémentaires pour gérer le contenu et les utilisateurs.

### 3. Système
Acteur représentant les processus automatiques du système (envoi de codes de vérification, notifications automatiques).

---

## Cas d'utilisation - Relations

Afin d'optimiser la formalisation des besoins en ayant recours à l'utilisation du DCU, trois (3) relations peuvent être décrites entre les cas d'utilisation :

### 1. Relation d'inclusion : « include »

La relation d'inclusion (`<<include>>`) indique qu'un cas d'utilisation **doit toujours** inclure un autre cas d'utilisation. C'est une relation obligatoire et systématique.

#### Exemples dans Moovly :

- **"S'inscrire" include "Envoyer code de vérification"**
  - Lors de l'inscription, le système doit toujours envoyer un code de vérification par email.

- **"Vérifier son email" include "Recevoir code de vérification"**
  - La vérification de l'email nécessite toujours la réception du code.

- **"Consulter une vidéo" include "Vérifier limite d'abonnement"**
  - Avant de permettre la consultation d'une vidéo, le système doit vérifier si l'utilisateur n'a pas dépassé sa limite quotidienne (3 vidéos pour les utilisateurs gratuits).

- **"Compléter un exercice" include "Vérifier niveau utilisateur"**
  - Avant de permettre la complétion, le système vérifie que l'utilisateur a le niveau requis.

- **"Compléter un exercice" include "Attribuer points"**
  - Après la complétion, les points sont toujours attribués.

- **"Compléter un exercice" include "Mettre à jour progression"**
  - La progression de l'utilisateur est toujours mise à jour après complétion.

- **"Souscrire à un abonnement" include "Vérifier paiement"**
  - La souscription nécessite toujours la vérification du paiement.

- **"Analyser un repas" include "Vérifier abonnement Premium"**
  - L'analyse de repas nécessite un abonnement Premium actif.

- **"Analyser un repas" include "Appeler API Edamam"**
  - L'analyse nécessite toujours l'appel à l'API externe Edamam.

---

### 2. Relation d'extension : « extend »

La relation d'extension (`<<extend>>`) indique qu'un cas d'utilisation peut **optionnellement** étendre un autre cas d'utilisation dans certaines conditions. C'est une relation conditionnelle.

#### Exemples dans Moovly :

- **"Recevoir notification d'abonnement" extend "Souscrire à un abonnement"**
  - Après une souscription réussie, le système peut (optionnellement) envoyer une notification de confirmation.
  - **Condition** : Si les préférences de notifications de l'utilisateur sont activées.

- **"Consulter les avis" extend "Noter une vidéo"**
  - Lors de la notation d'une vidéo, l'utilisateur peut (optionnellement) consulter les avis existants avant de noter.
  - **Condition** : Si l'utilisateur souhaite voir les avis avant de noter.

---

### 3. Relation de généralisation

La relation de généralisation (flèche avec triangle) indique qu'un cas d'utilisation ou un acteur est une **spécialisation** d'un autre.

#### Généralisation des acteurs :

- **Utilisateur Premium** généralise **Utilisateur**
- **Utilisateur Basic** généralise **Utilisateur**
- **Utilisateur Gratuit** généralise **Utilisateur**
- **Administrateur** généralise **Utilisateur**

Cela signifie que tous ces acteurs héritent des capacités de l'acteur "Utilisateur" de base.

#### Généralisation des cas d'utilisation (Administration) :

- **"Gérer les utilisateurs"** généralise :
  - "Créer utilisateur"
  - "Modifier utilisateur"
  - "Supprimer utilisateur"

- **"Gérer les vidéos"** généralise :
  - "Créer vidéo"
  - "Modifier vidéo"
  - "Supprimer vidéo"

- **"Gérer les exercices"** généralise :
  - "Créer exercice"
  - "Modifier exercice"
  - "Supprimer exercice"

- **"Gérer les abonnements"** généralise :
  - "Créer abonnement"
  - "Modifier abonnement"
  - "Supprimer abonnement"

- **"Gérer les notifications globales"** généralise :
  - "Créer notification"
  - "Modifier notification"
  - "Supprimer notification"

- **"Gérer les avis"** généralise :
  - "Consulter tous les avis"
  - "Supprimer un avis"

---

## Organisation par Packages

Le diagramme est organisé en 9 packages fonctionnels :

1. **Authentification et Profil** : Gestion de l'inscription, connexion, profil utilisateur
2. **Gestion des Vidéos** : Consultation, favoris, notation des vidéos
3. **Gestion des Exercices** : Consultation et complétion des exercices
4. **Gestion des Abonnements** : Souscription, renouvellement, annulation
5. **Coaching Personnalisé** (Premium uniquement) : Sessions, objectifs, plans d'entraînement
6. **Nutrition Avancée** (Premium uniquement) : Analyse de repas, plans nutritionnels
7. **Gestion des Notifications** : Consultation et configuration des notifications
8. **Avis et Feedbacks** : Publication et consultation des avis
9. **Administration** : Gestion complète du contenu et des utilisateurs (Admin uniquement)

---

## Codes couleur

Le diagramme utilise des codes couleur pour faciliter la lecture :

- **Vert clair** : Cas d'utilisation accessibles aux utilisateurs gratuits
- **Bleu clair** : Cas d'utilisation accessibles aux utilisateurs Basic
- **Jaune clair** : Cas d'utilisation Premium uniquement
- **Orange clair** : Cas d'utilisation réservés aux administrateurs

---

## Cas d'utilisation avec restrictions d'accès

### Premium uniquement :
- Tous les cas d'utilisation du package "Coaching Personnalisé"
- Tous les cas d'utilisation du package "Nutrition Avancée"

Ces cas d'utilisation incluent systématiquement "Vérifier abonnement Premium" pour s'assurer que l'utilisateur a les droits nécessaires.

### Administrateur uniquement :
- Tous les cas d'utilisation du package "Administration"

---

## Utilisation du diagramme

Ce diagramme peut être utilisé pour :

1. **Documentation** : Comprendre l'ensemble des fonctionnalités de l'application
2. **Développement** : Guider l'implémentation des fonctionnalités
3. **Tests** : Identifier les scénarios de test à couvrir
4. **Formation** : Former les nouveaux développeurs ou utilisateurs
5. **Communication** : Présenter les fonctionnalités aux parties prenantes

---

## Génération du diagramme

Pour visualiser le diagramme, utilisez un outil compatible PlantUML :

- **En ligne** : [PlantUML Web Server](http://www.plantuml.com/plantuml/uml/)
- **Extension VS Code** : PlantUML
- **Plugin IntelliJ** : PlantUML integration
- **Outils CLI** : PlantUML JAR

Commande pour générer une image PNG :
```bash
java -jar plantuml.jar DIAGRAMME_CAS_UTILISATION.puml
```

---

## Notes importantes

1. **Relations include** : Toujours exécutées, pas de condition
2. **Relations extend** : Conditionnelles, dépendent du contexte
3. **Généralisation** : Héritage de capacités entre acteurs ou cas d'utilisation
4. **Packages** : Organisation logique par domaine fonctionnel
5. **Couleurs** : Aide visuelle pour identifier les restrictions d'accès

---

## Évolutions possibles

Le diagramme peut être étendu pour inclure :

- Cas d'utilisation pour les fonctionnalités futures (chat, communauté, etc.)
- Relations supplémentaires si de nouvelles dépendances apparaissent
- Nouveaux acteurs si de nouveaux types d'utilisateurs sont ajoutés

