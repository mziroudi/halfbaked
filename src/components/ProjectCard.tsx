import React from 'react';
import Link from 'next/link';
import { Eye, Heart, Download } from 'lucide-react';
import styles from './ProjectCard.module.css';
import Card from './Card';
import Badge from './Badge';

interface ProjectCardProps {
    id: string | number;
    title: string;
    seller: string;
    price: string;
    category: string;
    imageColor?: string;
    isFeatured?: boolean;
    views?: number;
    likes?: number;
    downloads?: number;
    completion?: number;
}

export default function ProjectCard({
    id,
    title,
    seller,
    price,
    category,
    imageColor = '#ddd',
    isFeatured,
    views = 0,
    likes = 0,
    downloads = 0,
    completion = 75
}: ProjectCardProps) {
    // Get seller initials for avatar
    const initials = seller.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <Link href={`/projects/${id}`}>
            <Card className={styles.card}>
                <div className={styles.thumbnailContainer} style={{ backgroundColor: imageColor }}>
                    {isFeatured && (
                        <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 2 }}>
                            <Badge variant="featured" isNew>Featured</Badge>
                        </div>
                    )}
                    <div className={styles.completionBadge}>{completion}% Complete</div>
                    <div className={styles.overlay}>
                        <div className={styles.overlayPrice}>{price}</div>
                        <button className={styles.previewButton}>Live Preview</button>
                    </div>
                </div>
                <div className={styles.content}>
                    <div className={styles.header}>
                        <div style={{ flex: 1 }}>
                            <h3 className={styles.title}>{title}</h3>
                            <div className={styles.author}>
                                <div className={styles.authorAvatar}>{initials}</div>
                                <span className={styles.authorName}>{seller}</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <Eye size={14} />
                            <span>{views}</span>
                        </div>
                        <div className={styles.stat}>
                            <Heart size={14} />
                            <span>{likes}</span>
                        </div>
                        <div className={styles.stat}>
                            <Download size={14} />
                            <span>{downloads}</span>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <div className={styles.tags}>
                            <Badge variant="category">{category}</Badge>
                        </div>
                        <span className={styles.price}>{price}</span>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
