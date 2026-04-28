/**
 * Pterodactyl Gaming Theme - JavaScript
 * Theme moderne avec animations et interactions
 */

class PterodactylTheme {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupThemeToggle();
        this.initializeParticles();
        this.setupNotifications();
        this.initializeCharts();
        this.setupKeyboardShortcuts();
    }

    /**
     * Configuration des écouteurs d'événements
     */
    setupEventListeners() {
        // Animations au survol
        document.addEventListener('DOMContentLoaded', () => {
            this.addHoverEffects();
            this.setupCardAnimations();
            this.setupButtonAnimations();
        });

        // Gestion du redimensionnement
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Gestion du scroll
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
    }

    /**
     * Initialisation des animations
     */
    initializeAnimations() {
        // Animation d'entrée pour les cartes
        this.animateElements('.card', 'slideInUp');
        
        // Animation pour les barres de progression
        this.animateProgressBars();
        
        // Animation pour les compteurs
        this.animateCounters();
    }

    /**
     * Effets au survol
     */
    addHoverEffects() {
        // Effet de brillance sur les boutons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e);
            });
        });

        // Effet de glow sur les cartes
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.classList.add('glow');
            });
            card.addEventListener('mouseleave', () => {
                card.classList.remove('glow');
            });
        });
    }

    /**
     * Création d'effet ripple
     */
    createRippleEffect(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    /**
     * Animation des cartes
     */
    setupCardAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('slide-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });
    }

    /**
     * Animation des boutons
     */
    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach((button, index) => {
            button.style.animationDelay = `${index * 0.1}s`;
            button.classList.add('slide-in');
        });
    }

    /**
     * Animation des barres de progression
     */
    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.transition = 'width 1s ease-in-out';
                bar.style.width = width;
            }, 100);
        });
    }

    /**
     * Animation des compteurs
     */
    animateCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.counter);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }

    /**
     * Configuration du toggle de thème
     */
    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

    /**
     * Toggle du thème
     */
    toggleTheme() {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    }

    /**
     * Initialisation des particules
     */
    initializeParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 20;
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.width = Math.random() * 4 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 20 + 's';
            particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
            particlesContainer.appendChild(particle);
            particles.push(particle);
        }

        // Animation des particules
        this.animateParticles(particles);
    }

    /**
     * Animation des particules
     */
    animateParticles(particles) {
        const animate = () => {
            particles.forEach(particle => {
                const rect = particle.getBoundingClientRect();
                if (rect.bottom < 0) {
                    particle.style.top = '100%';
                }
            });
            requestAnimationFrame(animate);
        };
        animate();
    }

    /**
     * Configuration des notifications
     */
    setupNotifications() {
        // Notification toast
        this.showToast = (message, type = 'info') => {
            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;
            toast.innerHTML = `
                <div class="toast-content">
                    <i class="fas fa-${this.getToastIcon(type)} me-2"></i>
                    <span>${message}</span>
                </div>
                <button class="toast-close">&times;</button>
            `;

            document.body.appendChild(toast);

            // Animation d'entrée
            setTimeout(() => {
                toast.classList.add('show');
            }, 100);

            // Auto-suppression
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }, 5000);

            // Bouton de fermeture
            toast.querySelector('.toast-close').addEventListener('click', () => {
                toast.classList.remove('show');
                setTimeout(() => {
                    toast.remove();
                }, 300);
            });
        };
    }

    /**
     * Récupération de l'icône pour le toast
     */
    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    /**
     * Initialisation des graphiques
     */
    initializeCharts() {
        // Graphique des ressources
        this.setupResourceChart();
        
        // Graphique réseau
        this.setupNetworkChart();
    }

    /**
     * Configuration du graphique des ressources
     */
    setupResourceChart() {
        const ctx = document.getElementById('resourceChart');
        if (!ctx) return;

        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: 'CPU',
                    data: [30, 45, 38, 52, 48, 45],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Mémoire',
                    data: [60, 65, 70, 68, 72, 67],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff',
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#8b5cf6',
                        borderWidth: 1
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
                            color: '#a1a1aa',
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });

        // Mise à jour en temps réel
        setInterval(() => {
            this.updateChartData(chart);
        }, 5000);
    }

    /**
     * Configuration du graphique réseau
     */
    setupNetworkChart() {
        const ctx = document.getElementById('networkChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Download', 'Upload'],
                datasets: [{
                    label: 'Réseau',
                    data: [1200, 856],
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.6)',
                        'rgba(59, 130, 246, 0.6)'
                    ],
                    borderColor: [
                        'rgba(16, 185, 129, 1)',
                        'rgba(59, 130, 246, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a1a1aa',
                            callback: function(value) {
                                return value + ' KB/s';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#a1a1aa'
                        }
                    }
                }
            }
        });
    }

    /**
     * Mise à jour des données du graphique
     */
    updateChartData(chart) {
        chart.data.datasets.forEach(dataset => {
            dataset.data = dataset.data.map(() => Math.floor(Math.random() * 40) + 30);
        });
        chart.update();
    }

    /**
     * Configuration des raccourcis clavier
     */
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl + R: Rafraîchir le dashboard
            if (e.ctrlKey && e.key === 'r') {
                e.preventDefault();
                location.reload();
            }

            // Ctrl + N: Nouveau serveur (admin)
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                const newServerBtn = document.querySelector('[href*="servers/new"]');
                if (newServerBtn) {
                    newServerBtn.click();
                }
            }

            // Escape: Fermer les modales
            if (e.key === 'Escape') {
                const modals = document.querySelectorAll('.modal.show');
                modals.forEach(modal => {
                    const modalInstance = bootstrap.Modal.getInstance(modal);
                    if (modalInstance) {
                        modalInstance.hide();
                    }
                });
            }
        });
    }

    /**
     * Gestion du redimensionnement
     */
    handleResize() {
        // Réinitialiser les animations si nécessaire
        if (window.innerWidth < 768) {
            document.body.classList.add('mobile');
        } else {
            document.body.classList.remove('mobile');
        }
    }

    /**
     * Gestion du scroll
     */
    handleScroll() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    /**
     * Animation d'éléments
     */
    animateElements(selector, animation) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;
            element.classList.add(animation);
        });
    }

    /**
     * Effet de chargement
     */
    showLoading(element) {
        element.classList.add('loading');
        element.disabled = true;
    }

    /**
     * Masquer l'effet de chargement
     */
    hideLoading(element) {
        element.classList.remove('loading');
        element.disabled = false;
    }

    /**
     * Confirmation avec animation
     */
    confirmAction(message, callback) {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Confirmation</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
                        <button type="button" class="btn btn-primary" id="confirm-btn">Confirmer</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        const modalInstance = new bootstrap.Modal(modal);
        modalInstance.show();

        document.getElementById('confirm-btn').addEventListener('click', () => {
            callback();
            modalInstance.hide();
        });

        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
}

// Initialisation du thème
const pteroTheme = new PterodactylTheme();

// Export pour utilisation globale
window.PterodactylTheme = PterodactylTheme;
window.pteroTheme = pteroTheme;
