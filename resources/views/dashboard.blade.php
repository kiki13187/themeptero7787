@extends('layouts.app')

@section('content')
<div class="container-fluid py-4">
    <!-- Header du Dashboard -->
    <div class="row mb-4">
        <div class="col-12">
            <div class="d-flex align-items-center justify-content-between">
                <div>
                    <h1 class="h2 mb-1 text-white">Dashboard</h1>
                    <p class="text-muted mb-0">Bienvenue sur votre panel de gestion de serveurs</p>
                </div>
                <div class="d-flex gap-2">
                    @if (Auth::user()->root_admin)
                        <a href="{{ route('admin.servers.new') }}" class="btn btn-primary">
                            <i class="fas fa-plus me-2"></i>
                            Nouveau Serveur
                        </a>
                    @endif
                    <button class="btn btn-secondary" onclick="refreshDashboard()">
                        <i class="fas fa-sync-alt me-2"></i>
                        Actualiser
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Statistiques principales -->
    <div class="row mb-4">
        <div class="col-xl-3 col-lg-6 mb-3">
            <div class="card stat-card gradient-violet">
                <div class="card-body">
                    <div class="d-flex align-items-center">
                        <div class="flex-shrink-0">
                            <div class="stat-icon bg-violet bg-opacity-10">
                                <i class="fas fa-server text-violet"></i>
                            </div>
                        </div>
                        <div class="flex-grow-1 ms-3">
                            <h6 class="text-muted text-uppercase mb-1">Serveurs Actifs</h6>
                            <h3 class="mb-0 text-white">{{ $servers->where('state', 1)->count() }}</h3>
                            <small class="text-violet">
                                <i class="fas fa-arrow-up me-1"></i>
                                {{ $servers->count() }} total
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-xl-3 col-lg-6 mb-3">
            <div class="card stat-card gradient-blue">
                <div class="card-body">
                    <div class="d-flex align-items-center">
                        <div class="flex-shrink-0">
                            <div class="stat-icon bg-blue bg-opacity-10">
                                <i class="fas fa-microchip text-blue"></i>
                            </div>
                        </div>
                        <div class="flex-grow-1 ms-3">
                            <h6 class="text-muted text-uppercase mb-1">CPU Total</h6>
                            <h3 class="mb-0 text-white">45.2%</h3>
                            <small class="text-blue">
                                <i class="fas fa-chart-line me-1"></i>
                                En cours
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-xl-3 col-lg-6 mb-3">
            <div class="card stat-card gradient-purple">
                <div class="card-body">
                    <div class="d-flex align-items-center">
                        <div class="flex-shrink-0">
                            <div class="stat-icon bg-purple bg-opacity-10">
                                <i class="fas fa-memory text-purple"></i>
                            </div>
                        </div>
                        <div class="flex-grow-1 ms-3">
                            <h6 class="text-muted text-uppercase mb-1">Mémoire</h6>
                            <h3 class="mb-0 text-white">67.8%</h3>
                            <small class="text-purple">
                                <i class="fas fa-database me-1"></i>
                                8.2 GB / 12.1 GB
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-xl-3 col-lg-6 mb-3">
            <div class="card stat-card gradient-indigo">
                <div class="card-body">
                    <div class="d-flex align-items-center">
                        <div class="flex-shrink-0">
                            <div class="stat-icon bg-indigo bg-opacity-10">
                                <i class="fas fa-hdd text-indigo"></i>
                            </div>
                        </div>
                        <div class="flex-grow-1 ms-3">
                            <h6 class="text-muted text-uppercase mb-1">Stockage</h6>
                            <h3 class="mb-0 text-white">23.4%</h3>
                            <small class="text-indigo">
                                <i class="fas fa-database me-1"></i>
                                45.2 GB / 193 GB
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Grille des serveurs -->
    <div class="row">
        @if ($servers->isEmpty())
            <div class="col-12">
                <div class="card empty-state">
                    <div class="card-body text-center py-5">
                        <div class="empty-icon mb-3">
                            <i class="fas fa-server fa-3x text-muted"></i>
                        </div>
                        <h5 class="text-white mb-2">Aucun serveur</h5>
                        <p class="text-muted mb-4">
                            Vous n'avez pas encore de serveur. 
                            @if (Auth::user()->root_admin)
                                Créez votre premier serveur pour commencer.
                            @else
                                Contactez un administrateur pour obtenir un serveur.
                            @endif
                        </p>
                        @if (Auth::user()->root_admin)
                            <a href="{{ route('admin.servers.new') }}" class="btn btn-primary">
                                <i class="fas fa-plus me-2"></i>
                                Créer un serveur
                            </a>
                        @endif
                    </div>
                </div>
            </div>
        @else
            @foreach ($servers as $server)
                <div class="col-xl-4 col-lg-6 mb-4">
                    <div class="card server-card" data-server-id="{{ $server->uuid }}">
                        <div class="card-header">
                            <div class="d-flex align-items-center justify-between">
                                <div class="d-flex align-items-center">
                                    <div class="server-icon me-3">
                                        <i class="fas fa-server fa-lg text-violet"></i>
                                    </div>
                                    <div>
                                        <h6 class="mb-0 text-white">{{ $server->name }}</h6>
                                        <small class="text-muted">{{ $server->description ?? 'Aucune description' }}</small>
                                    </div>
                                </div>
                                <div class="server-status">
                                    @if ($server->state === \Pterodactyl\Models\Server::STATE_RUNNING)
                                        <span class="badge bg-success">
                                            <i class="fas fa-circle me-1"></i> En ligne
                                        </span>
                                    @elseif ($server->state === \Pterodactyl\Models\Server::STATE_STOPPED)
                                        <span class="badge bg-danger">
                                            <i class="fas fa-circle me-1"></i> Hors ligne
                                        </span>
                                    @elseif ($server->state === \Pterodactyl\Models\Server::STATE_STARTING)
                                        <span class="badge bg-warning">
                                            <i class="fas fa-circle me-1"></i> Démarrage...
                                        </span>
                                    @elseif ($server->state === \Pterodactyl\Models\Server::STATE_STOPPING)
                                        <span class="badge bg-warning">
                                            <i class="fas fa-circle me-1"></i> Arrêt...
                                        </span>
                                    @else
                                        <span class="badge bg-secondary">
                                            <i class="fas fa-circle me-1"></i> Inconnu
                                        </span>
                                    @endif
                                </div>
                            </div>
                        </div>
                        <div class="card-body">
                            <!-- Ressources du serveur -->
                            <div class="row mb-3">
                                <div class="col-6">
                                    <div class="resource-item">
                                        <div class="d-flex align-items-center mb-2">
                                            <i class="fas fa-microchip text-violet me-2"></i>
                                            <small class="text-muted">CPU</small>
                                        </div>
                                        <div class="progress">
                                            <div class="progress-bar bg-violet" style="width: {{ $server->resources->cpu_absolute ?? 0 }}%">
                                                {{ $server->resources->cpu_absolute ?? 0 }}%
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="resource-item">
                                        <div class="d-flex align-items-center mb-2">
                                            <i class="fas fa-memory text-blue me-2"></i>
                                            <small class="text-muted">RAM</small>
                                        </div>
                                        <div class="progress">
                                            <div class="progress-bar bg-blue" style="width: {{ ($server->resources->memory / 1024) ?? 0 }}%">
                                                {{ $server->resources->memory ?? 0 }} MB
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Informations supplémentaires -->
                            <div class="server-info mb-3">
                                <div class="row text-center">
                                    <div class="col-4">
                                        <small class="text-muted d-block">Node</small>
                                        <span class="text-white text-small">{{ $server->node->name ?? 'N/A' }}</span>
                                    </div>
                                    <div class="col-4">
                                        <small class="text-muted d-block">Allocation</small>
                                        <span class="text-white text-small">{{ $server->allocation->alias ?? $server->allocation->ip . ':' . $server->allocation->port }}</span>
                                    </div>
                                    <div class="col-4">
                                        <small class="text-muted d-block">Uptime</small>
                                        <span class="text-white text-small" id="uptime-{{ $server->uuid }}">--</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Boutons d'action -->
                            <div class="server-actions">
                                <div class="btn-group w-100" role="group">
                                    <a href="{{ route('server.console', $server->uuidShort) }}" class="btn btn-outline-violet flex-fill">
                                        <i class="fas fa-terminal me-1"></i>
                                        Console
                                    </a>
                                    <a href="{{ route('server.files', $server->uuidShort) }}" class="btn btn-outline-blue flex-fill">
                                        <i class="fas fa-folder me-1"></i>
                                        Fichiers
                                    </a>
                                    <a href="{{ route('server.settings', $server->uuidShort) }}" class="btn btn-outline-purple flex-fill">
                                        <i class="fas fa-cog me-1"></i>
                                        Paramètres
                                    </a>
                                </div>
                            </div>

                            <!-- Contrôles de puissance -->
                            <div class="power-controls mt-3">
                                @can('control.start', $server)
                                    <button class="btn btn-success btn-sm power-btn" data-action="start" data-server="{{ $server->uuid }}">
                                        <i class="fas fa-play me-1"></i> Démarrer
                                    </button>
                                @endcan
                                @can('control.restart', $server)
                                    <button class="btn btn-warning btn-sm power-btn" data-action="restart" data-server="{{ $server->uuid }}">
                                        <i class="fas fa-redo me-1"></i> Redémarrer
                                    </button>
                                @endcan
                                @can('control.stop', $server)
                                    <button class="btn btn-danger btn-sm power-btn" data-action="stop" data-server="{{ $server->uuid }}">
                                        <i class="fas fa-stop me-1"></i> Arrêter
                                    </button>
                                @endcan
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        @endif
    </div>

    <!-- Graphiques et statistiques avancées -->
    <div class="row mt-4">
        <div class="col-lg-8 mb-4">
            <div class="card">
                <div class="card-header">
                    <h6 class="mb-0 text-white">
                        <i class="fas fa-chart-line me-2 text-violet"></i>
                        Utilisation des ressources
                    </h6>
                </div>
                <div class="card-body">
                    <canvas id="resourceChart" height="100"></canvas>
                </div>
            </div>
        </div>
        <div class="col-lg-4 mb-4">
            <div class="card">
                <div class="card-header">
                    <h6 class="mb-0 text-white">
                        <i class="fas fa-network-wired me-2 text-blue"></i>
                        Réseau
                    </h6>
                </div>
                <div class="card-body">
                    <div class="network-stats">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div>
                                <small class="text-muted">Download</small>
                                <h6 class="mb-0 text-success">1.2 MB/s</h6>
                            </div>
                            <i class="fas fa-download fa-2x text-success"></i>
                        </div>
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted">Upload</small>
                                <h6 class="mb-0 text-blue">856 KB/s</h6>
                            </div>
                            <i class="fas fa-upload fa-2x text-blue"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
