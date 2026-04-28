import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

interface Props {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    icon?: IconProp;
    variant?: 'default' | 'gradient' | 'glass' | 'neon';
    size?: 'sm' | 'md' | 'lg';
    hover?: boolean;
    className?: string;
    headerClassName?: string;
    bodyClassName?: string;
}

const Card: React.FC<Props> = ({
    children,
    title,
    subtitle,
    icon,
    variant = 'default',
    size = 'md',
    hover = true,
    className = '',
    headerClassName = '',
    bodyClassName = ''
}) => {
    const getVariantClasses = () => {
        switch (variant) {
            case 'gradient':
                return 'bg-gradient-to-br from-violet-900/50 to-violet-800/30 border-violet-700/50 backdrop-blur-sm';
            case 'glass':
                return 'bg-white/5 backdrop-blur-lg border-white/10';
            case 'neon':
                return 'bg-gray-900/50 border-violet-500/30 shadow-lg shadow-violet-500/20';
            default:
                return 'bg-gradient-to-br from-gray-900/50 to-gray-800/30 border-gray-700/50 backdrop-blur-sm';
        }
    };

    const getSizeClasses = () => {
        switch (size) {
            case 'sm':
                return 'p-4';
            case 'md':
                return 'p-6';
            case 'lg':
                return 'p-8';
            default:
                return 'p-6';
        }
    };

    const getHoverClasses = () => {
        if (!hover) return '';
        switch (variant) {
            case 'neon':
                return 'hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-500/30 hover:scale-[1.02]';
            case 'gradient':
                return 'hover:border-violet-600/50 hover:shadow-lg hover:shadow-violet-500/25';
            case 'glass':
                return 'hover:bg-white/10 hover:border-white/20';
            default:
                return 'hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/20';
        }
    };

    const baseClasses = [
        'rounded-xl',
        'border',
        'transition-all',
        'duration-300',
        'ease-in-out',
        'relative',
        'overflow-hidden'
    ];

    const variantClasses = getVariantClasses();
    const sizeClasses = getSizeClasses();
    const hoverClasses = getHoverClasses();

    const cardClasses = [
        ...baseClasses,
        variantClasses,
        sizeClasses,
        hoverClasses,
        className
    ].filter(Boolean).join(' ');

    const renderHeader = () => {
        if (!title && !icon) return null;

        return (
            <div className={`flex items-center justify-between mb-4 ${headerClassName}`}>
                <div className="flex items-center space-x-3">
                    {icon && (
                        <div className={`p-3 rounded-lg ${
                            variant === 'gradient' 
                                ? 'bg-violet-700/30' 
                                : variant === 'neon'
                                ? 'bg-violet-500/20'
                                : 'bg-gray-800/50'
                        }`}>
                            <FontAwesomeIcon 
                                icon={icon} 
                                className={`${
                                    variant === 'gradient' || variant === 'neon'
                                        ? 'text-violet-400'
                                        : 'text-gray-400'
                                } text-lg`}
                            />
                        </div>
                    )}
                    <div>
                        {title && (
                            <h3 className={`text-lg font-semibold ${
                                variant === 'gradient' || variant === 'neon'
                                    ? 'text-white'
                                    : 'text-gray-100'
                            }`}>
                                {title}
                            </h3>
                        )}
                        {subtitle && (
                            <p className={`text-sm ${
                                variant === 'gradient' || variant === 'neon'
                                    ? 'text-violet-300'
                                    : 'text-gray-400'
                            }`}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className={cardClasses}>
            {/* Background decoration */}
            {(variant === 'gradient' || variant === 'neon') && (
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-purple-500/5 pointer-events-none" />
            )}
            
            {/* Card content */}
            <div className="relative z-10">
                {renderHeader()}
                <div className={bodyClassName}>
                    {children}
                </div>
            </div>
            
            {/* Glow effect for neon variant */}
            {variant === 'neon' && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 to-purple-500/20 blur-xl pointer-events-none opacity-50" />
            )}
        </div>
    );
};

export default Card;
