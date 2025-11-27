import React from 'react';
import Link from 'next/link';
import { GitFork, Star, Users, Eye } from 'lucide-react';
import styles from './page.module.css';
import Badge from '@/components/Badge';

const COLLAB_PROJECTS = [
    {
        id: 1,
        title: 'AI-Powered Task Manager',
        description: 'A smart task management app with AI-driven prioritization. Need help with ML integration and mobile app.',
        owner: 'Sarah Chen',
        stars: 42,
        forks: 12,
        watchers: 28,
        contributors: ['SC', 'JD', 'MK', 'AL'],
        moreContributors: 3,
        tech: ['React', 'Python', 'TensorFlow', 'MongoDB'],
        seeking: 'ML Engineer, Mobile Developer'
    },
    {
        id: 2,
        title: 'Collaborative Code Editor',
        description: 'Real-time collaborative code editor with syntax highlighting. Looking for WebRTC experts and UI designers.',
        owner: 'Marcus Johnson',
        stars: 67,
        forks: 23,
        watchers: 45,
        contributors: ['MJ', 'AB', 'CD'],
        moreContributors: 5,
        tech: ['Vue.js', 'WebRTC', 'Node.js', 'Redis'],
        seeking: 'WebRTC Expert, UI Designer'
    },
    {
        id: 3,
        title: 'Open Source CRM Platform',
        description: 'Customer relationship management platform for small businesses. Need backend developers and DevOps support.',
        owner: 'Emma Thompson',
        stars: 89,
        forks: 34,
        watchers: 61,
        contributors: ['ET', 'PK', 'LG'],
        moreContributors: 8,
        tech: ['Next.js', 'PostgreSQL', 'Docker', 'AWS'],
        seeking: 'Backend Dev, DevOps'
    },
    {
        id: 4,
        title: 'Fitness Tracking API',
        description: 'RESTful API for fitness data aggregation. Looking for contributors to add integrations with popular fitness trackers.',
        owner: 'David Wilson',
        stars: 31,
        forks: 8,
        watchers: 19,
        contributors: ['DW', 'NA'],
        moreContributors: 2,
        tech: ['Node.js', 'Express', 'MySQL', 'OAuth'],
        seeking: 'API Developers'
    },
    {
        id: 5,
        title: 'E-Learning Platform MVP',
        description: 'Video-based learning platform with interactive quizzes. Seeking frontend developers and video processing experts.',
        owner: 'Priya Patel',
        stars: 54,
        forks: 18,
        watchers: 37,
        contributors: ['PP', 'RJ', 'SK', 'TM', 'UN'],
        moreContributors: 4,
        tech: ['Angular', 'FFmpeg', 'Spring Boot', 'MongoDB'],
        seeking: 'Frontend Dev, Video Expert'
    },
    {
        id: 6,
        title: 'Blockchain Voting System',
        description: 'Decentralized voting application using blockchain. Need Solidity developers and security auditors.',
        owner: 'Lucas Garcia',
        stars: 76,
        forks: 29,
        watchers: 52,
        contributors: ['LG', 'MS', 'RB'],
        moreContributors: 6,
        tech: ['Solidity', 'Ethereum', 'React', 'Web3.js'],
        seeking: 'Blockchain Dev, Security'
    }
];

export default function CollaboratePage() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <GitFork size={40} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '1rem', color: 'var(--color-secondary)' }} />
                    Open Source Collaborations
                </h1>
                <p className={styles.subtitle}>
                    Join ambitious projects looking for contributors. Fork, contribute, and build together with the community.
                </p>
            </div>

            <div className={styles.grid}>
                {COLLAB_PROJECTS.map((project) => (
                    <Link key={project.id} href={`/collaborate/${project.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className={styles.projectCard}>
                            <div className={styles.projectHeader}>
                                <div style={{ flex: 1 }}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <div className={styles.projectMeta}>
                                        <div className={styles.metaItem}>
                                            <Star size={14} />
                                            <span>{project.stars}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <GitFork size={14} />
                                            <span>{project.forks}</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <Eye size={14} />
                                            <span>{project.watchers}</span>
                                        </div>
                                    </div>
                                </div>
                                <Badge variant="featured">Open</Badge>
                            </div>

                            <p className={styles.description}>{project.description}</p>

                            <div className={styles.techStack}>
                                {project.tech.map((tech, i) => (
                                    <span key={i} className={styles.techTag}>{tech}</span>
                                ))}
                            </div>

                            <div style={{ fontSize: '0.875rem', color: 'var(--color-medium-gray)', marginBottom: '1rem' }}>
                                <strong>Seeking:</strong> {project.seeking}
                            </div>

                            <div className={styles.contributors}>
                                <Users size={16} style={{ color: 'var(--color-medium-gray)' }} />
                                {project.contributors.map((c, i) => (
                                    <div key={i} className={styles.avatar} style={{ backgroundColor: `hsl(${i * 60}, 50%, 50%)` }}>
                                        {c}
                                    </div>
                                ))}
                                {project.moreContributors > 0 && (
                                    <span className={styles.moreCount}>+{project.moreContributors} more</span>
                                )}
                            </div>

                            <div className={styles.actions}>
                                <button className={`${styles.actionButton} ${styles.forkButton}`} onClick={(e) => e.preventDefault()}>
                                    <GitFork size={16} />
                                    Fork & Contribute
                                </button>
                                <button className={`${styles.actionButton} ${styles.viewButton}`}>
                                    View Code
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
