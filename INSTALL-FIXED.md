# Installation Corrigée - Pterodactyl Gaming Theme

## 🔧 Correction des problèmes d'installation

Les erreurs ont été corrigées :
- ✅ Suppression de `vite-plugin-static-copy` (dépendance inexistante)
- ✅ Ajout des fichiers manquants (app.tsx, tsconfig.json, postcss.config.js)
- ✅ Configuration Vite corrigée
- ✅ Scripts d'installation mis à jour

## 🚀 Installation Corrigée

### 1. Nettoyer l'installation précédente
```bash
# Si vous avez déjà tenté l'installation
cd /var/www/pterodactyl
rm -rf node_modules package-lock.json
```

### 2. Copier les fichiers corrigés
```bash
# Depuis votre répertoire de thème
cp -r * /var/www/pterodactyl/

# Naviguer dans le répertoire Pterodactyl
cd /var/www/pterodactyl
```

### 3. Installer les dépendances
```bash
npm install
```

### 4. Build des assets
```bash
npm run build
```

### 5. Clear cache Laravel
```bash
php artisan cache:clear
php artisan config:clear
php artisan view:clear
```

### 6. Permissions
```bash
chown -R www-data:www-data /var/www/pterodactyl
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/
```

## 📋 Fichiers ajoutés/corrigés

- `package.json` - Dépendances corrigées
- `tsconfig.json` - Configuration TypeScript
- `postcss.config.js` - Configuration PostCSS
- `resources/scripts/app.tsx` - Point d'entrée React
- `resources/scripts/styles/theme.css` - Styles CSS

## 🎯 Commandes utiles

```bash
# Développement avec watch
npm run watch

# Build de production
npm run build:production

# Linter
npm run lint

# Type checking
npm run type-check
```

## ✅ Vérification

Après installation, vérifiez :
1. Les fichiers dans `public/assets/`
2. Le thème appliqué dans le navigateur
3. Aucune erreur dans la console

Le thème est maintenant prêt à être installé !
