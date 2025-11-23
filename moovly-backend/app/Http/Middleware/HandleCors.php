<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class HandleCors
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Récupérer l'origine de la requête
        $origin = $request->headers->get('Origin');
        
        // Déterminer l'origine autorisée
        // Si l'origine est localhost, 127.0.0.1, ou une IP locale (192.168.x.x, 10.x.x.x, 172.16-31.x.x), l'autoriser
        $allowedOrigin = '*';
        $useCredentials = false;
        
        if ($origin) {
            // Vérifier si c'est une origine locale valide
            $isLocalOrigin = 
                strpos($origin, 'http://localhost') === 0 ||
                strpos($origin, 'http://127.0.0.1') === 0 ||
                preg_match('/^http:\/\/(192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[01])\.)/', $origin);
            
            if ($isLocalOrigin) {
                $allowedOrigin = $origin;
                $useCredentials = true;
            }
        }

        // Gérer les requêtes OPTIONS (preflight)
        if ($request->getMethod() === 'OPTIONS') {
            $response = response('', 200)
                ->header('Access-Control-Allow-Origin', $allowedOrigin)
                ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH')
                ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin, X-CSRF-TOKEN');
            
            if ($useCredentials) {
                $response->header('Access-Control-Allow-Credentials', 'true');
            }
            
            $response->header('Access-Control-Max-Age', '86400');
            
            return $response;
        }

        $response = $next($request);

        // Ajouter les headers CORS à la réponse
        $response->headers->set('Access-Control-Allow-Origin', $allowedOrigin);
        $response->headers->set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
        $response->headers->set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept, Origin, X-CSRF-TOKEN');
        
        if ($useCredentials) {
            $response->headers->set('Access-Control-Allow-Credentials', 'true');
        }
        
        $response->headers->set('Access-Control-Max-Age', '86400');

        return $response;
    }
}

