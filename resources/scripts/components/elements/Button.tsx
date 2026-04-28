import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

interface Props {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'gradient';
    size?: 'sm' | 'md' | 'lg';
    icon?: IconProp;
    iconPosition?: 'left' | 'right';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    className?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<Props> = ({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'left',
    disabled = false,
    loading = false,
    fullWidth = false,
    className = '',
    onClick,
    type = 'button'
}) => {
    const getVariantClasses = () => {
        switch (variant) {
            case 'primary':
                return 'bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 hover:shadow-lg hover:shadow-violet-500/25 active:from-violet-700 active:to-violet-600';
            case 'secondary':
                return 'bg-gradient-to-r from-gray-700 to-gray-600 text-gray-200 hover:from-gray-600 hover:to-gray-500 hover:shadow-lg hover:shadow-gray-500/25 active:from-gray-800 active:to-gray-700';
            case 'success':
                return 'bg-gradient-to-r from-green-600 to-green-500 text-white hover:from-green-500 hover:to-green-400 hover:shadow-lg hover:shadow-green-500/25 active:from-green-700 active:to-green-600';
            case 'warning':
                return 'bg-gradient-to-r from-yellow-600 to-yellow-500 text-white hover:from-yellow-500 hover:to-yellow-400 hover:shadow-lg hover:shadow-yellow-500/25 active:from-yellow-700 active:to-yellow-600';
            case 'danger':
                return 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-500 hover:to-red-400 hover:shadow-lg hover:shadow-red-500/25 active:from-red-700 active:to-red-600';
            case 'info':
                return 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400 hover:shadow-lg hover:shadow-blue-500/25 active:from-blue-700 active:to-blue-600';
            case 'gradient':
                return 'bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500 text-white hover:from-violet-500 hover:via-purple-400 hover:to-indigo-400 hover:shadow-lg hover:shadow-purple-500/25 active:from-violet-700 active:via-purple-600 active:to-indigo-600';
            default:
                return 'bg-gradient-to-r from-violet-600 to-violet-500 text-white hover:from-violet-500 hover:to-violet-400 hover:shadow-lg hover:shadow-violet-500/25 active:from-violet-700 active:to-violet-600';
        }
    };

    const getSizeClasses = () => {
        switch (size) {
            case 'sm':
                return 'px-3 py-1.5 text-sm font-medium';
            case 'md':
                return 'px-4 py-2 text-sm font-medium';
            case 'lg':
                return 'px-6 py-3 text-base font-medium';
            default:
                return 'px-4 py-2 text-sm font-medium';
        }
    };

    const baseClasses = [
        'inline-flex',
        'items-center',
        'justify-center',
        'rounded-lg',
        'border',
        'border-transparent',
        'transition-all',
        'duration-200',
        'ease-in-out',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-violet-500',
        'focus:ring-offset-2',
        'focus:ring-offset-gray-900',
        'disabled:opacity-50',
        'disabled:cursor-not-allowed',
        'disabled:shadow-none',
        'relative',
        'overflow-hidden'
    ];

    const variantClasses = getVariantClasses();
    const sizeClasses = getSizeClasses();
    const widthClasses = fullWidth ? 'w-full' : '';

    const buttonClasses = [
        ...baseClasses,
        variantClasses,
        sizeClasses,
        widthClasses,
        className
    ].filter(Boolean).join(' ');

    const renderContent = () => {
        if (loading) {
            return (
                <>
                    <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span>Chargement...</span>
                </>
            );
        }

        const iconElement = icon ? <FontAwesomeIcon icon={icon} className="w-4 h-4" /> : null;
        const textElement = <span>{children}</span>;

        if (icon && iconPosition === 'right') {
            return (
                <>
                    {textElement}
                    {iconElement && <span className="ml-2">{iconElement}</span>}
                </>
            );
        }

        return (
            <>
                {iconElement && <span className="mr-2">{iconElement}</span>}
                {textElement}
            </>
        );
    };

    return (
        <button
            type={type}
            className={buttonClasses}
            disabled={disabled || loading}
            onClick={onClick}
        >
            {/* Ripple effect overlay */}
            <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-200" />
            {renderContent()}
        </button>
    );
};

export default Button;
