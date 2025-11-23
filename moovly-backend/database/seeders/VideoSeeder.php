<?php

namespace Database\Seeders;

use App\Models\Video;
use Illuminate\Database\Seeder;

class VideoSeeder extends Seeder
{
    public function run(): void
    {
        $videos = [
            [
                'title' => 'Échauffement - 10 minutes',
                'instructor' => 'Coach Sarah',
                'category' => 'HIIT & Transformation',
                'youtube_url' => 'https://www.youtube.com/embed/fIKcsi91j3c?si=xNEi43T2h2v0qBaO',
                'status' => 'published',
                'views' => 150,
                'likes' => 25,
            ],
            [
                'title' => 'Exercices à domicile - 20 minutes',
                'instructor' => 'Coach Mike',
                'category' => 'Musculation & Force',
                'youtube_url' => 'https://www.youtube.com/embed/Da_fTfxFvgc?si=ahhTAJVxhEBg_G8X',
                'status' => 'published',
                'views' => 200,
                'likes' => 35,
            ],
            [
                'title' => 'Yoga pour débutants',
                'instructor' => 'Coach Emma',
                'category' => 'Yoga & Bien-être',
                'youtube_url' => 'https://www.youtube.com/embed/v7AYKMP6rOE',
                'status' => 'published',
                'views' => 180,
                'likes' => 30,
            ],
        ];

        foreach ($videos as $video) {
            Video::create($video);
        }
    }
}
