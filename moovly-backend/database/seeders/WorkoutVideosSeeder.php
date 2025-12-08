<?php

namespace Database\Seeders;

use App\Models\Video;
use Illuminate\Database\Seeder;

class WorkoutVideosSeeder extends Seeder
{
    /**
     * Seed des vidéos pour tous les types d'entraînement du coaching personnalisé
     */
    public function run(): void
    {
        $videos = [
            // Cardio HIIT (catégorie: hiit)
            [
                'title' => 'HIIT Intense - 30 minutes',
                'instructor' => 'Coach Sarah',
                'category' => 'hiit',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 150,
                'likes' => 25,
            ],
            [
                'title' => 'HIIT Débutant - 20 minutes',
                'instructor' => 'Coach Mike',
                'category' => 'hiit',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 200,
                'likes' => 35,
            ],
            [
                'title' => 'HIIT Avancé - 45 minutes',
                'instructor' => 'Coach Emma',
                'category' => 'hiit',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 180,
                'likes' => 30,
            ],

            // Musculation - Haut du corps (catégorie: upper-body)
            [
                'title' => 'Haut du corps - Pectoraux et Triceps',
                'instructor' => 'Coach John',
                'category' => 'upper-body',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 250,
                'likes' => 40,
            ],
            [
                'title' => 'Haut du corps - Dos et Biceps',
                'instructor' => 'Coach Sarah',
                'category' => 'upper-body',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 220,
                'likes' => 38,
            ],
            [
                'title' => 'Haut du corps - Épaules',
                'instructor' => 'Coach Mike',
                'category' => 'upper-body',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 190,
                'likes' => 32,
            ],

            // Musculation - Bas du corps (catégorie: lower-body)
            [
                'title' => 'Bas du corps - Jambes complètes',
                'instructor' => 'Coach Emma',
                'category' => 'lower-body',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 280,
                'likes' => 45,
            ],
            [
                'title' => 'Bas du corps - Fessiers',
                'instructor' => 'Coach Sarah',
                'category' => 'lower-body',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 300,
                'likes' => 50,
            ],
            [
                'title' => 'Bas du corps - Quadriceps',
                'instructor' => 'Coach John',
                'category' => 'lower-body',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 240,
                'likes' => 42,
            ],

            // Musculation - Corps complet (catégorie: full-body)
            [
                'title' => 'Entraînement Corps Complet - 30 min',
                'instructor' => 'Coach Mike',
                'category' => 'full-body',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 350,
                'likes' => 55,
            ],
            [
                'title' => 'Full Body - Débutant',
                'instructor' => 'Coach Emma',
                'category' => 'full-body',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 320,
                'likes' => 48,
            ],
            [
                'title' => 'Full Body - Avancé',
                'instructor' => 'Coach Sarah',
                'category' => 'full-body',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 290,
                'likes' => 46,
            ],

            // Cardio (catégorie: cardio)
            [
                'title' => 'Cardio - Course à pied',
                'instructor' => 'Coach John',
                'category' => 'cardio',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 180,
                'likes' => 30,
            ],
            [
                'title' => 'Cardio - Vélo',
                'instructor' => 'Coach Mike',
                'category' => 'cardio',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 160,
                'likes' => 28,
            ],
            [
                'title' => 'Cardio - Intervalles',
                'instructor' => 'Coach Emma',
                'category' => 'cardio',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 200,
                'likes' => 35,
            ],

            // Yoga (catégorie: yoga)
            [
                'title' => 'Yoga pour débutants',
                'instructor' => 'Coach Sarah',
                'category' => 'yoga',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 400,
                'likes' => 60,
            ],
            [
                'title' => 'Yoga - Récupération',
                'instructor' => 'Coach Emma',
                'category' => 'yoga',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 380,
                'likes' => 58,
            ],
            [
                'title' => 'Yoga - Flow complet',
                'instructor' => 'Coach John',
                'category' => 'yoga',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 360,
                'likes' => 55,
            ],

            // Pilates (catégorie: pilates)
            [
                'title' => 'Pilates - Débutant',
                'instructor' => 'Coach Sarah',
                'category' => 'pilates',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 220,
                'likes' => 38,
            ],
            [
                'title' => 'Pilates - Intermédiaire',
                'instructor' => 'Coach Mike',
                'category' => 'pilates',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 200,
                'likes' => 35,
            ],
            [
                'title' => 'Pilates - Renforcement',
                'instructor' => 'Coach Emma',
                'category' => 'pilates',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 240,
                'likes' => 40,
            ],

            // Stretching (catégorie: stretching)
            [
                'title' => 'Étirements - Récupération',
                'instructor' => 'Coach John',
                'category' => 'stretching',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 300,
                'likes' => 50,
            ],
            [
                'title' => 'Stretching - Flexibilité',
                'instructor' => 'Coach Sarah',
                'category' => 'stretching',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 280,
                'likes' => 48,
            ],
        ];

        foreach ($videos as $video) {
            // Vérifier si la vidéo existe déjà pour éviter les doublons
            $exists = Video::where('title', $video['title'])
                ->where('category', $video['category'])
                ->first();
            
            if (!$exists) {
                Video::create($video);
            }
        }
    }
}

