#!/bin/bash

# Pterodactyl Gaming Theme - Installation Script
# Ce script installe automatiquement le thème Gaming pour Pterodactyl Panel

set -e

# Couleurs pour le terminal
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Fonctions d'affichage
print_header() {
    echo -e "${BLUE}"
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║                                                              ║"
    echo "║           🎮 Pterodactyl Gaming Theme Installer              ║"
    echo "║                                                              ║"
    echo "║           Thème moderne Gaming/Hosting pour Pterodactyl      ║"
    echo "║                                                              ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo -e "${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Vérification des prérequis
check_prerequisites() {
    print_info "Vérification des prérequis..."
    
    # Vérifier Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js n'est pas installé. Veuillez installer Node.js 16.0.0 ou supérieur."
        exit 1
    fi
    
    # Vérifier npm
    if ! command -v npm &> /dev/null; then
        print_error "npm n'est pas installé. Veuillez installer npm 8.0.0 ou supérieur."
        exit 1
    fi
    
    # Vérifier PHP
    if ! command -v php &> /dev/null; then
        print_error "PHP n'est pas installé. Veuillez installer PHP 8.0 ou supérieur."
        exit 1
    fi
    
    # Vérifier Composer
    if ! command -v composer &> /dev/null; then
        print_error "Composer n'est pas installé. Veuillez installer Composer 2.0 ou supérieur."
        exit 1
    fi
    
    # Vérifier les versions
    NODE_VERSION=$(node -v | cut -d'v' -f2)
    NPM_VERSION=$(npm -v)
    PHP_VERSION=$(php -v | head -n1 | cut -d' ' -f2 | cut -d'-' -f1)
    
    print_success "Node.js: $NODE_VERSION"
    print_success "npm: $NPM_VERSION"
    print_success "PHP: $PHP_VERSION"
}

# Détecter le répertoire de Pterodactyl
detect_pterodactyl_dir() {
    print_info "Détection du répertoire de Pterodactyl..."
    
    # Chercher le fichier artisan
    if [ -f "artisan" ]; then
        PTERODACTYL_DIR=$(pwd)
        print_success "Pterodactyl détecté dans: $PTERODACTYL_DIR"
    elif [ -f "/var/www/pterodactyl/artisan" ]; then
        PTERODACTYL_DIR="/var/www/pterodactyl"
        print_success "Pterodactyl détecté dans: $PTERODACTYL_DIR"
    else
        print_error "Impossible de trouver le répertoire de Pterodactyl."
        print_info "Veuillez exécuter ce script dans le répertoire de Pterodactyl ou spécifier le chemin."
        read -p "Entrez le chemin du répertoire Pterodactyl: " PTERODACTYL_DIR
        
        if [ ! -f "$PTERODACTYL_DIR/artisan" ]; then
            print_error "Répertoire Pterodactyl invalide: $PTERODACTYL_DIR"
            exit 1
        fi
    fi
}

# Sauvegarde des fichiers existants
backup_files() {
    print_info "Sauvegarde des fichiers existants..."
    
    BACKUP_DIR="$PTERODACTYL_DIR/backup_$(date +%Y%m%d_%H%M%S)"
    mkdir -p "$BACKUP_DIR"
    
    # Sauvegarder les fichiers modifiés
    if [ -d "$PTERODACTYL_DIR/resources/scripts" ]; then
        cp -r "$PTERODACTYL_DIR/resources/scripts" "$BACKUP_DIR/"
    fi
    
    if [ -d "$PTERODACTYL_DIR/resources/css" ]; then
        cp -r "$PTERODACTYL_DIR/resources/css" "$BACKUP_DIR/"
    fi
    
    if [ -d "$PTERODACTYL_DIR/resources/views" ]; then
        cp -r "$PTERODACTYL_DIR/resources/views" "$BACKUP_DIR/"
    fi
    
    if [ -d "$PTERODACTYL_DIR/resources/js" ]; then
        cp -r "$PTERODACTYL_DIR/resources/js" "$BACKUP_DIR/"
    fi
    
    if [ -f "$PTERODACTYL_DIR/package.json" ]; then
        cp "$PTERODACTYL_DIR/package.json" "$BACKUP_DIR/"
    fi
    
    if [ -f "$PTERODACTYL_DIR/tailwind.config.js" ]; then
        cp "$PTERODACTYL_DIR/tailwind.config.js" "$BACKUP_DIR/"
    fi
    
    if [ -f "$PTERODACTYL_DIR/vite.config.ts" ]; then
        cp "$PTERODACTYL_DIR/vite.config.ts" "$BACKUP_DIR/"
    fi
    
    print_success "Sauvegarde créée dans: $BACKUP_DIR"
}

# Installer les dépendances
install_dependencies() {
    print_info "Installation des dépendances..."
    
    cd "$PTERODACTYL_DIR"
    
    # Installer les dépendances npm
    print_info "Installation des dépendances npm..."
    npm install
    
    # Installer les dépendances PHP si nécessaire
    if [ ! -d "vendor" ]; then
        print_info "Installation des dépendances PHP..."
        composer install --no-dev --optimize-autoloader
    fi
}

# Copier les fichiers du thème
copy_theme_files() {
    print_info "Copie des fichiers du thème..."
    
    # Obtenir le répertoire du script
    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    
    # Copier les fichiers
    if [ -d "$SCRIPT_DIR/resources/scripts" ]; then
        cp -r "$SCRIPT_DIR/resources/scripts/"* "$PTERODACTYL_DIR/resources/scripts/"
        print_success "Fichiers scripts copiés"
    fi
    
    if [ -d "$SCRIPT_DIR/resources/css" ]; then
        cp -r "$SCRIPT_DIR/resources/css/"* "$PTERODACTYL_DIR/resources/css/"
        print_success "Fichiers CSS copiés"
    fi
    
    if [ -d "$SCRIPT_DIR/resources/views" ]; then
        cp -r "$SCRIPT_DIR/resources/views/"* "$PTERODACTYL_DIR/resources/views/"
        print_success "Fichiers views copiés"
    fi
    
    if [ -d "$SCRIPT_DIR/resources/js" ]; then
        cp -r "$SCRIPT_DIR/resources/js/"* "$PTERODACTYL_DIR/resources/js/"
        print_success "Fichiers JavaScript copiés"
    fi
    
    # Copier les fichiers de configuration
    if [ -f "$SCRIPT_DIR/package.json" ]; then
        cp "$SCRIPT_DIR/package.json" "$PTERODACTYL_DIR/"
        print_success "package.json copié"
    fi
    
    if [ -f "$SCRIPT_DIR/tailwind.config.js" ]; then
        cp "$SCRIPT_DIR/tailwind.config.js" "$PTERODACTYL_DIR/"
        print_success "tailwind.config.js copié"
    fi
    
    if [ -f "$SCRIPT_DIR/vite.config.ts" ]; then
        cp "$SCRIPT_DIR/vite.config.ts" "$PTERODACTYL_DIR/"
        print_success "vite.config.ts copié"
    fi
}

# Build des assets
build_assets() {
    print_info "Build des assets..."
    
    cd "$PTERODACTYL_DIR"
    
    # Build de production
    npm run build
    
    print_success "Build des assets terminé"
}

# Clear cache Laravel
clear_cache() {
    print_info "Nettoyage du cache Laravel..."
    
    cd "$PTERODACTYL_DIR"
    
    php artisan cache:clear
    php artisan config:clear
    php artisan view:clear
    php artisan route:clear
    
    # Optimiser
    php artisan optimize
    
    print_success "Cache Laravel nettoyé"
}

# Corriger les permissions
fix_permissions() {
    print_info "Correction des permissions..."
    
    cd "$PTERODACTYL_DIR"
    
    # Permissions pour les fichiers
    find . -type f -exec chmod 644 {} \;
    
    # Permissions pour les répertoires
    find . -type d -exec chmod 755 {} \;
    
    # Permissions spéciales pour storage
    chmod -R 755 storage/
    chmod -R 755 bootstrap/cache/
    
    # Propriétaire www-data (si applicable)
    if command -v www-data &> /dev/null; then
        chown -R www-data:www-data storage/
        chown -R www-data:www-data bootstrap/cache/
    fi
    
    print_success "Permissions corrigées"
}

# Vérifier l'installation
verify_installation() {
    print_info "Vérification de l'installation..."
    
    # Vérifier les fichiers clés
    if [ -f "$PTERODACTYL_DIR/resources/css/theme.css" ]; then
        print_success "theme.css trouvé"
    else
        print_error "theme.css non trouvé"
    fi
    
    if [ -f "$PTERODACTYL_DIR/resources/views/layouts/app.blade.php" ]; then
        print_success "app.blade.php trouvé"
    else
        print_error "app.blade.php non trouvé"
    fi
    
    if [ -f "$PTERODACTYL_DIR/public/assets/app.js" ]; then
        print_success "app.js build trouvé"
    else
        print_error "app.js build non trouvé"
    fi
}

# Afficher les instructions finales
show_final_instructions() {
    print_success "Installation terminée avec succès !"
    echo
    print_info "Instructions finales:"
    echo "1. Redémarrez votre serveur web:"
    echo "   sudo systemctl restart nginx"
    echo "   ou"
    echo "   sudo systemctl restart apache2"
    echo
    echo "2. Videz le cache de votre navigateur (Ctrl+F5)"
    echo
    echo "3. Accédez à votre panel Pterodactyl"
    echo
    echo "4. Personnalisez le thème si nécessaire:"
    echo "   - Éditez resources/css/theme.css pour les couleurs"
    echo "   - Éditez tailwind.config.js pour Tailwind"
    echo
    print_warning "N'oubliez pas de faire une sauvegarde régulière de votre panel !"
    echo
    print_info "Pour désinstaller le thème:"
    echo "1. Restaurez les fichiers depuis le backup"
    echo "2. Lancez 'npm run build' pour reconstruire les assets"
    echo "3. Clear cache Laravel"
}

# Fonction principale
main() {
    print_header
    
    # Vérifier si l'utilisateur est root
    if [ "$EUID" -eq 0 ]; then
        print_warning "Exécution en tant que root détectée. C'est recommandé pour l'installation."
    fi
    
    check_prerequisites
    detect_pterodactyl_dir
    backup_files
    copy_theme_files
    install_dependencies
    build_assets
    clear_cache
    fix_permissions
    verify_installation
    show_final_instructions
    
    print_success "🎮 Pterodactyl Gaming Theme installé avec succès !"
}

# Gestion des erreurs
trap 'print_error "Une erreur est survenue. Installation arrêtée."' ERR

# Exécuter la fonction principale
main "$@"
