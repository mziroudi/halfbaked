import Link from 'next/link';
import { Search } from 'lucide-react';
import styles from './Header.module.css';
import Input from './Input';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link href="/" className={styles.logo}>
          Half Baked
        </Link>

        <div className={styles.search}>
          <div style={{ position: 'relative' }}>
            <Input placeholder="Search projects..." style={{ paddingRight: '2.5rem' }} />
            <Search size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-medium-gray)' }} />
          </div>
        </div>

        <nav className={styles.links}>
          <Link href="/projects" className={styles.link}>Browse Projects</Link>
          <Link href="/collaborate" className={styles.link}>Collaborate</Link>
          <Link href="/upload" className={styles.link}>Start Selling</Link>
          <Link href="/dashboard" className={styles.link}>Dashboard</Link>
        </nav>
      </div>
    </header>
  );
}
