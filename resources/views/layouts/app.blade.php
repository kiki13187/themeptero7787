<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="noindex, nofollow">
    
    <!-- Titre dynamique -->
    <title>@if (config()->has('settings::app:name')){{ config('settings::app:name') }}@else Pterodactyl@endif</title>
    
    <!-- Favicon et icons -->
    <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('/favicons/apple-touch-icon.png') }}">
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('/favicons/favicon-32x32.png') }}">
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('/favicons/favicon-16x16.png') }}">
    <link rel="manifest" href="{{ asset('/favicons/site.webmanifest') }}">
    <link rel="mask-icon" href="{{ asset('/favicons/safari-pinned-tab.svg') }}" color="#059669">
    
    <!-- Polices -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
    
    <!-- Styles -->
    <link href="{{ asset('css/pterodactyl.css') }}" rel="stylesheet">
    <link href="{{ asset('css/theme.css') }}" rel="stylesheet">
    <link href="{{ asset('css/fontawesome.css') }}" rel="stylesheet">
    
    <!-- Scripts -->
    <script type="text/javascript">
        window.Pterodactyl = {!! json_encode([
            'user' => Auth::user(),
            'csrfToken' => csrf_token(),
            'locale' => app()->getLocale(),
            'timezone' => config('app.timezone'),
            'version' => config('app.version'),
            'nodeVer' => config('pterodactyl.service.node_version'),
            'recaptchaSiteKey' => config('recaptcha.sitekey'),
            'analytics' => config('analytics.google'),
            'theme' => [
                'colors' => [
                    'primary' => '#8b5cf6',
                    'secondary' => '#3b82f6',
                    'accent' => '#06b6d4',
                    'success' => '#10b981',
                    'warning' => '#f59e0b',
                    'error' => '#ef4444',
                    'info' => '#06b6d4'
                ]
            ]
        ]) !!};
    </script>
