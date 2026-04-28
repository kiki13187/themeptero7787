#!/bin/bash

# Installation rapide du thème CSS pour Pterodactyl
echo "🎮 Installation rapide du thème Gaming Pterodactyl"

# Vérifier si nous sommes dans le bon répertoire
if [ ! -f "artisan" ]; then
    echo "❌ Vous devez être dans le répertoire de Pterodactyl"
    echo "cd /var/www/pterodactyl"
    exit 1
fi

# Créer le répertoire CSS s'il n'existe pas
mkdir -p public/css

# Créer le fichier CSS du thème
cat > public/css/gaming-theme.css << 'EOF'
/* Pterodactyl Gaming Theme - CSS Direct */
:root {
  --primary-color: #8b5cf6;
  --primary-hover: #7c3aed;
  --secondary-color: #3b82f6;
  --accent-color: #06b6d4;
  --bg-primary: #0f0f23;
  --bg-secondary: #1a1a2e;
  --bg-tertiary: #16213e;
  --text-primary: #ffffff;
  --text-secondary: #a1a1aa;
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
}

/* Body et background */
body {
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%) !important;
  color: var(--text-primary) !important;
  font-family: 'Inter', system-ui, sans-serif !important;
}

/* Navigation */
.navbar {
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.95) 0%, rgba(22, 33, 62, 0.95) 100%) !important;
  backdrop-filter: blur(10px) !important;
  border-bottom: 1px solid rgba(139, 92, 246, 0.3) !important;
}

.navbar-brand {
  color: var(--text-primary) !important;
  font-weight: 700 !important;
}

.navbar-nav .nav-link {
  color: var(--text-secondary) !important;
  transition: all 0.3s ease !important;
}

.navbar-nav .nav-link:hover {
  color: var(--primary-color) !important;
  background: rgba(139, 92, 246, 0.1) !important;
}

.navbar-nav .nav-link.active {
  color: var(--primary-color) !important;
  background: rgba(139, 92, 246, 0.2) !important;
}

/* Cards */
.card {
  background: rgba(31, 31, 51, 0.8) !important;
  backdrop-filter: blur(10px) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 1rem !important;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.4) !important;
}

.card:hover {
  transform: translateY(-4px) !important;
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.5) !important;
  border-color: rgba(139, 92, 246, 0.3) !important;
}

.card-header {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%) !important;
  border-bottom: 1px solid rgba(139, 92, 246, 0.3) !important;
  color: var(--text-primary) !important;
}

.card-body {
  color: var(--text-primary) !important;
}

/* Buttons */
.btn {
  border-radius: 0.75rem !important;
  font-weight: 600 !important;
  padding: 0.75rem 1.5rem !important;
  transition: all 0.3s ease !important;
  border: none !important;
  position: relative !important;
  overflow: hidden !important;
}

.btn-primary {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%) !important;
  color: var(--text-primary) !important;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3) !important;
}

.btn-primary:hover {
  background: linear-gradient(135deg, var(--primary-hover) 0%, #6d28d9 100%) !important;
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4) !important;
  transform: translateY(-2px) !important;
}

.btn-secondary {
  background: linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%) !important;
  color: var(--text-primary) !important;
  border: 1px solid rgba(139, 92, 246, 0.3) !important;
}

.btn-secondary:hover {
  background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%) !important;
  border-color: var(--primary-color) !important;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.2) !important;
}

.btn-success {
  background: linear-gradient(135deg, var(--success) 0%, #059669 100%) !important;
  color: var(--text-primary) !important;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3) !important;
}

.btn-danger {
  background: linear-gradient(135deg, var(--error) 0%, #dc2626 100%) !important;
  color: var(--text-primary) !important;
  box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3) !important;
}

/* Forms */
.form-control {
  background: rgba(26, 26, 46, 0.8) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  color: var(--text-primary) !important;
  border-radius: 0.5rem !important;
  backdrop-filter: blur(10px) !important;
}

.form-control:focus {
  background: rgba(26, 26, 46, 0.9) !important;
  border-color: var(--primary-color) !important;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1) !important;
  color: var(--text-primary) !important;
}

.form-label {
  color: var(--text-secondary) !important;
  font-weight: 600 !important;
}

/* Tables */
.table {
  color: var(--text-primary) !important;
  background: transparent !important;
}

.table thead th {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%) !important;
  border-bottom: 2px solid rgba(139, 92, 246, 0.3) !important;
  color: var(--text-primary) !important;
  font-weight: 600 !important;
}

.table tbody tr:hover {
  background: rgba(139, 92, 246, 0.05) !important;
}

