import React from 'react';

const Button = ({ children, variant = "primary", onClick, className, ...props }) => {
    return (
        <button
            className={`
        ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'}
        ${className || ''}
      `}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
