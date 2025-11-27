'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Eye, Heart, Download, Star } from 'lucide-react';
import styles from './page.module.css';
import Badge from '@/components/Badge';

// Mock data for projects
const PROJECTS_DATA: Record<string, any> = {
    '1': {
        title: 'E-commerce Dashboard Starter Kit',
        subtitle: 'Modern admin dashboard with analytics, inventory management, and customer insights',
        seller: 'Alex Martinez',
        price: 49,
        views: 2541,
        likes: 189,
        downloads: 94,
        rating: 4.8,
        reviews: 23,
        completion: 80,
        category: 'Web App',
        mainImage: '#e0f7fa',
        description: 'A comprehensive e-commerce dashboard built with React and TypeScript. This project includes all the essential features for managing an online store, including real-time analytics, inventory tracking, order management, and customer relationship tools. The UI is modern, responsive, and follows industry best practices.',
        whatYouGet: [
            'Complete React + TypeScript codebase',
            'Responsive dashboard UI with 15+ pages',
            'Real-time analytics charts (Chart.js)',
            'Authentication system (JWT)',
            'API integration examples',
            'Comprehensive documentation'
        ],
        features: [
            'Dashboard with key metrics and charts',
            'Product inventory management',
            'Order processing and tracking',
            'Customer management system',
            'Sales analytics and reports',
            'Dark mode support',
            'Mobile responsive design'
        ],
        techStack: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS', 'Node.js'],
        knownIssues: [
            'Email notification system needs completion',
            'Some API endpoints require optimization',
            'Mobile menu needs refinement'
        ]
    },
    '2': {
        title: 'Fitness Tracker Mobile UI Design',
        subtitle: 'Complete UI kit for fitness and wellness mobile applications',
        seller: 'Sarah Chen',
        price: 29,
        views: 1823,
        likes: 156,
        downloads: 67,
        rating: 4.6,
        reviews: 18,
        completion: 65,
        category: 'Design',
        mainImage: '#fce4ec',
        description: 'A beautiful and comprehensive UI design kit for fitness tracking applications. Includes over 40 screens covering workout tracking, nutrition logging, progress visualization, and social features. Designed in Figma with a modern, motivating aesthetic.',
        whatYouGet: [
            'Figma source files (40+ screens)',
            'Component library with variants',
            'Icon set (100+ custom icons)',
            'Color system and typography guide',
            'Prototype interactions',
            'Export-ready assets'
        ],
        features: [
            'Onboarding flow (5 screens)',
            'Workout tracking interface',
            'Nutrition and meal logging',
            'Progress charts and analytics',
            'Social feed and challenges',
            'User profile and settings',
            'Dark and light theme variants'
        ],
        techStack: ['Figma', 'iOS', 'Android'],
        knownIssues: [
            'Some animations need fine-tuning',
            'Settings screens incomplete',
            'Need more empty states'
        ]
    }
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState('description');
    const project = PROJECTS_DATA[params.id] || PROJECTS_DATA['1'];

    return (
        <div className={styles.container}>
            {/* Breadcrumb */}
            <div className={styles.breadcrumb}>
                <Link href="/">Home</Link> / <Link href="/projects">Projects</Link> / {project.title}
            </div>

            {/* Header */}
            <div className={styles.header}>
                <h1 className={styles.title}>{project.title}</h1>
                <p className={styles.subtitle}>{project.subtitle}</p>

                <div className={styles.author}>
                    <div className={styles.authorAvatar} style={{ backgroundColor: 'var(--color-primary)' }}>
                        {project.seller.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div className={styles.authorInfo}>
                        <h4>{project.seller}</h4>
                        <p>Elite Author • {project.downloads} Sales</p>
                    </div>
                </div>

                <div className={styles.badges}>
                    <Badge variant="featured">{project.completion}% Complete</Badge>
                    <Badge variant="category">{project.category}</Badge>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-medium-gray)', fontSize: '0.875rem' }}>
                        <Star size={16} fill="var(--color-secondary)" stroke="var(--color-secondary)" />
                        <span style={{ fontWeight: 600 }}>{project.rating}</span>
                        <span>({project.reviews} reviews)</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.mainContent}>
                {/* Left Column */}
                <div className={styles.leftColumn}>
                    {/* Image Gallery */}
                    <div className={styles.gallery}>
                        <div className={styles.mainImage} style={{ backgroundColor: project.mainImage }}>
                            Preview Image
                        </div>
                        <div className={styles.thumbnails}>
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className={styles.thumbnail} style={{ backgroundColor: project.mainImage }} />
                            ))}
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className={styles.tabs}>
                        <ul className={styles.tabList}>
                            <li
                                className={`${styles.tab} ${activeTab === 'description' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </li>
                            <li
                                className={`${styles.tab} ${activeTab === 'features' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('features')}
                            >
                                Features
                            </li>
                            <li
                                className={`${styles.tab} ${activeTab === 'issues' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('issues')}
                            >
                                Known Issues
                            </li>
                            <li
                                className={`${styles.tab} ${activeTab === 'tech' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('tech')}
                            >
                                Tech Stack
                            </li>
                        </ul>
                    </div>

                    {/* Tab Content */}
                    <div className={styles.tabContent}>
                        {activeTab === 'description' && (
                            <div>
                                <h3>About This Project</h3>
                                <p>{project.description}</p>
                            </div>
                        )}

                        {activeTab === 'features' && (
                            <div>
                                <h3>What's Included</h3>
                                <ul className={styles.featureList}>
                                    {project.features.map((feature: string, i: number) => (
                                        <li key={i}>
                                            <Check size={20} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === 'issues' && (
                            <div>
                                <h3>Known Issues & What Needs Work</h3>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-medium-gray)' }}>
                                    Being honest about what's not finished yet. These are areas that need attention:
                                </p>
                                <ul className={styles.featureList}>
                                    {project.knownIssues.map((issue: string, i: number) => (
                                        <li key={i}>
                                            <span style={{ color: 'var(--color-warning)', fontSize: '1.5rem', lineHeight: 1, flexShrink: 0 }}>⚠️</span>
                                            <span>{issue}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === 'tech' && (
                            <div>
                                <h3>Technologies Used</h3>
                                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                                    {project.techStack.map((tech: string, i: number) => (
                                        <span
                                            key={i}
                                            style={{
                                                padding: '0.75rem 1.5rem',
                                                backgroundColor: 'var(--color-light-gray)',
                                                borderRadius: '4px',
                                                fontWeight: 600,
                                                fontSize: '1rem'
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column - Purchase Box */}
                <aside className={styles.purchaseBox}>
                    <div className={styles.price}>${project.price}</div>
                    <div className={styles.priceNote}>One-time payment. Yours forever.</div>

                    <button className={styles.buyButton}>Buy Now</button>

                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                        <button style={{
                            flex: 1,
                            padding: '0.75rem',
                            backgroundColor: 'transparent',
                            border: '2px solid var(--color-off-white)',
                            color: 'var(--color-off-white)',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 600
                        }}>
                            Preview
                        </button>
                    </div>

                    <div className={styles.includes}>
                        <h3>What You Get</h3>
                        <ul className={styles.includesList}>
                            {project.whatYouGet.map((item: string, i: number) => (
                                <li key={i}>
                                    <Check size={18} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.number}>{project.views.toLocaleString()}</span>
                            <span className={styles.label}>Views</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>{project.likes}</span>
                            <span className={styles.label}>Likes</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>{project.downloads}</span>
                            <span className={styles.label}>Sales</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>{project.rating}</span>
                            <span className={styles.label}>Rating</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
