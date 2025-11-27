import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
    variant?: 'featured' | 'category';
    children: React.ReactNode;
    isNew?: boolean;
}

export default function Badge({ variant = 'category', children, isNew }: BadgeProps) {
    return (
        <span className={`${styles.badge} ${styles[variant]} ${isNew ? styles.new : ''}`}>
            {children}
        </span>
    );
}
