# 🔍 JobFinder - Application de Recherche d'Emploi

**JobFinder** est une Single Page Application (SPA) moderne développée avec **Angular 17+**. Elle permet aux chercheurs d'emploi de centraliser leurs recherches en agrégeant des offres provenant d'APIs internationales, de gérer leurs favoris avec **NgRx** et de suivre l'état de leurs candidatures en temps réel.

---

## 🚀 Fonctionnalités

### 🌐 Recherche d'Offres
* **Moteur de recherche multicritères** : Filtrage par mots-clés (titre du poste uniquement) et localisation.
* **Consommation d'API Externes** : Intégration avec des sources internationales (Adzuna, etc.).
* **Pagination & Tri** : Résultats fluides avec tri par date de publication (du plus récent au plus ancien).
* **Indicateur de chargement** : Expérience utilisateur optimisée durant les appels API.

### 🔐 Authentification (Simulation)
* **Système de compte** : Inscription et connexion via une "Fake Auth" utilisant **JSON Server**.
* **Sécurisation** : Protection des routes par `AuthGuard`.
* **Persistance** : Gestion de la session via `localStorage` ou `sessionStorage`.

### ❤️ Gestion des Favoris (State Management)
* **NgRx** : Utilisation du store pour une gestion d'état globale et réactive.
* **Persistence** : Sauvegarde des favoris dans `db.json` associée à l'ID utilisateur.
* **Contrôle de doublons** : Un utilisateur ne peut pas ajouter deux fois la même offre.

### 📝 Suivi des Candidatures
* **Dashboard de suivi** : Liste complète des candidatures envoyées.
* **États personnalisés** : Gestion des statuts (*En attente, Accepté, Refusé*).
* **Notes personnelles** : Ajout de commentaires pour chaque candidature.

---

## 🛠️ Stack Technique

| Technologie | Utilisation |
| :--- | :--- |
| **Angular 17+** | Framework principal (Standalone components) |
| **NgRx** | Gestion d'état pour la partie Favoris |
| **RxJS** | Programmation réactive et Observables |
| **JSON Server** | Simulation d'API REST (db.json) |
| **Tailwind / Bootstrap** | Design responsive et UI |

---

## 📂 Structure du Projet

```text
src/
├── app/
│   ├── core/            # Guards, Intercepteurs, Services globaux
│   ├── shared/          # Composants réutilisables, Pipes
│   ├── features/        # Pages et modules métiers (Auth, Jobs, Tracking)
│   ├── store/           # NgRx (Actions, Reducers, Selectors, Effects)
│   └── app.routes.ts    # Routage et Lazy Loading
└── assets/              # Fichiers statiques