// Fonction de rafraîchissement du dashboard
function refreshDashboard() {
    location.reload();
}

// Gestion des contrôles de puissance
document.addEventListener('DOMContentLoaded', function() {
    // Boutons de puissance
    const powerButtons = document.querySelectorAll('.power-btn');
    
    powerButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const action = this.dataset.action;
            const serverUuid = this.dataset.server;
            
            if (confirm(`Êtes-vous sûr de vouloir ${action} ce serveur ?`)) {
                // Désactiver le bouton
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Traitement...';
                
                // Envoyer la requête
                fetch(`/api/client/servers/${serverUuid}/power`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': '{{ csrf_token() }}'
                    },
                    body: JSON.stringify({ signal: action })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        // Rafraîchir la page après un délai
                        setTimeout(() => {
                            location.reload();
                        }, 2000);
                    } else {
                        alert('Erreur: ' + (data.error || 'Une erreur est survenue'));
                        this.disabled = false;
                        this.innerHTML = this.innerHTML.replace('fas fa-spinner fa-spin', 'fas fa-' + (action === 'start' ? 'play' : action === 'restart' ? 'redo' : 'stop'));
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Une erreur est survenue lors de l\'envoi de la commande.');
                    this.disabled = false;
                    this.innerHTML = this.innerHTML.replace('fas fa-spinner fa-spin', 'fas fa-' + (action === 'start' ? 'play' : action === 'restart' ? 'redo' : 'stop'));
                });
            }
        });
    });
    
    // Graphique des ressources
    const ctx = document.getElementById('resourceChart');
    if (ctx) {
        const resourceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: 'CPU',
                    data: [30, 45, 38, 52, 48, 45],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    tension: 0.4
                }, {
                    label: 'Mémoire',
                    data: [60, 65, 70, 68, 72, 67],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa'
                        }
                    }
                }
            }
        });
    }
    
    // Mise à jour de l'uptime
    function updateUptime() {
        document.querySelectorAll('[id^="uptime-"]').forEach(element => {
            const serverUuid = element.id.replace('uptime-', '');
            // Simuler l'uptime (à remplacer par une vraie API)
            element.textContent = '2j 14h 32m';
        });
    }
    
    updateUptime();
    setInterval(updateUptime, 60000); // Mettre à jour chaque minute
});
</script>
@endpush