</head>
<body class="{{ $body_classes ?? '' }}">
    <!-- Particules de fond -->
    <div class="particles" id="particles"></div>
    
    <!-- Navigation principale -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top">
        <div class="container-fluid">
            <!-- Logo -->
            <a class="navbar-brand d-flex align-items-center" href="{{ route('index') }}">
                <div class="logo-container me-2">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="6" fill="url(#logo-gradient)"/>
                        <path d="M8 16C8 10.477 12.477 6 18 6C23.523 6 28 10.477 28 16C28 21.523 23.523 26 18 26C12.477 26 8 21.523 8 16Z" fill="rgba(255,255,255,0.1)"/>
                        <path d="M14 12L17 15L20 12L23 15L20 18L17 15L14 18L11 15L14 12Z" fill="rgba(255,255,255,0.8)"/>
                        <circle cx="18" cy="16" r="2" fill="white"/>
                        <defs>
                            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
                                <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:1" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
                <span class="brand-text">
                    @if (config()->has('settings::app:name'))
                        {{ config('settings::app:name') }}
                    @else
                        Pterodactyl
                    @endif
                </span>
            </a>
            
            <!-- Bouton mobile -->
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbar">
                <span class="navbar-toggler-icon"></span>
            </button>
            
            <!-- Menu navigation -->
            <div class="collapse navbar-collapse" id="navbar">
                <ul class="navbar-nav me-auto">
                    <!-- Dashboard -->
                    <li class="nav-item">
                        <a class="nav-link {{ request()->routeIs('index') ? 'active' : '' }}" href="{{ route('index') }}">
                            <i class="fas fa-home me-2"></i>
                            Dashboard
                        </a>
                    </li>
                    
                    <!-- Serveurs -->
                    @if (Auth::user()->root_admin || Auth::user()->servers_count > 0)
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle {{ request()->routeIs('servers.*') ? 'active' : '' }}" href="#" id="serverDropdown" role="button" data-bs-toggle="dropdown">
                                <i class="fas fa-server me-2"></i>
                                Serveurs
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark">
                                <li><a class="dropdown-item" href="{{ route('servers.index') }}">Mes Serveurs</a></li>
                                @if (Auth::user()->root_admin)
                                    <li><a class="dropdown-item" href="{{ route('admin.servers') }}">Administration</a></li>
                                @endif
                            </ul>
                        </li>
                    @endif
                    
                    <!-- Administration (Admin seulement) -->
                    @if (Auth::user()->root_admin)
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle {{ request()->routeIs('admin.*') ? 'active' : '' }}" href="#" id="adminDropdown" role="button" data-bs-toggle="dropdown">
                                <i class="fas fa-cog me-2"></i>
                                Administration
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark">
                                <li><h6 class="dropdown-header">Gestion</h6></li>
                                <li><a class="dropdown-item" href="{{ route('admin.servers') }}">Serveurs</a></li>
                                <li><a class="dropdown-item" href="{{ route('admin.users') }}">Utilisateurs</a></li>
                                <li><a class="dropdown-item" href="{{ route('admin.nodes') }}">Nodes</a></li>
                                <li><a class="dropdown-item" href="{{ route('admin.allocations') }}">Allocations</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header">Configuration</h6></li>
                                <li><a class="dropdown-item" href="{{ route('admin.settings') }}">Paramètres</a></li>
                                <li><a class="dropdown-item" href="{{ route('admin.databases') }}">Bases de données</a></li>
                            </ul>
                        </li>
                    @endif
                </ul>
                
                <!-- Menu utilisateur -->
                <ul class="navbar-nav">
                    <!-- Notifications -->
                    <li class="nav-item dropdown">
                        <a class="nav-link position-relative" href="#" id="notificationDropdown" role="button" data-bs-toggle="dropdown">
                            <i class="fas fa-bell"></i>
                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="notification-count">
                                0
                            </span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark notification-dropdown">
                            <li><h6 class="dropdown-header">Notifications</h6></li>
                            <li><span class="dropdown-item text-muted">Aucune notification</span></li>
                        </ul>
                    </li>
                    
                    <!-- Profil utilisateur -->
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                            <div class="avatar me-2">
                                <img src="{{ Auth::user()->gravatar(30) }}" alt="Avatar" class="rounded-circle">
                            </div>
                            <span class="d-none d-md-inline">{{ Auth::user()->username }}</span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark">
                            <li><h6 class="dropdown-header">{{ Auth::user()->username }}</h6></li>
                            <li><a class="dropdown-item" href="{{ route('account') }}">
                                <i class="fas fa-user me-2"></i> Mon Compte
                            </a></li>
                            <li><a class="dropdown-item" href="{{ route('account.api') }}">
                                <i class="fas fa-key me-2"></i> Clés API
                            </a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item" href="{{ route('auth.logout') }}">
                                <i class="fas fa-sign-out-alt me-2"></i> Déconnexion
                            </a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    
    <!-- Contenu principal -->
    <main class="main-content">
        @yield('content')
    </main>
    
    <!-- Footer -->
    <footer class="footer mt-auto py-3">
        <div class="container-fluid">
            <div class="row align-items-center">
                <div class="col-md-6">
                    <p class="text-muted mb-0">
                        © {{ date('Y') }} @if (config()->has('settings::app:name')){{ config('settings::app:name') }}@else Pterodactyl@endif
                    </p>
                </div>
                <div class="col-md-6 text-md-end">
                    <p class="text-muted mb-0">
                        Version {{ config('app.version') }} · 
                        Theme Gaming v1.0.0
                    </p>
                </div>
            </div>
        </div>
    </footer>
    
    <!-- Scripts JavaScript -->
    <script src="{{ asset('js/jquery.min.js') }}"></script>
    <script src="{{ asset('js/bootstrap.bundle.min.js') }}"></script>
    <script src="{{ asset('js/theme.js') }}"></script>
    
    <!-- Scripts de la page -->
    @stack('scripts')
    
    <!-- Script des particules -->
    <script>
        // Création des particules de fond
        document.addEventListener('DOMContentLoaded', function() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.width = Math.random() * 4 + 1 + 'px';
                particle.style.height = particle.style.width;
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 20 + 's';
                particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
                particlesContainer.appendChild(particle);
            }
        });
        
        // Animation du compteur de notifications
        function updateNotificationCount() {
            fetch('/api/client/notifications')
                .then(response => response.json())
                .then(data => {
                    const count = data.length || 0;
                    const badge = document.getElementById('notification-count');
                    if (badge) {
                        badge.textContent = count;
                        badge.style.display = count > 0 ? 'block' : 'none';
                    }
                })
                .catch(error => console.error('Erreur:', error));
        }
        
        // Mise à jour des notifications toutes les 30 secondes
        setInterval(updateNotificationCount, 30000);
        updateNotificationCount();
    </script>
</body>
</html>
