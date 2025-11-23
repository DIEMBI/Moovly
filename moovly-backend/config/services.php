<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'edamam' => [
        'app_id' => env('EDAMAM_APP_ID', '206d5bc8'),
        'app_key' => env('EDAMAM_APP_KEY', '04e52a51ac5e8a5a18728d6af9ad15e7'),
        'food_database_url' => 'https://api.edamam.com/api/food-database/v2/parser',
        'nutrition_analysis_url' => 'https://api.edamam.com/api/nutrition-details',
        'recipe_search_url' => 'https://api.edamam.com/api/recipes/v2',
    ],

];
