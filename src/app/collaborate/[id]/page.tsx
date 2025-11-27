'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { GitFork, Star, Eye, Users, Code, FileText, GitBranch, MessageSquare } from 'lucide-react';
import styles from './page.module.css';
import Badge from '@/components/Badge';

// Mock data for collaboration projects
const COLLAB_DATA: Record<string, any> = {
    '1': {
        title: 'AI-Powered Task Manager',
        description: 'A smart task management app with AI-driven prioritization and natural language processing for task creation.',
        owner: 'Sarah Chen',
        stars: 42,
        forks: 12,
        watchers: 28,
        contributors: [
            { name: 'Sarah Chen', avatar: 'SC', commits: 134 },
            { name: 'John Doe', avatar: 'JD', commits: 67 },
            { name: 'Mike Kim', avatar: 'MK', commits: 45 },
            { name: 'Anna Lee', avatar: 'AL', commits: 23 }
        ],
        tech: ['React', 'Python', 'TensorFlow', 'MongoDB', 'Flask'],
        seeking: ['ML Engineer', 'Mobile Developer', 'UX Designer'],
        status: 'Active',
        lastUpdate: '2 days ago',
        license: 'MIT',
        readme: `# AI-Powered Task Manager

## Overview
An intelligent task management application that uses machine learning to help users prioritize their work and manage time more effectively.

## Current Features
- ✅ Task creation and management
- ✅ Basic AI prioritization
- ✅ User authentication
- ✅ Real-time sync

## What Needs Work
- 🔨 Mobile application (iOS & Android)
- 🔨 Advanced ML model for better predictions
- 🔨 Calendar integration
- 🔨 Team collaboration features

## Tech Stack
- **Frontend**: React, TypeScript, Material-UI
- **Backend**: Python, Flask, PostgreSQL
- **ML**: TensorFlow, scikit-learn
- **Database**: MongoDB, Redis

## How to Contribute
1. Fork the repository
2. Pick an issue from the "Good First Issue" label
3. Create a feature branch
4. Submit a pull request

We're actively looking for:
- ML engineers to improve our prediction models
- Mobile developers for iOS/Android apps
- UX designers to enhance the interface`,
        files: [
            {
                name: 'src', type: 'folder', children: [
                    { name: 'components', type: 'folder' },
                    { name: 'pages', type: 'folder' },
                    { name: 'utils', type: 'folder' },
                    { name: 'App.tsx', type: 'file' },
                    { name: 'index.tsx', type: 'file' }
                ]
            },
            {
                name: 'backend', type: 'folder', children: [
                    { name: 'api', type: 'folder' },
                    { name: 'models', type: 'folder' },
                    { name: 'app.py', type: 'file' }
                ]
            },
            { name: 'package.json', type: 'file' },
            { name: 'README.md', type: 'file' },
            { name: 'requirements.txt', type: 'file' }
        ],
        openIssues: 8,
        pullRequests: 3
    }
};

export default function CollabDetailPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState('readme');
    const project = COLLAB_DATA[params.id] || COLLAB_DATA['1'];

    return (
        <div className={styles.container}>
            {/* Breadcrumb */}
            <div className={styles.breadcrumb}>
                <Link href="/">Home</Link> / <Link href="/collaborate">Collaborate</Link> / {project.title}
            </div>

            {/* Header */}
            <div className={styles.header}>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>
                        <Code size={32} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                        {project.title}
                    </h1>
                    <Badge variant="featured">{project.status}</Badge>
                </div>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.meta}>
                    <div className={styles.metaItem}>
                        <Star size={16} />
                        <span>{project.stars} stars</span>
                    </div>
                    <div className={styles.metaItem}>
                        <GitFork size={16} />
                        <span>{project.forks} forks</span>
                    </div>
                    <div className={styles.metaItem}>
                        <Eye size={16} />
                        <span>{project.watchers} watching</span>
                    </div>
                    <div className={styles.metaItem}>
                        <span>Updated {project.lastUpdate}</span>
                    </div>
                </div>

                <div className={styles.actions}>
                    <button className={styles.primaryButton}>
                        <GitFork size={18} />
                        Fork Repository
                    </button>
                    <button className={styles.secondaryButton}>
                        <Star size={18} />
                        Star
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.mainContent}>
                {/* Tabs */}
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'readme' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('readme')}
                    >
                        <FileText size={18} />
                        README
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'files' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('files')}
                    >
                        <Code size={18} />
                        Files
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'contributors' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('contributors')}
                    >
                        <Users size={18} />
                        Contributors
                    </button>
                </div>

                <div className={styles.contentGrid}>
                    {/* Left: Main Content */}
                    <div className={styles.leftColumn}>
                        {activeTab === 'readme' && (
                            <div className={styles.readme}>
                                <pre style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
                                    {project.readme}
                                </pre>
                            </div>
                        )}

                        {activeTab === 'files' && (
                            <div className={styles.fileTree}>
                                <h3>Repository Files</h3>
                                <div className={styles.tree}>
                                    {project.files.map((file: any, i: number) => (
                                        <div key={i} className={styles.fileItem}>
                                            <span className={styles.fileName}>
                                                {file.type === 'folder' ? '📁' : '📄'} {file.name}
                                            </span>
                                            {file.children && (
                                                <div style={{ marginLeft: '1.5rem' }}>
                                                    {file.children.map((child: any, j: number) => (
                                                        <div key={j} className={styles.fileItem}>
                                                            <span className={styles.fileName}>
                                                                {child.type === 'folder' ? '📁' : '📄'} {child.name}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'contributors' && (
                            <div className={styles.contributorsList}>
                                <h3>Contributors ({project.contributors.length})</h3>
                                {project.contributors.map((contributor: any, i: number) => (
                                    <div key={i} className={styles.contributor}>
                                        <div className={styles.contributorAvatar} style={{ backgroundColor: `hsl(${i * 60}, 50%, 50%)` }}>
                                            {contributor.avatar}
                                        </div>
                                        <div className={styles.contributorInfo}>
                                            <h4>{contributor.name}</h4>
                                            <p>{contributor.commits} commits</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Sidebar */}
                    <aside className={styles.sidebar}>
                        <div className={styles.sidebarSection}>
                            <h3>Looking For</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {project.seeking.map((role: string, i: number) => (
                                    <Badge key={i} variant="category">{role}</Badge>
                                ))}
                            </div>
                        </div>

                        <div className={styles.sidebarSection}>
                            <h3>Tech Stack</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {project.tech.map((tech: string, i: number) => (
                                    <span key={i} className={styles.techTag}>{tech}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.sidebarSection}>
                            <h3>Activity</h3>
                            <div className={styles.activityItem}>
                                <MessageSquare size={16} />
                                <span>{project.openIssues} open issues</span>
                            </div>
                            <div className={styles.activityItem}>
                                <GitBranch size={16} />
                                <span>{project.pullRequests} pull requests</span>
                            </div>
                        </div>

                        <div className={styles.sidebarSection}>
                            <h3>License</h3>
                            <p style={{ color: 'var(--color-medium-gray)' }}>{project.license}</p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
