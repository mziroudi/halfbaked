import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.content}`}>
                <div className={styles.brand}>
                    <h3>Half Baked</h3>
                    <p>Transforming abandoned projects from digital dust into valuable assets. The marketplace for unfinished work.</p>
                </div>
                <div className={styles.links}>
                    <div className={styles.column}>
                        <h4>Marketplace</h4>
                        <Link href="/projects">Browse Projects</Link>
                        <Link href="/upload">Start Selling</Link>
                        <Link href="/how-it-works">How It Works</Link>
                    </div>
                    <div className={styles.column}>
                        <h4>Company</h4>
                        <Link href="/about">About Us</Link>
                        <Link href="/terms">Terms of Service</Link>
                        <Link href="/privacy">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
