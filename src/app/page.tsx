import Link from "next/link";
import { Upload, Search, Sprout, Code, Palette, Layout, GitFork, Users } from "lucide-react";
import styles from "./page.module.css";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Badge from "@/components/Badge";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Don't Let Your<br />
            <span style={{ color: 'var(--color-primary)' }}>Half-Baked</span><br />
            Projects Go to Waste.
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '500px', lineHeight: '1.6' }}>
            The marketplace for unfinished code, designs, and ideas. Turn your abandoned repos into revenue or collaborate with the community.
          </p>
          <div className={styles.heroActions}>
            <Button href="/projects" variant="primary">Browse Projects</Button>
            <Button href="/collaborate" variant="secondary">Join Collaborations</Button>
          </div>
        </div>
        <div className={styles.heroVisual}>
          {/* Placeholder for collage */}
          <div style={{ position: 'absolute', top: '20%', left: '10%', transform: 'rotate(-5deg)', zIndex: 2, width: '250px' }}>
            <Card>
              <div style={{ height: '120px', background: '#eee' }}></div>
              <div style={{ padding: '1rem' }}>
                <div style={{ height: '10px', width: '80%', background: '#ddd', marginBottom: '8px' }}></div>
                <div style={{ height: '10px', width: '60%', background: '#ddd' }}></div>
              </div>
            </Card>
          </div>
          <div style={{ position: 'absolute', top: '40%', right: '10%', transform: 'rotate(5deg)', zIndex: 1, width: '250px' }}>
            <Card>
              <div style={{ height: '120px', background: '#ccc' }}></div>
              <div style={{ padding: '1rem' }}>
                <div style={{ height: '10px', width: '80%', background: '#bbb', marginBottom: '8px' }}></div>
                <div style={{ height: '10px', width: '60%', background: '#bbb' }}></div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <div className={styles.socialProof}>
        <div className={`container ${styles.proofList}`}>
          <span>1,000+ Projects Rescued</span>
          <span>|</span>
          <span>$50k+ Paid to Creators</span>
          <span>|</span>
          <span>500+ Active Developers</span>
        </div>
      </div>

      {/* Featured Projects */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Not-So-Finished Favorites</h2>
          <p>Hand-picked projects with massive potential.</p>
        </div>
        <div className={styles.grid}>
          {[1, 2, 3].map((i) => (
            <ProjectCard
              key={i}
              id={i}
              title={`Project Alpha ${i}`}
              seller="DevMaster"
              price="$49"
              category="React"
              isFeatured={i === 1}
              views={2400 + i * 100}
              likes={180 + i * 20}
              downloads={90 + i * 10}
              completion={75 + i * 5}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Button href="/projects" variant="secondary">View All Projects</Button>
        </div>
      </section>

      {/* Open Source Collaboration Section - NEW */}
      <section className={styles.section} style={{ backgroundColor: '#F7F5F0' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <GitFork size={40} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '1rem', color: 'var(--color-secondary)' }} />
              Community Collaborations
            </h2>
            <p>Join forces with other developers to finish ambitious projects together.</p>
          </div>
          <div className={styles.collabGrid}>
            <Card style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <Users size={32} style={{ color: 'var(--color-primary)' }} />
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Open Source Projects</h3>
                  <p style={{ margin: '0.5rem 0 0 0', color: 'var(--color-medium-gray)' }}>Free to fork, modify, and contribute</p>
                </div>
              </div>
              <p style={{ lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Browse projects where creators are actively seeking contributors. No purchase required—just bring your skills and passion.
              </p>
              <Button href="/collaborate" variant="primary">Explore Collaborations</Button>
            </Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Card style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Code size={28} style={{ color: '#81B29A' }} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem' }}>42 Active Projects</h4>
                  <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--color-medium-gray)' }}>Looking for contributors</p>
                </div>
              </Card>
              <Card style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: '#e0f7fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users size={28} style={{ color: '#3DDAB4' }} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem' }}>230+ Developers</h4>
                  <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--color-medium-gray)' }}>Actively collaborating</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.section} style={{ backgroundColor: 'var(--color-off-white)' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
          </div>
          <div className={styles.howItWorks}>
            <div>
              <div className={styles.stepIcon}>
                <Upload size={32} />
              </div>
              <h3>Upload Your Work</h3>
              <p>Package your unfinished code or designs. Add a description and set a price.</p>
            </div>
            <div>
              <div className={styles.stepIcon}>
                <Search size={32} />
              </div>
              <h3>Buyers Discover</h3>
              <p>Developers and entrepreneurs browse for a head start on their next big idea.</p>
            </div>
            <div>
              <div className={styles.stepIcon}>
                <Sprout size={32} />
              </div>
              <h3>Project Reborn</h3>
              <p>The project gets a new life, and you get paid for your initial effort.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Browse by Category</h2>
        </div>
        <div className={styles.categoryGrid}>
          <Link href="/projects?category=web">
            <div className={styles.categoryBlob}>
              <Layout size={40} />
              <h4>Web Apps</h4>
            </div>
          </Link>
          <Link href="/projects?category=mobile">
            <div className={styles.categoryBlob} style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }}>
              <Code size={40} />
              <h4>Mobile Apps</h4>
            </div>
          </Link>
          <Link href="/projects?category=design">
            <div className={styles.categoryBlob} style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}>
              <Palette size={40} />
              <h4>UI Kits</h4>
            </div>
          </Link>
          <Link href="/projects?category=saas">
            <div className={styles.categoryBlob} style={{ borderRadius: '50% 50% 20% 80% / 25% 80% 20% 75%' }}>
              <Sprout size={40} />
              <h4>SaaS Starters</h4>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
