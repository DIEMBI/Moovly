# Instructions pour ajouter les exercices débutant

## Exécution du script

Pour ajouter les 20 exercices débutant à votre base de données, exécutez la commande suivante depuis le terminal :

```bash
cd moovly-backend
php add_beginner_exercises.php
```

## Ce que fait le script

1. ✅ Vérifie combien d'exercices débutant existent déjà
2. ✅ Ajoute uniquement les nouveaux exercices (évite les doublons)
3. ✅ Affiche un résumé avec :
   - Nombre d'exercices ajoutés
   - Nombre d'exercices ignorés (déjà existants)
   - Total d'exercices débutant disponibles
   - Total de points disponibles
   - Confirmation si c'est suffisant pour la progression

## Résultat attendu

Après l'exécution, vous devriez avoir :
- **20 exercices débutant** au total
- **200 points totaux** disponibles
- Un utilisateur peut compléter 20 exercices différents pour atteindre 200 points
- Passage automatique de "Débutant" à "Intermédiaire" après 200 points

## Alternative : Utiliser le seeder

Si vous préférez réinitialiser tous les exercices :

```bash
cd moovly-backend
php artisan db:seed --class=ExerciseSeeder
```

⚠️ **Attention** : Cette méthode peut créer des doublons si des exercices existent déjà.

