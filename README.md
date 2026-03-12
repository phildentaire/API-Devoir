# ⚓ Port de Plaisance Russell — API

Application web de gestion des réservations de catways du Port de Plaisance Russell.

## 🚀 Installation:

```bash
# Cloner le dépôt
git clone https://github.com/votre-username/port-russell.git
cd port-russell

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditez .env avec vos valeurs

# Importer les données de démo
npm run seed

# Démarrer l'application
npm start
# ou en développement
npm run dev
```

## ⚙️ Variables d'environnement (.env):

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/port-russell
JWT_SECRET=votre_secret_jwt_tres_long_et_securise
SESSION_SECRET=votre_secret_session_tres_long_et_securise
NODE_ENV=development
```

## 👤 Compte de démonstration:

Après le seed :
- **Email** : admin@port-russell.fr
- **Mot de passe** : Admin123!

## 📋 Routes disponibles:

### Authentification
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | / | Page d'accueil |
| GET | /login | Page de connexion |
| POST | /login | Connexion |
| GET | /logout | Déconnexion |
| GET | /dashboard | Tableau de bord (auth requis) |
| GET | /docs | Documentation API |

### Catways
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /catways | Liste tous les catways |
| GET | /catways/:id | Détails d'un catway |
| POST | /catways | Créer un catway |
| PUT | /catways/:id | Modifier l'état d'un catway |
| DELETE | /catways/:id | Supprimer un catway |

### Réservations
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /catways/:id/reservations | Liste les réservations d'un catway |
| GET | /catways/:id/reservations/:idRes | Détails d'une réservation |
| POST | /catways/:id/reservations | Créer une réservation |
| PUT | /catways/:id/reservations/:idRes | Modifier une réservation |
| DELETE | /catways/:id/reservations/:idRes | Supprimer une réservation |

### Utilisateurs
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /users | Liste tous les utilisateurs |
| GET | /users/:email | Détails d'un utilisateur |
| POST | /users | Créer un utilisateur |
| PUT | /users/:email | Modifier un utilisateur |
| DELETE | /users/:email | Supprimer un utilisateur |

## 🛠️ Stack technique

- **Backend** : Node.js / Express.js
- **Base de données** : MongoDB / Mongoose
- **Authentification** : Sessions Express + JWT
- **Template engine** : EJS
- **Sécurité** : bcryptjs (hash des mots de passe)

## 📦 Importer les données manuellement (MongoDB):

```bash
mongoimport --jsonArray --db port-russell --collection catways --file catways.json
mongoimport --jsonArray --db port-russell --collection reservations --file reservations.json
```

## 🌐 Déploiement (Render):

1. Créer un compte sur [render.com](https://render.com)
2. Nouveau "Web Service" → connecter le dépôt GitHub
3. **Build Command** : `npm install`
4. **Start Command** : `node server.js`
5. Ajouter les variables d'environnement dans le dashboard Render.
6. Utiliser MongoDB Atlas pour la base de données en production.

## Infos: Je ne fais que deux commits car je ne souhaitais pas en faire beaucoup( il se peut qu'il y en ait un troisième car je pense toujours a rajouter des choses). Par conséquent j'ai d'abord fait l'entièreté de l'API puis fait un permier commit.Ensuite je fais un second commit où je modifie certaines choses après réflexion (même si c'est d'odre ésthétique.) ##

(Du CSS a été ajouté par moi-même pour le rendu graphique de l'appli.)*