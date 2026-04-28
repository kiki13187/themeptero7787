import React, { useState, useEffect } from 'react';
import { Server, ServerPowerState, ServerStats } from '@/api/server/getServer';
import { usePermissions } from '@/plugins/usePermissions';
import Spinner from '@/components/elements/Spinner';
import Can from '@/components/elements/Can';
import TitledPanel from '@/components/elements/TitledPanel';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faServer, faMemory, faMicrochip, faHdd, faNetworkWired, faChartLine, faClock, faUsers } from '@fortawesome/free-solid-svg-icons';

interface Props {
    servers: Server[];
    className?: string;
}

const Dashboard: React.FC<Props> = ({ servers, className }) => {
    const [stats, setStats] = useState<ServerStats | null>(null);
    const [loading, setLoading] = useState(true);
    const { can } = usePermissions();

    useEffect(() => {
        const loadStats = async () => {
            try {
                // Simuler le chargement des statistiques
                const mockStats: ServerStats = {
                    cpu: 45.2,
                    memory: 67.8,
                    disk: 23.4,
                    network: {
                        rx: 1024,
                        tx: 2048
                    }
                };
                setStats(mockStats);
            } catch (error) {
                console.error('Failed to load stats:', error);
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    const getStatusColor = (state: ServerPowerState) => {
        switch (state) {
            case ServerPowerState.Running:
                return 'text-green-400';
            case ServerPowerState.Stopped:
                return 'text-red-400';
            case ServerPowerState.Starting:
            case ServerPowerState.Restarting:
                return 'text-yellow-400';
            case ServerPowerState.Stopping:
                return 'text-orange-400';
            default:
                return 'text-gray-400';
        }
    };

    const getStatusText = (state: ServerPowerState) => {
        switch (state) {
            case ServerPowerState.Running:
                return 'En ligne';
            case ServerPowerState.Stopped:
                return 'Hors ligne';
            case ServerPowerState.Starting:
                return 'Démarrage...';
            case ServerPowerState.Restarting:
                return 'Redémarrage...';
            case ServerPowerState.Stopping:
                return 'Arrêt...';
            default:
                return 'Inconnu';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Spinner className="w-8 h-8 text-violet-500" />
            </div>
        );
    }

    return (
        <div className={`space-y-6 ${className}`}>
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <TitledPanel className="bg-gradient-to-br from-violet-900/50 to-violet-800/30 border-violet-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-violet-300 text-sm font-medium">Serveurs Actifs</p>
                            <p className="text-2xl font-bold text-white mt-1">
                                {servers.filter(s => s.state === ServerPowerState.Running).length}
                            </p>
                        </div>
                        <div className="p-3 bg-violet-700/30 rounded-lg">
                            <FontAwesomeIcon icon={faServer} className="text-violet-400 text-xl" />
                        </div>
                    </div>
                </TitledPanel>

                <TitledPanel className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 border-blue-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-300 text-sm font-medium">CPU Total</p>
                            <p className="text-2xl font-bold text-white mt-1">{stats?.cpu.toFixed(1)}%</p>
                        </div>
                        <div className="p-3 bg-blue-700/30 rounded-lg">
                            <FontAwesomeIcon icon={faMicrochip} className="text-blue-400 text-xl" />
                        </div>
                    </div>
                </TitledPanel>

                <TitledPanel className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 border-purple-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-300 text-sm font-medium">Mémoire</p>
                            <p className="text-2xl font-bold text-white mt-1">{stats?.memory.toFixed(1)}%</p>
                        </div>
                        <div className="p-3 bg-purple-700/30 rounded-lg">
                            <FontAwesomeIcon icon={faMemory} className="text-purple-400 text-xl" />
                        </div>
                    </div>
                </TitledPanel>

                <TitledPanel className="bg-gradient-to-br from-indigo-900/50 to-indigo-800/30 border-indigo-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-indigo-300 text-sm font-medium">Stockage</p>
                            <p className="text-2xl font-bold text-white mt-1">{stats?.disk.toFixed(1)}%</p>
                        </div>
                        <div className="p-3 bg-indigo-700/30 rounded-lg">
                            <FontAwesomeIcon icon={faHdd} className="text-indigo-400 text-xl" />
                        </div>
                    </div>
                </TitledPanel>
            </div>

            {/* Servers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servers.map((server) => (
                    <TitledPanel
                        key={server.uuid}
                        className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border-gray-700/50 backdrop-blur-sm hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/20"
                    >
                        <div className="space-y-4">
                            {/* Server Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold text-white truncate">
                                        {server.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 truncate">
                                        {server.description}
                                    </p>
                                </div>
                                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(server.state)}`}>
                                    {getStatusText(server.state)}
                                </div>
                            </div>

                            {/* Server Stats */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-900/50 rounded-lg p-3">
                                    <div className="flex items-center space-x-2">
                                        <FontAwesomeIcon icon={faMicrochip} className="text-violet-400 text-sm" />
                                        <span className="text-xs text-gray-400">CPU</span>
                                    </div>
                                    <p className="text-sm font-medium text-white mt-1">
                                        {server.resources?.cpuAbsolute || 0}%
                                    </p>
                                </div>
                                <div className="bg-gray-900/50 rounded-lg p-3">
                                    <div className="flex items-center space-x-2">
                                        <FontAwesomeIcon icon={faMemory} className="text-blue-400 text-sm" />
                                        <span className="text-xs text-gray-400">RAM</span>
                                    </div>
                                    <p className="text-sm font-medium text-white mt-1">
                                        {server.resources?.memory || 0} MB
                                    </p>
                                </div>
                            </div>

                            {/* Progress Bars */}
                            <div className="space-y-2">
                                <div>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-400">CPU</span>
                                        <span className="text-violet-400">{server.resources?.cpuAbsolute || 0}%</span>
                                    </div>
                                    <div className="w-full bg-gray-700/50 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-violet-500 to-violet-400 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${server.resources?.cpuAbsolute || 0}%` }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-400">Mémoire</span>
                                        <span className="text-blue-400">{server.resources?.memory || 0} MB</span>
                                    </div>
                                    <div className="w-full bg-gray-700/50 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${(server.resources?.memory || 0) / 10}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-2">
                                <Can action={'control.start'} matchAny>
                                    <button
                                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            server.state === ServerPowerState.Running
                                                ? 'bg-gray-700/50 text-gray-400 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 hover:shadow-lg hover:shadow-violet-500/25'
                                        }`}
                                        disabled={server.state === ServerPowerState.Running}
                                    >
                                        Démarrer
                                    </button>
                                </Can>
                                <Can action={'control.stop'} matchAny>
                                    <button
                                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            server.state === ServerPowerState.Stopped
                                                ? 'bg-gray-700/50 text-gray-400 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-500 hover:to-red-400 hover:shadow-lg hover:shadow-red-500/25'
                                        }`}
                                        disabled={server.state === ServerPowerState.Stopped}
                                    >
                                        Arrêter
                                    </button>
                                </Can>
                            </div>
                        </div>
                    </TitledPanel>
                ))}
            </div>

            {/* Network Stats */}
            {stats && (
                <TitledPanel className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border-gray-700/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Statistiques Réseau</h3>
                        <FontAwesomeIcon icon={faNetworkWired} className="text-blue-400" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-900/50 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Download</p>
                                    <p className="text-xl font-bold text-green-400">
                                        {(stats.network.rx / 1024).toFixed(2)} KB/s
                                    </p>
                                </div>
                                <FontAwesomeIcon icon={faChartLine} className="text-green-400 text-xl" />
                            </div>
                        </div>
                        <div className="bg-gray-900/50 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">Upload</p>
                                    <p className="text-xl font-bold text-blue-400">
                                        {(stats.network.tx / 1024).toFixed(2)} KB/s
                                    </p>
                                </div>
                                <FontAwesomeIcon icon={faChartLine} className="text-blue-400 text-xl" />
                            </div>
                        </div>
                    </div>
                </TitledPanel>
            )}
        </div>
    );
};

export default Dashboard;
