import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'ghost';
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
}

export default function Button({ variant = 'primary', children, href, onClick, className = '' }: ButtonProps) {
    const classNames = `${styles.btn} ${styles[variant]} ${className}`;

    if (href) {
        return <Link href={href} className={classNames}>{children}</Link>;
    }

    return (
        <button className={classNames} onClick={onClick}>
            {children}
        </button>
    );
}
