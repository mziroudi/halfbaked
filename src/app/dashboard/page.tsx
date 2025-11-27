'use client';

import React, { useState } from 'react';
import {
    LayoutDashboard,
    Package,
    GitFork,
    Code,
    DollarSign,
    Eye,
    Download,
    TrendingUp,
    Edit,
    Trash2,
    Folder,
    File,
    ChevronRight,
    ChevronDown,
    Activity,
    Star,
    Users
} from 'lucide-react';
import styles from './page.module.css';
import Badge from '@/components/Badge';

// Mock data
const MOCK_STATS = {
    totalEarnings: 2847,
    totalSales: 94,
    activeProjects: 5,
    totalViews: 12453
};

const MOCK_PROJECTS = [
    {
        id: 1,
        title: 'E-commerce Dashboard Starter',
        status: 'active',
        price: 49,
        sales: 34,
        views: 2541,
        earnings: 1666,
        lastUpdate: '2 days ago'
    },
    {
        id: 2,
        title: 'Fitness Tracker UI Kit',
        status: 'active',
        price: 29,
        sales: 28,
        views: 1823,
        earnings: 812,
        lastUpdate: '5 days ago'
    },
    {
        id: 3,
        title: 'SaaS Landing Template',
        status: 'draft',
        price: 35,
        sales: 0,
        views: 0,
        earnings: 0,
        lastUpdate: '1 week ago'
    }
];

const MOCK_COLLABORATIONS = [
    {
        id: 1,
        title: 'AI-Powered Task Manager',
        role: 'Contributor',
        commits: 23,
        lastCommit: '1 day ago'
    },
    {
        id: 2,
        title: 'Open Source CRM',
        role: 'Maintainer',
        commits: 67,
        lastCommit: '3 days ago'
    }
];

const MOCK_FILE_TREE = {
    name: 'e-commerce-dashboard',
    type: 'folder',
    children: [
        {
            name: 'src',
            type: 'folder',
            children: [
                {
                    name: 'components',
                    type: 'folder',
                    children: [
                        { name: 'Dashboard.tsx', type: 'file' },
                        { name: 'Sidebar.tsx', type: 'file' },
                        { name: 'Header.tsx', type: 'file' }
                    ]
                },
                {
                    name: 'pages',
                    type: 'folder',
                    children: [
                        { name: 'index.tsx', type: 'file' },
                        { name: 'products.tsx', type: 'file' }
                    ]
                },
                { name: 'App.tsx', type: 'file' },
                { name: 'index.tsx', type: 'file' }
            ]
        },
        {
            name: 'public',
            type: 'folder',
            children: [
                { name: 'logo.svg', type: 'file' },
                { name: 'favicon.ico', type: 'file' }
            ]
        },
        { name: 'package.json', type: 'file' },
        { name: 'README.md', type: 'file' },
        { name: 'tsconfig.json', type: 'file' }
    ]
};

const MOCK_CODE = `import React from 'react';
import { BarChart, Users, ShoppingCart, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Revenue', value: '$45,231', icon: DollarSign },
    { label: 'Total Orders', value: '1,234', icon: ShoppingCart },
    { label: 'Active Users', value: '8,549', icon: Users },
    { label: 'Conversion Rate', value: '3.2%', icon: BarChart }
  ];

  return (
    <div className="dashboard">
      <h1>Dashboard Overview</h1>
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <stat.icon size={24} />
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`;

