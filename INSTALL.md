# Pterodactyl Gaming Theme - Guide d'Installation

## 🎮 Thème Gaming Moderne pour Pterodactyl Panel

Un thème complet et moderne avec design sombre, animations fluides et interface gaming/hosting professionnelle.

### ✨ Caractéristiques Principales

- **🎨 Design Gaming Moderne**: Interface sombre avec couleurs violet/bleu/noir
- **⚡ Animations Fluides**: Transitions, hover effects et particules
- **📱 Responsive**: Parfait sur mobile et desktop
- **🔧 Composants React**: Dashboard et sidebar redéfinis
- **🎯 Performance Optimisée**: Build optimisé avec Vite
- **🌙 Mode Sombre**: Design sombre par défaut

### 📋 Prérequis

- **Pterodactyl Panel**: Version 1.0.x ou supérieure
- **Node.js**: Version 16.0.0 ou supérieure
- **npm**: Version 8.0.0 ou supérieure
- **PHP**: Version 8.0 ou supérieure
- **Composer**: Version 2.0 ou supérieure

### 🚀 Installation Rapide

#### 1. Téléchargement du Thème

```bash
# Cloner le repository
git clone https://github.com/your-username/pterodactyl-gaming-theme.git
cd pterodactyl-gaming-theme

# Ou télécharger le ZIP et extraire
```

#### 2. Installation des Dépendances

```bash
# Installer les dépendances Node.js
npm install

# Installer les dépendances PHP (si nécessaire)
composer install
```

#### 3. Configuration du Build

```bash
# Copier les fichiers dans le panel Pterodactyl
cp -r resources/scripts/* /var/www/pterodactyl/resources/scripts/
cp -r resources/css/* /var/www/pterodactyl/resources/css/
cp -r resources/views/* /var/www/pterodactyl/resources/views/
cp -r resources/js/* /var/www/pterodactyl/resources/js/
cp package.json /var/www/pterodactyl/
cp tailwind.config.js /var/www/pterodactyl/
cp vite.config.ts /var/www/pterodactyl/
```

#### 4. Build des Assets

```bash
# Naviguer dans le répertoire du panel
cd /var/www/pterodactyl

# Build de production
npm run build

# Ou développement avec watch
npm run watch
```

#### 5. Configuration de Pterodactyl

```bash
# Clear cache Laravel
php artisan cache:clear
php artisan config:clear
php artisan view:clear

# Optimiser les assets
php artisan optimize
```

#### 6. Permissions

```bash
# Corriger les permissions
chown -R www-data:www-data /var/www/pterodactyl
chmod -R 755 /var/www/pterodactyl/storage
chmod -R 755 /var/www/pterodactyl/bootstrap/cache
```

### 🔧 Configuration Personnalisée

#### Modification des Couleurs

Éditez `resources/css/theme.css` :

```css
:root {
  --primary-color: #8b5cf6;    /* Violet principal */
  --secondary-color: #3b82f6;   /* Bleu secondaire */
  --accent-color: #06b6d4;      /* Cyan accent */
  --bg-primary: #0f0f23;        /* Fond principal */
  --bg-secondary: #1a1a2e;      /* Fond secondaire */
}
```

#### Configuration Tailwind

Éditez `tailwind.config.js` pour personnaliser :

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#8b5cf6',  // Modifier la couleur principale
      },
    },
  },
}
```

### 📁 Structure des Fichiers

```
pterodactyl-gaming-theme/
├── resources/
│   ├── scripts/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx       # Dashboard React
│   │   │   ├── Sidebar.tsx         # Sidebar React
│   │   │   └── elements/
│   │   │       ├── Button.tsx     # Boutons modernes
│   │   │       └── Card.tsx       # Cartes stylées
│   │   └── app.tsx                # Point d'entrée React
│   ├── css/
│   │   └── theme.css              # Styles CSS personnalisés
│   ├── views/
│   │   ├── layouts/
│   │   │   └── app.blade.php      # Layout principal
│   │   └── dashboard.blade.php    # Vue dashboard
│   └── js/
│       └── theme.js               # JavaScript du thème
├── package.json                    # Dépendances Node.js
├── tailwind.config.js              # Configuration Tailwind
├── vite.config.ts                  # Configuration Vite
└── INSTALL.md                      # Ce fichier
```

### 🎨 Personnalisation

#### Logo Personnalisé

1. Remplacez le SVG dans `resources/views/layouts/app.blade.php`
2. Modifiez les couleurs dans le CSS

#### Animations Supplémentaires

Ajoutez vos animations dans `resources/js/theme.js` :

```javascript
// Animation personnalisée
function customAnimation() {
  const element = document.querySelector('.custom-element');
  element.classList.add('animate-float');
}
```

#### Composants React Supplémentaires

Créez de nouveaux composants dans `resources/scripts/components/` :

```tsx
import React from 'react';

