# Figure 2 : Architecture de l'application Moovly

## Description

Ce diagramme représente l'architecture globale de l'application Moovly, basée sur une architecture client-serveur moderne avec séparation des responsabilités en trois couches principales.

## Diagramme Mermaid

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#1890ff', 'primaryTextColor':'#fff', 'primaryBorderColor':'#1890ff', 'lineColor':'#1890ff', 'secondaryColor':'#52c41a', 'tertiaryColor':'#faad14'}}}%%

graph TB
    subgraph Frontend["🖥️ FRONTEND (React 19 - PWA)"]
        direction TB
        Components["📦 Composants React<br/>+ Ant Design"]
        ContextAPI["🔄 Context API<br/>(État global)"]
        Router["🧭 React Router DOM"]
        ServiceWorker["⚙️ Service Worker<br/>(PWA)"]
        
        Components --- ContextAPI
        Components --- Router
        Components --- ServiceWorker
    end
    
    subgraph Backend["⚙️ BACKEND (Laravel 12 - API REST)"]
        direction TB
        Controllers["🎮 Controllers<br/>(API)"]
        Services["🔧 Services<br/>(Métier)"]
        Models["📊 Models<br/>(Eloquent ORM)"]
        Sanctum["🔐 Laravel Sanctum<br/>(Authentification)"]
        
        Controllers --- Services
        Controllers --- Sanctum
        Services --- Models
    end
    
    subgraph Database["💾 BASE DE DONNÉES (MySQL)"]
        direction TB
        Tables["📋 Tables:<br/>• Users<br/>• Subscriptions<br/>• Exercises<br/>• Videos<br/>• Notifications<br/>• Nutrition<br/>• Coaching"]
    end
    
    Frontend -->|"HTTP/JSON<br/>(Laravel Sanctum Token)"| Backend
    Backend -->|"Eloquent ORM"| Database
    
    style Frontend fill:#e6f7ff,stroke:#1890ff,stroke-width:3px
    style Backend fill:#f6ffed,stroke:#52c41a,stroke-width:3px
    style Database fill:#fffbe6,stroke:#faad14,stroke-width:3px
    style Components fill:#bae7ff,stroke:#1890ff,stroke-width:2px
    style ContextAPI fill:#bae7ff,stroke:#1890ff,stroke-width:2px
    style Router fill:#bae7ff,stroke:#1890ff,stroke-width:2px
    style ServiceWorker fill:#bae7ff,stroke:#1890ff,stroke-width:2px
    style Controllers fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Services fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Models fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Sanctum fill:#d9f7be,stroke:#52c41a,stroke-width:2px
    style Tables fill:#fff1b8,stroke:#faad14,stroke-width:2px
```

## Version alternative (sans emojis) pour export professionnel

```mermaid
graph TB
    subgraph Frontend["FRONTEND (React 19 - PWA)"]
        direction TB
        Components["Composants React + Ant Design"]
        ContextAPI["Context API (État global)"]
        Router["React Router DOM"]
        ServiceWorker["Service Worker (PWA)"]
        
        Components --- ContextAPI
        Components --- Router
        Components --- ServiceWorker
    end
    
    subgraph Backend["BACKEND (Laravel 12 - API REST)"]
        direction TB
        Controllers["Controllers (API)"]
        Services["Services (Métier)"]
        Models["Models (Eloquent ORM)"]
        Sanctum["Laravel Sanctum (Authentification)"]
        
        Controllers --- Services
        Controllers --- Sanctum
        Services --- Models
    end
    
    subgraph Database["BASE DE DONNÉES (MySQL)"]
        direction TB
        Tables["Tables: Users, Subscriptions, Exercises, Videos, Notifications, Nutrition, Coaching"]
    end
    
    Frontend -->|"HTTP/JSON (Laravel Sanctum Token)"| Backend
    Backend -->|"Eloquent ORM"| Database
    
    style Frontend fill:#e6f7ff,stroke:#1890ff,stroke-width:3px
    style Backend fill:#f6ffed,stroke:#52c41a,stroke-width:3px
    style Database fill:#fffbe6,stroke:#faad14,stroke-width:3px
```

## Éléments de l'architecture

### 1. Couche Présentation (Frontend)
- **React 19** : Bibliothèque JavaScript pour l'interface utilisateur
- **Progressive Web App (PWA)** : Application installable sur mobile
- **Ant Design** : Bibliothèque de composants UI
- **Context API** : Gestion de l'état global
- **React Router DOM** : Navigation entre les pages
- **Service Worker** : Fonctionnement hors ligne et mise en cache

### 2. Couche Métier (Backend)
- **Laravel 12** : Framework PHP pour l'API REST
- **Architecture MVC** : Model-View-Controller
- **Controllers** : Gestion des requêtes HTTP
- **Services** : Logique métier (ex: EdamamService)
- **Models** : Représentation des entités via Eloquent ORM
- **Laravel Sanctum** : Authentification par tokens

### 3. Couche Données
- **MySQL** : Base de données relationnelle
- **Tables principales** : Users, Subscriptions, Exercises, Videos, Notifications, Nutrition, Coaching
- **Eloquent ORM** : Abstraction des données

### Communication
- **Frontend ↔ Backend** : Requêtes HTTP (GET, POST, PUT, DELETE) en format JSON
- **Authentification** : Tokens générés par Laravel Sanctum
- **Backend ↔ Base de données** : Via Eloquent ORM
- **CORS** : Configuration pour autoriser les requêtes cross-origin

## Comment utiliser ce diagramme

1. **Pour visualiser dans un éditeur Markdown** : Les fichiers `.md` avec Mermaid sont automatiquement rendus dans de nombreux éditeurs (VS Code avec extension Mermaid, GitHub, GitLab, etc.)

2. **Pour convertir en image** :
   - Utiliser [Mermaid Live Editor](https://mermaid.live/) : Copier le code Mermaid et exporter en PNG/SVG
   - Utiliser des outils en ligne comme [Mermaid.ink](https://mermaid.ink/)
   - Utiliser des extensions VS Code comme "Markdown Preview Mermaid Support"

3. **Pour insérer dans Word** :
   - Exporter le diagramme en PNG ou SVG depuis Mermaid Live Editor
   - Insérer l'image dans Word
   - Ajouter la légende : "Figure 2 : Architecture de l'application Moovly"

## Placement dans le mémoire

- **Chapitre** : Chapitre 1 - Présentation Générale
- **Section** : 1.1.1 ou 1.1.2 (Évolution du marché / Technologies mobiles)
- **Légende** : "Figure 2 : Architecture de l'application Moovly"

