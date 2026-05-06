# --- Stage 1: Build (Compilation React) ---
FROM node:18-alpine AS build

# Crée le répertoire de travail
WORKDIR /app

# Copie package.json et package-lock.json pour installer les dépendances
COPY package*.json ./
RUN npm install

# Copie le reste du code source
COPY . .

# Exécute la commande de build React
# Cette commande génère les fichiers statiques dans le dossier 'build'
RUN npm run build

# --- Stage 2: Runtime (Serveur Web Nginx) ---
FROM nginx:stable-alpine AS final

# Copie la configuration Nginx personnalisée si nécessaire (souvent pour la gestion des routes React)
# Si vous n'avez pas de fichier nginx.conf personnalisé, cette étape est facultative.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copie les fichiers statiques générés à l'étape 'build' vers le répertoire de service Nginx
COPY --from=build /app/build /usr/share/nginx/html

# Le port 80 est le port par défaut de Nginx
EXPOSE 80

# Nginx démarre par défaut.
CMD ["nginx", "-g", "daemon off;"]