const CustomComponent: React.FC = () => {
  return (
    <div className="custom-component">
      {/* Votre contenu */}
    </div>
  );
};

export default CustomComponent;
```

### 🐛 Dépannage

#### Problèmes Communs

**1. Erreur de build**
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run build
```

**2. Styles non appliqués**
```bash
# Clear cache Laravel
php artisan cache:clear
php artisan view:clear

# Vérifier les permissions
chown -R www-data:www-data /var/www/pterodactyl
```

**3. Composants React non fonctionnels**
```bash
# Vérifier la configuration Vite
npm run dev  # Mode développement
```

**4. Erreurs de console**
- Vérifiez que tous les fichiers sont correctement copiés
- Assurez-vous que les permissions sont correctes
- Vérifiez la console du navigateur pour les erreurs JavaScript

#### Mode Développement

```bash
# Démarrer le serveur de développement
npm run dev

# Watch pour les changements
npm run watch

# Build de développement
npm run build:dev
```

### 🔄 Mises à Jour

#### Mettre à jour le thème

```bash
# Sauvegarder la configuration actuelle
cp -r /var/www/pterodactyl/resources/views/ ./backup/

# Télécharger la nouvelle version
git pull origin main

# Réinstaller
npm install
npm run build

# Clear cache
php artisan cache:clear
```

### 🎯 Optimisations

#### Performance

1. **Lazy Loading**: Les composants sont chargés à la demande
2. **Code Splitting**: Vite divise automatiquement le code
3. **Tree Shaking**: Code non utilisé éliminé
4. **Minification**: CSS et JS compressés

#### SEO & Accessibilité

- Structure sémantique HTML5
- Balises ARIA pour l'accessibilité
- Meta tags optimisés
- Images avec alt text

### 📞 Support

#### Documentation Supplémentaire

- [Documentation Pterodactyl](https://pterodactyl.io/)
- [Documentation React](https://reactjs.org/)
- [Documentation Tailwind CSS](https://tailwindcss.com/)

#### Communauté

- [Discord Pterodactyl](https://discord.gg/pterodactyl)
- [GitHub Issues](https://github.com/your-username/pterodactyl-gaming-theme/issues)

### 📄 Licence

Ce thème est sous licence MIT. Vous pouvez le modifier et le distribuer librement.

### 🙏 Remerciements

- Pterodactyl Team pour le panel exceptionnel
- React Team pour le framework moderne
- Tailwind CSS pour le système de design utilitaire

---

**Note**: Ce thème modifie uniquement les fichiers de frontend et ne touche pas à la logique backend de Pterodactyl, assurant une compatibilité totale avec les mises à jour futures.

### 🚀 Installation Automatisée (Script)

Pour une installation automatisée, utilisez le script inclus :

```bash
# Exécuter le script d'installation
chmod +x install.sh
./install.sh

# Ou avec curl
curl -sSL https://raw.githubusercontent.com/your-username/pterodactyl-gaming-theme/main/install.sh | bash
```

Le script gérera automatiquement :
- La copie des fichiers
- L'installation des dépendances
- La configuration des permissions
- Le build des assets
- Le clear cache

**⚠️ Important**: Toujours sauvegarder votre panel avant d'installer un thème !
