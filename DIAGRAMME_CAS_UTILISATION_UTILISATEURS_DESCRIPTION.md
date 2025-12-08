# Diagramme de Cas d'Utilisation - Utilisateurs Moovly

## Description

Ce diagramme présente **uniquement** les cas d'utilisation accessibles aux utilisateurs (non-administrateurs) de l'application Moovly. Il exclut toutes les fonctionnalités d'administration.

---

## Acteurs Utilisateurs

### 1. Utilisateur Gratuit
Accès limité aux fonctionnalités de base :
- **Vidéos** : Maximum 3 vidéos par jour
- **Exercices** : Accès uniquement aux exercices de niveau débutant
- **Pas d'accès** : Favoris, notation, coaching, nutrition avancée

### 2. Utilisateur Basic
Accès étendu par rapport au plan gratuit :
- **Vidéos** : Accès illimité
- **Exercices** : Accès à tous les niveaux
- **Fonctionnalités supplémentaires** : Favoris, notation des vidéos
- **Pas d'accès** : Coaching personnalisé, nutrition avancée

### 3. Utilisateur Premium
Accès complet à toutes les fonctionnalités :
- **Tout ce que Basic a** : Vidéos illimitées, favoris, notation
- **Coaching personnalisé** : Sessions, objectifs, plans d'entraînement
- **Nutrition avancée** : Analyse de repas, plans nutritionnels

---

## Cas d'utilisation par type d'utilisateur

### ✅ Fonctionnalités communes (Gratuit, Basic, Premium)

#### Authentification et Profil
- ✅ S'inscrire
- ✅ Se connecter
- ✅ Se déconnecter
- ✅ Vérifier son email
- ✅ Consulter son profil
- ✅ Modifier son profil
- ✅ Consulter les statistiques

#### Vidéos (avec restrictions pour Gratuit)
- ✅ Consulter les vidéos
- ✅ Consulter une vidéo
  - **Gratuit** : Limité à 3 vidéos/jour
  - **Basic/Premium** : Illimité

#### Exercices (avec restrictions pour Gratuit)
- ✅ Consulter les exercices
- ✅ Consulter un exercice
- ✅ Compléter un exercice
  - **Gratuit** : Uniquement niveau débutant
  - **Basic/Premium** : Tous les niveaux

#### Abonnements
- ✅ Consulter les abonnements disponibles
- ✅ Souscrire à un abonnement
- ✅ Consulter son abonnement actuel
- ✅ Renouveler un abonnement
- ✅ Annuler un abonnement

#### Notifications
- ✅ Consulter les notifications
- ✅ Marquer une notification comme lue
- ✅ Marquer toutes les notifications comme lues
- ✅ Configurer les préférences de notifications

#### Avis et Feedbacks
- ✅ Consulter les avis
- ✅ Publier un avis
- ✅ Supprimer son avis

---

### 🔵 Fonctionnalités Basic uniquement (Basic et Premium)

#### Vidéos avancées
- ✅ Ajouter aux favoris
- ✅ Retirer des favoris
- ✅ Noter une vidéo
- ✅ Consulter les avis (extension de "Noter une vidéo")

**Note** : Les utilisateurs gratuits ne peuvent pas ajouter de favoris ni noter les vidéos.

---

### ⭐ Fonctionnalités Premium uniquement

#### Coaching Personnalisé
- ✅ Consulter les sessions de coaching
- ✅ Créer une session de coaching
- ✅ Modifier une session de coaching
- ✅ Supprimer une session de coaching
- ✅ Compléter une session
- ✅ Consulter les objectifs de coaching
- ✅ Créer un objectif de coaching
- ✅ Consulter le plan d'entraînement

**Restriction** : Tous ces cas d'utilisation incluent "Vérifier abonnement Premium" pour s'assurer que l'utilisateur a un abonnement Premium actif.

#### Nutrition Avancée
- ✅ Consulter les plans nutritionnels
- ✅ Analyser un repas
  - Inclut : Vérification Premium + Appel API Edamam
- ✅ Consulter l'historique des analyses
- ✅ Générer un plan nutritionnel hebdomadaire

**Restriction** : Tous ces cas d'utilisation incluent "Vérifier abonnement Premium".

---

## Relations entre cas d'utilisation

### Relations d'inclusion (<<include>>)

Ces relations sont **toujours exécutées** :

1. **S'inscrire** → **Envoyer code de vérification**
   - À chaque inscription, un code est envoyé par email

2. **Vérifier son email** → **Recevoir code de vérification**
   - La vérification nécessite la réception du code

3. **Consulter les statistiques** → **Calculer progression**
   - Les statistiques nécessitent le calcul de la progression

