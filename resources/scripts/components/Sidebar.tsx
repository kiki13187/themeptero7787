import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome-icon';
import { 
    faHome, 
    faServer, 
    faUsers, 
    faCog, 
    faChartBar, 
    faFileAlt, 
    faTerminal,
    faNetworkWired,
    faDatabase,
    faShieldAlt,
    faWallet,
    faBell,
    faQuestionCircle,
    faSignOutAlt,
    faBars,
    faTimes
} from '@fortawesome/free-solid-svg-icons';

interface SidebarItem {
    icon: any;
    label: string;
    path: string;
    badge?: number;
    submenu?: SidebarItem[];
}

interface Props {
    className?: string;
}

const Sidebar: React.FC<Props> = ({ className }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
    const location = useLocation();

    const menuItems: SidebarItem[] = [
        {
            icon: faHome,
            label: 'Dashboard',
            path: '/dashboard'
        },
        {
            icon: faServer,
            label: 'Serveurs',
            path: '/servers',
            submenu: [
                { icon: faServer, label: 'Mes Serveurs', path: '/servers' },
                { icon: faTerminal, label: 'Console', path: '/servers/console' },
                { icon: faFileAlt, label: 'Fichiers', path: '/servers/files' },
                { icon: faChartBar, label: 'Statistiques', path: '/servers/stats' }
            ]
        },
        {
            icon: faUsers,
            label: 'Utilisateurs',
            path: '/users',
            badge: 3
        },
        {
            icon: faNetworkWired,
            label: 'Réseau',
            path: '/network',
            submenu: [
                { icon: faNetworkWired, label: 'Allocation', path: '/network/allocation' },
                { icon: faDatabase, label: 'Base de données', path: '/network/databases' }
            ]
        },
        {
            icon: faShieldAlt,
            label: 'Sécurité',
            path: '/security',
            submenu: [
                { icon: faShieldAlt, label: 'API Keys', path: '/security/api-keys' },
                { icon: faUsers, label: 'Permissions', path: '/security/permissions' }
            ]
        },
        {
            icon: faWallet,
            label: 'Facturation',
            path: '/billing'
        },
        {
            icon: faCog,
            label: 'Paramètres',
            path: '/settings'
        }
    ];

    const bottomMenuItems: SidebarItem[] = [
        {
            icon: faBell,
            label: 'Notifications',
            path: '/notifications',
            badge: 5
        },
        {
            icon: faQuestionCircle,
            label: 'Aide',
            path: '/help'
        },
        {
            icon: faSignOutAlt,
            label: 'Déconnexion',
            path: '/logout'
        }
    ];

    const isActive = (path: string) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const handleSubmenuToggle = (label: string) => {
        setActiveSubmenu(activeSubmenu === label ? null : label);
    };

    const MenuItem: React.FC<{ item: SidebarItem; depth?: number }> = ({ item, depth = 0 }) => {
        const hasSubmenu = item.submenu && item.submenu.length > 0;
        const isItemActive = isActive(item.path);
        const isSubmenuOpen = activeSubmenu === item.label;

        return (
            <div className="w-full">
                <button
                    onClick={() => hasSubmenu ? handleSubmenuToggle(item.label) : null}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                        isItemActive
                            ? 'bg-gradient-to-r from-violet-600/20 to-violet-500/10 border-l-4 border-violet-500 text-violet-400'
                            : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
                    } ${depth > 0 ? 'ml-4 pl-8' : ''}`}
                >
                    <div className="flex items-center space-x-3">
                        <FontAwesomeIcon 
                            icon={item.icon} 
                            className={`w-5 h-5 ${isItemActive ? 'text-violet-400' : 'text-gray-500 group-hover:text-violet-400'} transition-colors duration-200`}
                        />
                        {!isCollapsed && (
                            <span className={`font-medium ${isItemActive ? 'text-violet-400' : 'text-gray-300 group-hover:text-white'} transition-colors duration-200`}>
                                {item.label}
                            </span>
                        )}
                    </div>
                    {!isCollapsed && (
                        <div className="flex items-center space-x-2">
                            {item.badge && (
                                <span className="bg-gradient-to-r from-violet-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                    {item.badge}
                                </span>
                            )}
                            {hasSubmenu && (
                                <FontAwesomeIcon 
                                    icon={isSubmenuOpen ? faTimes : faBars}
                                    className="w-4 h-4 text-gray-500 group-hover:text-violet-400 transition-all duration-200"
                                />
                            )}
                        </div>
                    )}
                </button>

                {hasSubmenu && isSubmenuOpen && !isCollapsed && (
                    <div className="mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                        {item.submenu.map((subItem, index) => (
                            <Link
                                key={index}
                                to={subItem.path}
                                className={`block w-full px-4 py-2 rounded-lg transition-all duration-200 ${
                                    isActive(subItem.path)
                                        ? 'bg-gradient-to-r from-violet-600/10 to-violet-500/5 text-violet-400'
                                        : 'text-gray-500 hover:bg-gray-800/30 hover:text-gray-300'
                                }`}
                            >
                                <div className="flex items-center space-x-3 ml-8">
                                    <FontAwesomeIcon 
                                        icon={subItem.icon} 
                                        className={`w-4 h-4 ${isActive(subItem.path) ? 'text-violet-400' : 'text-gray-600'} transition-colors duration-200`}
                                    />
                                    <span className={`text-sm ${isActive(subItem.path) ? 'text-violet-400 font-medium' : 'text-gray-400'} transition-colors duration-200`}>
                                        {subItem.label}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className={`bg-gradient-to-b from-gray-900/95 to-gray-800/95 backdrop-blur-lg border-r border-gray-700/50 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'} ${className}`}>
            {/* Header */}
            <div className="p-4 border-b border-gray-700/50">
                <div className="flex items-center justify-between">
                    <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/25">
                            <FontAwesomeIcon icon={faServer} className="text-white text-lg" />
                        </div>
                        {!isCollapsed && (
                            <div>
                                <h1 className="text-lg font-bold text-white">PteroPanel</h1>
                                <p className="text-xs text-gray-400">Theme Gaming</p>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-violet-400 transition-all duration-200"
                    >
                        <FontAwesomeIcon 
                            icon={isCollapsed ? faBars : faTimes} 
                            className="w-4 h-4" 
                        />
                    </button>
                </div>
            </div>

            {/* User Info */}
            {!isCollapsed && (
                <div className="p-4 border-b border-gray-700/50">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                            <FontAwesomeIcon icon={faUsers} className="text-white text-sm" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-white">Admin User</p>
                            <p className="text-xs text-gray-400">admin@pterodactyl.io</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <div className="flex-1 p-4 space-y-2">
                <div className="space-y-1">
                    {menuItems.map((item, index) => (
                        <MenuItem key={index} item={item} />
                    ))}
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="p-4 border-t border-gray-700/50 space-y-1">
                {bottomMenuItems.map((item, index) => (
                    <MenuItem key={index} item={item} />
                ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-700/50">
                {!isCollapsed ? (
                    <div className="text-center">
                        <p className="text-xs text-gray-500">Version 1.0.0</p>
                        <p className="text-xs text-gray-600 mt-1">© 2024 PteroPanel</p>
                    </div>
                ) : (
                    <div className="text-center">
                        <p className="text-xs text-gray-600">v1.0</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