const MOCK_ACTIVITY = [
    {
        type: 'sale',
        title: 'New sale: E-commerce Dashboard',
        description: 'Purchased by john_dev',
        time: '2 hours ago',
        icon: DollarSign,
        color: '#81B29A'
    },
    {
        type: 'view',
        title: 'Project viewed 50 times',
        description: 'Fitness Tracker UI Kit',
        time: '5 hours ago',
        icon: Eye,
        color: '#3DDAB4'
    },
    {
        type: 'commit',
        title: 'New commit to AI Task Manager',
        description: 'Fixed authentication bug',
        time: '1 day ago',
        icon: GitFork,
        color: '#E07A5F'
    }
];

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedFile, setSelectedFile] = useState('src/App.tsx');
    const [expandedFolders, setExpandedFolders] = useState<string[]>(['src', 'src/components']);

    const toggleFolder = (path: string) => {
        setExpandedFolders(prev =>
            prev.includes(path)
                ? prev.filter(p => p !== path)
                : [...prev, path]
        );
    };

    const renderFileTree = (node: any, path = '') => {
        const currentPath = path ? `${path}/${node.name}` : node.name;
        const isExpanded = expandedFolders.includes(currentPath);

        if (node.type === 'folder') {
            return (
                <div key={currentPath}>
                    <div
                        className={styles.treeItem}
                        onClick={() => toggleFolder(currentPath)}
                    >
                        {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        <Folder size={16} />
                        <span>{node.name}</span>
                    </div>
                    {isExpanded && node.children && (
                        <div className={styles.treeChildren}>
                            {node.children.map((child: any) => renderFileTree(child, currentPath))}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div
                key={currentPath}
                className={`${styles.treeItem} ${selectedFile === currentPath ? styles.treeItemActive : ''}`}
                onClick={() => setSelectedFile(currentPath)}
            >
                <File size={16} />
                <span>{node.name}</span>
            </div>
        );
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <h1 className={styles.title}>Dashboard</h1>
                <p className={styles.subtitle}>Manage your projects and track your earnings</p>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'overview' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('overview')}
                >
                    <LayoutDashboard size={18} />
                    Overview
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'projects' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('projects')}
                >
                    <Package size={18} />
                    My Projects
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'collaborations' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('collaborations')}
                >
                    <GitFork size={18} />
                    Collaborations
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'repository' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('repository')}
                >
                    <Code size={18} />
                    Repository
                </button>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <>
                    <div className={styles.statsGrid}>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon} style={{ backgroundColor: '#e8f5e9' }}>
                                <DollarSign size={24} style={{ color: '#81B29A' }} />
                            </div>
                            <div className={styles.statValue}>${MOCK_STATS.totalEarnings.toLocaleString()}</div>
                            <div className={styles.statLabel}>Total Earnings</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon} style={{ backgroundColor: '#e0f7fa' }}>
                                <Download size={24} style={{ color: '#3DDAB4' }} />
                            </div>
                            <div className={styles.statValue}>{MOCK_STATS.totalSales}</div>
                            <div className={styles.statLabel}>Total Sales</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon} style={{ backgroundColor: '#fce4ec' }}>
                                <Package size={24} style={{ color: '#E07A5F' }} />
                            </div>
                            <div className={styles.statValue}>{MOCK_STATS.activeProjects}</div>
                            <div className={styles.statLabel}>Active Projects</div>
                        </div>
                        <div className={styles.statCard}>
                            <div className={styles.statIcon} style={{ backgroundColor: '#fff3e0' }}>
                                <Eye size={24} style={{ color: '#F2CC8F' }} />
                            </div>
                            <div className={styles.statValue}>{MOCK_STATS.totalViews.toLocaleString()}</div>
                            <div className={styles.statLabel}>Total Views</div>
                        </div>
                    </div>

                    <div className={styles.contentGrid}>
                        <div className={styles.projectsList}>
                            <div className={styles.sectionHeader}>
                                <h2 className={styles.sectionTitle}>Recent Projects</h2>
                            </div>
                            {MOCK_PROJECTS.slice(0, 2).map(project => (
                                <div key={project.id} className={styles.projectItem}>
                                    <div className={styles.projectHeader}>
                                        <div>
                                            <h3 className={styles.projectTitle}>{project.title}</h3>
                                            <Badge variant={project.status === 'active' ? 'featured' : 'category'}>
                                                {project.status}
                                            </Badge>
                                        </div>
                                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                                            ${project.price}
                                        </div>
                                    </div>
                                    <div className={styles.projectMeta}>
                                        <div className={styles.metaItem}>
                                            <Download size={14} />
                                            <span>{project.sales} sales</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <Eye size={14} />
                                            <span>{project.views} views</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <TrendingUp size={14} />
                                            <span>${project.earnings} earned</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.activityFeed}>
                            <div className={styles.sectionHeader}>
                                <h2 className={styles.sectionTitle}>Recent Activity</h2>
                            </div>
                            {MOCK_ACTIVITY.map((activity, i) => (
                                <div key={i} className={styles.activityItem}>
                                    <div className={styles.activityIcon} style={{ backgroundColor: `${activity.color}20` }}>
                                        <activity.icon size={20} style={{ color: activity.color }} />
                                    </div>
                                    <div className={styles.activityContent}>
                                        <h4>{activity.title}</h4>
                                        <p>{activity.description} • {activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* My Projects Tab */}
            {activeTab === 'projects' && (
                <div className={styles.projectsList}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>All Projects ({MOCK_PROJECTS.length})</h2>
                    </div>
                    {MOCK_PROJECTS.map(project => (
                        <div key={project.id} className={styles.projectItem}>
                            <div className={styles.projectHeader}>
                                <div style={{ flex: 1 }}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <Badge variant={project.status === 'active' ? 'featured' : 'category'}>
                                            {project.status}
                                        </Badge>
                                    </div>
                                    <div className={styles.projectMeta}>
                                        <div className={styles.metaItem}>
                                            <Download size={14} />
                                            <span>{project.sales} sales</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <Eye size={14} />
                                            <span>{project.views} views</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <DollarSign size={14} />
                                            <span>${project.earnings} earned</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <span>Updated {project.lastUpdate}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.projectActions}>
                                    <button className={styles.iconButton}>
                                        <Edit size={18} />
                                    </button>
                                    <button className={styles.iconButton}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Collaborations Tab */}
            {activeTab === 'collaborations' && (
                <div className={styles.projectsList}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>My Collaborations ({MOCK_COLLABORATIONS.length})</h2>
                    </div>
                    {MOCK_COLLABORATIONS.map(collab => (
                        <div key={collab.id} className={styles.projectItem}>
                            <div className={styles.projectHeader}>
                                <div style={{ flex: 1 }}>
                                    <h3 className={styles.projectTitle}>{collab.title}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <Badge variant="category">{collab.role}</Badge>
                                    </div>
                                    <div className={styles.projectMeta}>
                                        <div className={styles.metaItem}>
                                            <GitFork size={14} />
                                            <span>{collab.commits} commits</span>
                                        </div>
                                        <div className={styles.metaItem}>
                                            <Activity size={14} />
                                            <span>Last commit {collab.lastCommit}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Repository Tab */}
            {activeTab === 'repository' && (
                <div>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Code Repository Browser</h2>
                        <p style={{ color: 'var(--color-medium-gray)', fontSize: '0.875rem' }}>
                            Browse and manage your project files
                        </p>
                    </div>
                    <div className={styles.repoContainer}>
                        <div className={styles.fileTree}>
                            {renderFileTree(MOCK_FILE_TREE)}
                        </div>
                        <div className={styles.codeViewer}>
                            <div className={styles.codeHeader}>
                                <span className={styles.fileName}>{selectedFile}</span>
                                <Badge variant="category">TypeScript</Badge>
                            </div>
                            <div className={styles.codeContent}>
                                {MOCK_CODE.split('\n').map((line, i) => (
                                    <div key={i}>
                                        <span className={styles.lineNumber}>{i + 1}</span>
                                        {line}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