4. **Consulter une vidéo** → **Vérifier limite d'abonnement**
   - Vérifie si l'utilisateur gratuit n'a pas dépassé 3 vidéos/jour

5. **Compléter un exercice** → **Vérifier niveau utilisateur**
   - Vérifie que l'utilisateur a le niveau requis

6. **Compléter un exercice** → **Attribuer points**
   - Les points sont toujours attribués après complétion

7. **Compléter un exercice** → **Mettre à jour progression**
   - La progression est toujours mise à jour

8. **Souscrire à un abonnement** → **Vérifier paiement**
   - La souscription nécessite la vérification du paiement

9. **Tous les cas Premium** → **Vérifier abonnement Premium**
   - Vérifie que l'utilisateur a un abonnement Premium actif

10. **Analyser un repas** → **Appeler API Edamam**
    - L'analyse nécessite l'appel à l'API externe

### Relations d'extension (<<extend>>)

Ces relations sont **conditionnelles** :

1. **Recevoir notification d'abonnement** → **Souscrire à un abonnement**
   - **Condition** : Si les préférences de notifications sont activées
   - Une notification est envoyée après une souscription réussie

2. **Consulter les avis** → **Noter une vidéo**
   - **Condition** : Si l'utilisateur souhaite voir les avis avant de noter
   - L'utilisateur peut consulter les avis existants avant de noter

---

## Restrictions d'accès par abonnement

### Plan Gratuit
| Fonctionnalité | Accès |
|----------------|-------|
| Vidéos | ✅ 3 vidéos/jour maximum |
| Exercices | ✅ Niveau débutant uniquement |
| Favoris | ❌ Non disponible |
| Notation | ❌ Non disponible |
| Coaching | ❌ Non disponible |
| Nutrition avancée | ❌ Non disponible |

### Plan Basic
| Fonctionnalité | Accès |
|----------------|-------|
| Vidéos | ✅ Illimité |
| Exercices | ✅ Tous les niveaux |
| Favoris | ✅ Disponible |
| Notation | ✅ Disponible |
| Coaching | ❌ Non disponible |
| Nutrition avancée | ❌ Non disponible |

### Plan Premium
| Fonctionnalité | Accès |
|----------------|-------|
| Vidéos | ✅ Illimité |
| Exercices | ✅ Tous les niveaux |
| Favoris | ✅ Disponible |
| Notation | ✅ Disponible |
| Coaching | ✅ Disponible |
| Nutrition avancée | ✅ Disponible |

---

## Exemples de scénarios

### Scénario 1 : Utilisateur Gratuit consulte une vidéo
1. Utilisateur sélectionne une vidéo
2. **Système vérifie** : Limite d'abonnement (include)
   - Si < 3 vidéos aujourd'hui → Accès autorisé
   - Si ≥ 3 vidéos → Accès refusé
3. Vidéo affichée

### Scénario 2 : Utilisateur Basic ajoute une vidéo aux favoris
1. Utilisateur Basic consulte une vidéo
2. Utilisateur clique sur "Ajouter aux favoris"
3. Vidéo ajoutée aux favoris
4. **Optionnel** : Notification de confirmation (extend)

### Scénario 3 : Utilisateur Premium analyse un repas
1. Utilisateur Premium accède à la nutrition
2. **Système vérifie** : Abonnement Premium (include)
   - Si Premium actif → Continue
   - Si non Premium → Accès refusé
3. Utilisateur saisit un repas
4. **Système appelle** : API Edamam (include)
5. Analyse affichée avec macros et diagrammes

### Scénario 4 : Utilisateur souscrit à un abonnement
1. Utilisateur choisit un abonnement
2. Utilisateur confirme la souscription
3. **Système vérifie** : Paiement (include)
4. Abonnement activé
5. **Optionnel** : Notification envoyée (extend, si préférences activées)

---

## Visualisation

Pour visualiser le diagramme :

1. **Outil en ligne** : [PlantUML Web Server](http://www.plantuml.com/plantuml/uml/)
2. **Extension VS Code** : PlantUML
3. **Commande CLI** :
   ```bash
   java -jar plantuml.jar DIAGRAMME_CAS_UTILISATION_UTILISATEURS.puml
   ```

---

## Différences avec le diagramme complet

Ce diagramme simplifié :
- ✅ **Exclut** : Toutes les fonctionnalités d'administration
- ✅ **Se concentre** : Uniquement sur les droits des utilisateurs
- ✅ **Clarifie** : Les différences entre Gratuit, Basic et Premium
- ✅ **Simplifie** : La lecture en enlevant la complexité administrative

Le diagramme complet (`DIAGRAMME_CAS_UTILISATION.puml`) inclut également les fonctionnalités d'administration pour une vue d'ensemble complète du système.

