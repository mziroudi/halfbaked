import React from 'react';
import styles from './page.module.css';
import ProjectCard from '@/components/ProjectCard';

// Enhanced dummy data with more Envato-like details
const PROJECTS = [
    { id: 1, title: 'E-commerce Dashboard Starter Kit', seller: 'Alex Martinez', price: '$49', category: 'Web App', color: '#e0f7fa', views: 2541, likes: 189, downloads: 94, completion: 80 },
    { id: 2, title: 'Fitness Tracker Mobile UI Design', seller: 'Sarah Chen', price: '$29', category: 'Design', color: '#fce4ec', views: 1823, likes: 156, downloads: 67, completion: 65 },
    { id: 3, title: 'Social Media Automation Bot', seller: 'Marcus Johnson', price: '$89', category: 'Script', color: '#e8f5e9', views: 3104, likes: 234, downloads: 145, completion: 75 },
    { id: 4, title: 'React Native Chat Application', seller: 'Priya Patel', price: '$120', category: 'Mobile', color: '#fff3e0', views: 4892, likes: 401, downloads: 203, completion: 85 },
    { id: 5, title: 'SaaS Landing Page Template Pro', seller: 'David Wilson', price: '$35', category: 'Web App', color: '#f3e5f5', views: 1654, likes: 98, downloads: 54, completion: 90 },
    { id: 6, title: 'Cryptocurrency Portfolio Tracker', seller: 'Emma Thompson', price: '$65', category: 'Web App', color: '#e1bee7', views: 2987, likes: 267, downloads: 134, completion: 70 },
    { id: 7, title: 'Food Delivery App UI Kit', seller: 'James Kim', price: '$45', category: 'Design', color: '#ffe0b2', views: 2145, likes: 178, downloads: 89, completion: 60 },
    { id: 8, title: 'Python Web Scraper Bundle', seller: 'Olivia Brown', price: '$55', category: 'Script', color: '#cfd8dc', views: 1876, likes: 142, downloads: 76, completion: 55 },
    { id: 9, title: 'Admin Dashboard Template Vue.js', seller: 'Lucas Garcia', price: '$79', category: 'Web App', color: '#c5e1a5', views: 3421, likes: 298, downloads: 167, completion: 82 },
    { id: 10, title: 'Portfolio Website Builder', seller: 'Sophia Lee', price: '$42', category: 'Web App', color: '#ffccbc', views: 2234, likes: 189, downloads: 92, completion: 78 },
    { id: 11, title: 'iOS Weather App SwiftUI', seller: 'Noah Anderson', price: '$68', category: 'Mobile', color: '#b3e5fc', views: 1967, likes: 145, downloads: 71, completion: 68 },
    { id: 12, title: 'Email Marketing Tool MVP', seller: 'Isabella White', price: '$95', category: 'Web App', color: '#f8bbd0', views: 2678, likes: 213, downloads: 108, completion: 72 },
];

export default function Marketplace() {
    return (
        <div className={styles.container}>
            {/* Sidebar Filters */}
            <aside className={styles.sidebar}>
                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Categories</h3>
                    <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} defaultChecked /> Web Apps
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> Mobile Apps
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> Design Assets
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> Scripts & Tools
                        </label>
                    </div>
                </div>

                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Completion Level</h3>
                    <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> 50-60% Complete
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> 60-75% Complete
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> 75%+ Complete
                        </label>
                    </div>
                </div>

                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Price Range</h3>
                    <input type="range" min="0" max="500" defaultValue="250" className={styles.rangeSlider} />
                    <div className={styles.rangeLabels}>
                        <span>$0</span>
                        <span>$500+</span>
                    </div>
                </div>

                <div className={styles.filterSection}>
                    <h3 className={styles.filterTitle}>Project Type</h3>
                    <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> For Sale
                        </label>
                        <label className={styles.checkboxLabel}>
                            <input type="checkbox" className={styles.checkbox} /> Open Collab
                        </label>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <div className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Browse Projects</h1>
                        <p className={styles.subtitle}>{PROJECTS.length} half-baked projects ready for you</p>
                    </div>
                    <select className={styles.sortSelect}>
                        <option>Best Selling</option>
                        <option>Newest First</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Most Popular</option>
                    </select>
                </div>

                <div className={styles.grid}>
                    {PROJECTS.map((project) => (
                        <ProjectCard
                            key={project.id}
                            id={project.id}
                            title={project.title}
                            seller={project.seller}
                            price={project.price}
                            category={project.category}
                            imageColor={project.color}
                            views={project.views}
                            likes={project.likes}
                            downloads={project.downloads}
                            completion={project.completion}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}