.table tbody td {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
  color: var(--text-secondary) !important;
}

/* Progress bars */
.progress {
  background: rgba(26, 26, 46, 0.8) !important;
  border-radius: 0.5rem !important;
  overflow: hidden !important;
  backdrop-filter: blur(10px) !important;
}

.progress-bar {
  background: linear-gradient(90deg, var(--primary-color), var(--secondary-color)) !important;
  border-radius: 0.5rem !important;
  transition: width 0.3s ease !important;
}

/* Badges */
.badge {
  border-radius: 0.5rem !important;
  font-weight: 600 !important;
  padding: 0.25rem 0.75rem !important;
  font-size: 0.75rem !important;
  text-transform: uppercase !important;
  letter-spacing: 0.05em !important;
}

.badge-primary {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-hover)) !important;
  color: var(--text-primary) !important;
}

.badge-success {
  background: linear-gradient(135deg, var(--success), #059669) !important;
  color: var(--text-primary) !important;
}

.badge-warning {
  background: linear-gradient(135deg, var(--warning), #d97706) !important;
  color: var(--text-primary) !important;
}

.badge-danger {
  background: linear-gradient(135deg, var(--error), #dc2626) !important;
  color: var(--text-primary) !important;
}

/* Alerts */
.alert {
  border-radius: 0.75rem !important;
  border: none !important;
  backdrop-filter: blur(10px) !important;
  font-weight: 500 !important;
}

.alert-success {
  background: rgba(16, 185, 129, 0.1) !important;
  color: var(--success) !important;
  border-left: 4px solid var(--success) !important;
}

.alert-warning {
  background: rgba(245, 158, 11, 0.1) !important;
  color: var(--warning) !important;
  border-left: 4px solid var(--warning) !important;
}

.alert-danger {
  background: rgba(239, 68, 68, 0.1) !important;
  color: var(--error) !important;
  border-left: 4px solid var(--error) !important;
}

.alert-info {
  background: rgba(6, 182, 212, 0.1) !important;
  color: var(--accent-color) !important;
  border-left: 4px solid var(--accent-color) !important;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-secondary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--primary-color), var(--secondary-color));
  border-radius: 4px;
  transition: all 0.3s ease;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, var(--primary-hover), var(--secondary-color));
}

/* Server status */
.server-online {
  color: var(--success) !important;
  text-shadow: 0 0 10px rgba(16, 185, 129, 0.5) !important;
}

.server-offline {
  color: var(--error) !important;
  text-shadow: 0 0 10px rgba(239, 68, 68, 0.5) !important;
}

.server-starting {
  color: var(--warning) !important;
  text-shadow: 0 0 10px rgba(245, 158, 11, 0.5) !important;
}

/* Animations */
@keyframes glow {
  0% { box-shadow: 0 0 5px rgba(139, 92, 246, 0.5); }
  100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.8); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.glow {
  animation: glow 2s ease-in-out infinite alternate;
}

.float {
  animation: float 6s ease-in-out infinite;
}

/* Responsive */
@media (max-width: 768px) {
  .card {
    margin-bottom: 1rem !important;
  }
  
  .btn {
    padding: 0.5rem 1rem !important;
    font-size: 0.875rem !important;
  }
}
EOF

echo "✅ Fichier CSS créé: public/css/gaming-theme.css"

# Modifier le layout principal pour inclure le CSS
if [ -f "resources/views/layouts/admin.blade.php" ]; then
    # Backup du fichier original
    cp resources/views/layouts/admin.blade.php resources/views/layouts/admin.blade.php.backup
    
    # Ajouter le CSS au layout
    sed -i '/<\/head>/i\    <link href="{{ asset(\'css/gaming-theme.css\') }}" rel="stylesheet">' resources/views/layouts/admin.blade.php
    echo "✅ Layout admin mis à jour"
fi

if [ -f "resources/views/layouts/auth.blade.php" ]; then
    # Backup du fichier original
    cp resources/views/layouts/auth.blade.php resources/views/layouts/auth.blade.php.backup
    
    # Ajouter le CSS au layout
    sed -i '/<\/head>/i\    <link href="{{ asset(\'css/gaming-theme.css\') }}" rel="stylesheet">' resources/views/layouts/auth.blade.php
    echo "✅ Layout auth mis à jour"
fi

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan view:clear

echo "🎮 Thème Gaming Pterodactyl installé avec succès !"
echo "📝 Le CSS est maintenant actif"
echo "🔄 Veuillez rafraîchir votre navigateur (Ctrl+F5)"
