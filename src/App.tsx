import React from 'react';
import { Leaf, Heart, Zap, Truck, CheckCircle } from 'lucide-react';

// Types
interface NavLink {
  name: string;
  href: string;
}

interface Feature {
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface ServiceItem {
  category: string;
  items: string[];
}

interface Area {
  name: string;
  description: string;
}

// Data
const navLinks: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'What We Do', href: '#services' },
  { name: 'How It Works', href: '#process' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Service Areas', href: '#areas' },
  { name: 'Contact', href: '#contact' },
];

const features: Feature[] = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Recycling',
    description:
      'We help you send your scrap to proper recycling units instead of dumping it in landfills, keeping your area cleaner and greener.',
  },
  {
    icon: Truck,
    title: 'Doorstep Pickup',
    description:
      'No need to carry heavy scrap. We come to your location, weigh the material in front of you, and pay on the spot.',
  },
  {
    icon: CheckCircle,
    title: 'Transparent Weighing & Payment',
    description:
      'Digital weighing machine and fair, market-based pricing. You always see weight and rate clearly before payment.',
  },
  {
    icon: Zap,
    title: 'Quick Response',
    description:
      'Book a pickup in a few taps via WhatsApp. We confirm your slot and visit within the promised time window whenever possible.',
  },
  {
    icon: Heart,
    title: 'Trust & Long-Term Relationships',
    description:
      'Your trust is our main asset. Many customers have been selling scrap to us for years because of consistent behavior and honesty.',
  },
];

const steps: Step[] = [
  {
    number: '01',
    title: 'Send a WhatsApp Message',
    description:
      'Click the “Book Pickup on WhatsApp” button, mention your name, area, and what scrap you have (approx. quantity if possible).',
  },
  {
    number: '02',
    title: 'Confirm Time Slot',
    description:
      'We reply with available time slots between 8:00 AM and 9:00 PM. You confirm the best time for you.',
  },
  {
    number: '03',
    title: 'Doorstep Visit & Weighing',
    description:
      'Our person visits your location, checks the scrap, weighs it in front of you using a digital machine, and tells you the rate.',
  },
  {
    number: '04',
    title: 'Instant Payment & Clean-Up',
    description:
      'You receive payment in cash/UPI immediately. We load and take away the scrap, leaving your place clean and clutter-free.',
  },
];

const serviceItems: ServiceItem[] = [
  {
    category: 'Metals',
    items: ['Iron scrap', 'Steel scrap', 'Aluminum', 'Copper wires', 'Old grills & gates', 'Old rods & sheets'],
  },
  {
    category: 'Household Scrap',
    items: ['Old newspapers & books', 'Magazines', 'Cartons & boxes', 'Plastic bottles & containers'],
  },
  {
    category: 'Appliances & Electronics',
    items: [
      'Old fans',
      'Mixers & grinders',
      'Washing machines',
      'Coolers',
      'TVs (depending on condition)',
      'Small electronics & wires',
    ],
  },
  {
    category: 'Office & Commercial',
    items: [
      'Bulk paper scrap',
      'File scrap',
      'Broken chairs & furniture',
      'Iron racks',
      'Shop shutter scrap',
      'Construction scrap (within limit)',
    ],
  },
];

const areas: Area[] = [
  { name: 'Your Locality 1', description: 'Residential areas, apartments, and independent houses.' },
  { name: 'Your Locality 2', description: 'Shops, small offices, and commercial complexes.' },
  { name: 'Nearby Industrial / Market Area', description: 'Small godowns, workshops, and units (as per agreement).' },
];

// Replace this with your uncle’s WhatsApp number
const WHATSAPP_NUMBER = '919014750626'; // Example: '919876543210'
const WHATSAPP_PRE_FILLED_TEXT =
  'Hi, I want to book a scrap pickup. Please check and confirm a time slot.';

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_PRE_FILLED_TEXT,
)}`;

const App: React.FC = () => {
  return (
    <>
      {/* Inject custom styles */}
      <style>{cssStyles}</style>

      <div className="app-root">
        {/* Background gradient */}
        <div className="bg-gradient" />

        <div className="page-wrapper">
          {/* Navbar */}
          <header className="navbar-container">
            <div className="navbar">
              <div className="logo">
                <div className="logo-icon">
                  <Leaf className="logo-icon-svg" />
                </div>
                <div className="logo-text">
                  <div className="logo-title">Lakshith Enterprise</div>
                  <div className="logo-subtitle">Scrap & Recycling · Mallapur, Hyderabad</div>

                </div>
              </div>

              <nav className="nav-links">
                {navLinks.map((link) => (
                  <a key={link.name} href={link.href} className="nav-link">
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="nav-cta">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Book Pickup on WhatsApp
                </a>
              </div>
            </div>
          </header>

          {/* Main content */}
          <main>
            {/* Hero */}
            <section id="home" className="section hero-section">
              <div className="hero-grid">
                <div className="hero-left">
                  <div className="hero-badge">
                    <span className="hero-badge-dot" />
                    Trusted local scrap buyer & recycler
                  </div>

                  <h1 className="hero-title">
                    Turn your scrap into
                    <span className="hero-highlight"> instant cash</span> and a cleaner space.
                  </h1>

                  <p className="hero-text">
                    We buy metal, paper, plastic, and household scrap from homes, shops, and small businesses.
                    Doorstep pickup, transparent weighing, and fair rates — all in one simple WhatsApp message.
                  </p>

                  <div className="hero-actions">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                      Book Pickup on WhatsApp
                    </a>
                    <a href="#services" className="btn-ghost">
                      See What We Buy
                    </a>
                  </div>

                  <div className="hero-meta">
                    <div className="meta-item">
                      <div className="meta-label">Working hours</div>
                      <div className="meta-value">Every day, 8:00 AM – 9:00 PM</div>
                    </div>
                    <div className="meta-divider" />
                    <div className="meta-item">
                      <div className="meta-label">Pickup options</div>
                      <div className="meta-value">Home / Shop / Apartment parking</div>
                    </div>
                  </div>
                </div>

                <div className="hero-right">
                  <div className="hero-card">
                    <div className="hero-card-header">
                      <div>
                        <div className="hero-card-title">Today’s scrap can clean tomorrow’s city.</div>
                        <div className="hero-card-subtitle">
                          Sell scrap regularly, free up space, and support recycling.
                        </div>
                      </div>
                    </div>

                    <div className="hero-card-grid">
                      <div className="hero-card-block">
                        <div className="hero-card-label">We buy</div>
                        <div className="hero-card-tags">
                          <span className="tag">Iron & Steel</span>
                          <span className="tag">Aluminum</span>
                          <span className="tag">Newspaper</span>
                          <span className="tag">Plastic</span>
                          <span className="tag">Old Appliances</span>
                        </div>
                      </div>

                      <div className="hero-card-block">
                        <div className="hero-card-label">Service type</div>
                        <div className="hero-card-points">
                          <span>• Doorstep pickup</span>
                          <span>• Digital weighing</span>
                          <span>• Instant cash/UPI</span>
                        </div>
                      </div>

                      <div className="hero-card-block">
                        <div className="hero-card-label">Typical customers</div>
                        <div className="hero-card-points">
                          <span>• Households & flats</span>
                          <span>• Small shops & offices</span>
                          <span>• Tuition centers & hostels</span>
                        </div>
                      </div>
                    </div>

                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hero-card-cta">
                      <span>Send WhatsApp message now</span>
                      <span className="hero-card-cta-sub">Share your location & scrap type</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* What we do */}
            <section id="services" className="section">
              <div className="section-header">
                <h2 className="section-title">What we do</h2>
                <p className="section-subtitle">
                  We collect scrap from your doorstep and ensure it reaches proper recycling channels,
                  so you earn money while helping the environment.
                </p>
              </div>

              <div className="cards-grid">
                {serviceItems.map((group) => (
                  <div key={group.category} className="card">
                    <div className="card-header">
                      <h3 className="card-title">{group.category}</h3>
                    </div>
                    <ul className="card-list">
                      {group.items.map((item) => (
                        <li key={item} className="card-list-item">
                          <span className="card-bullet" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* How it works */}
            <section id="process" className="section section-muted">
              <div className="section-header">
                <h2 className="section-title">How the pickup process works</h2>
                <p className="section-subtitle">
                  Simple 4-step process designed to save your time and avoid confusion.
                  Perfect for busy families, shop owners, and offices.
                </p>
              </div>

              <div className="steps-grid">
                {steps.map((step) => (
                  <div key={step.number} className="step-card">
                    <div className="step-number">{step.number}</div>
                    <div className="step-content">
                      <h3 className="step-title">{step.title}</h3>
                      <p className="step-description">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Why choose us */}
            <section id="why-us" className="section">
              <div className="section-header">
                <h2 className="section-title">Why regular customers prefer us</h2>
                <p className="section-subtitle">
                  Scrap selling should not feel like a fight every time about weight and price.
                  We focus on clarity, respect, and long-term trust.
                </p>
              </div>

              <div className="cards-grid">
                {features.map((feature) => (
                  <div key={feature.title} className="card feature-card">
                    <div className="feature-icon-wrapper">
                      <feature.icon className="feature-icon" />
                    </div>
                    <h3 className="card-title">{feature.title}</h3>
                    <p className="card-text">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Service areas */}
            <section id="areas" className="section section-muted">
              <div className="section-header">
                <h2 className="section-title">Service areas</h2>
                <p className="section-subtitle">
                  We mainly serve nearby localities around the shop. For bulk scrap or special requests,
                  you can still message us on WhatsApp.
                </p>
              </div>

              <div className="areas-grid">
                {areas.map((area) => (
                  <div key={area.name} className="area-card">
                    <div className="area-name">{area.name}</div>
                    <div className="area-description">{area.description}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact / footer CTA */}
            <section id="contact" className="section">
              <div className="contact-grid">
                <div className="contact-left">
                  <h2 className="section-title">Ready to clear your scrap?</h2>
                  <p className="section-subtitle">
                    Send us a WhatsApp message with your location and a photo of the scrap if possible.
                    We will reply with the next available slot.
                  </p>

                  <div className="contact-items">
                    <div className="contact-item">
                      <div className="contact-label">WhatsApp / Call</div>
                      <div className="contact-value">
                        {/* Replace with actual phone number */}
                        +91-9014750626
                      </div>
                    </div>

                    <div className="contact-item">
                      <div className="contact-label">Shop Timings</div>
                      <div className="contact-value">8:00 AM to 9:00 PM, all days</div>
                    </div>

                    <div className="contact-item">
  <div className="contact-label">Shop Address</div>
  <div className="contact-value">
    Lakshith Enterprise,
    <br />
    Annapurna Colony,
    <br />
    Near May Flower Park Apartments,
    <br />
    Mallapur, Hyderabad – 500076
  </div>
</div>
                  </div>

                  <div className="contact-actions">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                      Book pickup on WhatsApp
                    </a>
                    <a href="tel:+91XXXXXXXXXX" className="btn-ghost">
                      Call directly
                    </a>
                  </div>
                </div>

                <div className="contact-right">
                  <div className="contact-note-card">
                    <h3 className="contact-note-title">Before you message</h3>
                    <ul className="contact-note-list">
                      <li>Tell us your name and exact location (Google Maps link helps).</li>
                      <li>Mention what scrap you have (iron, newspaper, plastic, appliances, etc.).</li>
                      <li>If it is a bulk or shop/office clearance, mention that clearly.</li>
                      <li>We try our best to match your preferred timing on the same day or next day.</li>
                    </ul>

                    <p className="contact-note-footer">
                      Even if the scrap is small, do not hesitate to message.
                      Regular small scrap from homes is also welcome.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="footer">
            <div className="footer-content">
              <div className="footer-left">
                <span className="footer-brand">Lakshith Enterprise</span>
                <span className="footer-separator">•</span>
                <span className="footer-text">Helping your home stay clean and clutter-free.</span>
              </div>
              <div className="footer-right">
                <span className="footer-text">Open daily · 8:00 AM – 9:00 PM</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

// Custom CSS injected into the page
const cssStyles = `
  :root {
    --color-bg: #020617;
    --color-bg-soft: #020617;
    --color-surface: rgba(15, 23, 42, 0.9);
    --color-surface-soft: rgba(15, 23, 42, 0.7);
    --color-border: rgba(148, 163, 184, 0.3);
    --color-border-soft: rgba(148, 163, 184, 0.25);

    --color-primary: #22c55e;
    --color-primary-soft: rgba(34, 197, 94, 0.15);
    --color-primary-strong: #16a34a;

    --color-text-main: #e5e7eb;
    --color-text-soft: #9ca3af;
    --color-text-muted: #6b7280;
    --color-text-strong: #f9fafb;

    --shadow-soft: 0 18px 60px rgba(15, 23, 42, 0.9);
    --radius-xl: 1.75rem;
    --radius-lg: 1.25rem;
    --radius-md: 0.9rem;

    --section-max-width: 1120px;
    --section-padding-x: 1.5rem;
    --section-padding-y: 4.5rem;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text",
      "Segoe UI", sans-serif;
    background: radial-gradient(circle at top left, #0f172a, #020617);
    color: var(--color-text-main);
    -webkit-font-smoothing: antialiased;
  }

  html {
    scroll-behavior: smooth;
  }

  .app-root {
    min-height: 100vh;
    background: radial-gradient(circle at top left, #0b1120, #020617);
    color: var(--color-text-main);
    position: relative;
    overflow-x: hidden;
  }

  .bg-gradient {
    position: fixed;
    inset: 0;
    background:
      radial-gradient(circle at top left, rgba(34, 197, 94, 0.15), transparent 60%),
      radial-gradient(circle at top right, rgba(56, 189, 248, 0.18), transparent 60%),
      radial-gradient(circle at bottom, rgba(34, 197, 94, 0.1), transparent 60%);
    z-index: -1;
    opacity: 0.85;
  }

  .page-wrapper {
    max-width: 1180px;
    margin: 0 auto;
    padding: 1.5rem 1rem 5rem;
  }

  .navbar-container {
    position: sticky;
    top: 0;
    z-index: 50;
    padding-bottom: 1.25rem;
    backdrop-filter: blur(24px);
  }

  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    padding: 0.75rem 1.25rem;
    border-radius: 999px;
    background: linear-gradient(
      120deg,
      rgba(15, 23, 42, 0.9),
      rgba(15, 23, 42, 0.96)
    );
    border: 1px solid rgba(148, 163, 184, 0.35);
    box-shadow:
      0 22px 60px rgba(15, 23, 42, 0.95),
      0 0 0 1px rgba(248, 250, 252, 0.05);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .logo-icon {
    width: 2.15rem;
    height: 2.15rem;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 20% 0%, #22c55e, #16a34a);
    
  }

  .logo-icon-svg {
    width: 1.3rem;
    height: 1.3rem;
    color: white;
  }

  .logo-text {
    display: flex;
    flex-direction: column;
  }

  .logo-title {
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--color-text-strong);
  }

  .logo-subtitle {
    font-size: 0.75rem;
    color: var(--color-text-muted);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 0.84rem;
  }

  .nav-link {
    position: relative;
    color: var(--color-text-soft);
    text-decoration: none;
    padding: 0.35rem 0.6rem;
    border-radius: 999px;
    transition:
      color 0.18s ease,
      background 0.18s ease;
  }

  .nav-link:hover {
    color: var(--color-text-strong);
    background: rgba(148, 163, 184, 0.15);
  }

  .nav-cta {
    display: flex;
    align-items: center;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    padding: 0.55rem 1.1rem;
    background: linear-gradient(135deg, #22c55e, #16a34a);
    color: #0b1120;
    font-size: 0.82rem;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid rgba(21, 128, 61, 0.9);
    
    transition:
      transform 0.16s ease,
      box-shadow 0.16s ease,
      filter 0.16s ease;
    white-space: nowrap;
  }

  .btn-primary:hover {
    transform: translateY(-1px);
    filter: brightness(1.03);
    box-shadow:
      0 18px 55px rgba(22, 163, 74, 0.75),
      0 0 0 1px rgba(248, 250, 252, 0.18);
  }

  .btn-large {
    padding: 0.8rem 1.7rem;
    font-size: 0.9rem;
  }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    padding: 0.75rem 1.35rem;
    border: 1px solid rgba(148, 163, 184, 0.4);
    background: rgba(15, 23, 42, 0.7);
    color: var(--color-text-main);
    font-size: 0.85rem;
    font-weight: 500;
    text-decoration: none;
    transition:
      background 0.18s ease,
      border-color 0.18s ease,
      transform 0.16s ease;
  }

  .btn-ghost:hover {
    background: rgba(30, 64, 175, 0.55);
    border-color: rgba(129, 140, 248, 0.7);
    transform: translateY(-1px);
  }

  .section {
    max-width: var(--section-max-width);
    margin: 0 auto;
    padding: var(--section-padding-y) var(--section-padding-x);
  }

  .section-muted {
    background: linear-gradient(
      135deg,
      rgba(15, 23, 42, 0.94),
      rgba(15, 23, 42, 0.98)
    );
    border-radius: var(--radius-xl);
    border: 1px solid rgba(148, 163, 184, 0.35);
    box-shadow: 0 24px 70px rgba(15, 23, 42, 0.95);
  }

  .section-header {
    max-width: 720px;
    margin: 0 auto 2.75rem;
    text-align: center;
  }

  .section-title {
    font-size: 1.85rem;
    letter-spacing: 0.02em;
    margin-bottom: 0.6rem;
    color: var(--color-text-strong);
  }

  .section-subtitle {
    font-size: 0.95rem;
    color: var(--color-text-soft);
    line-height: 1.6;
  }

  .hero-section {
    padding-top: 2.8rem;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.1fr);
    gap: 2.6rem;
    align-items: stretch;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
    font-size: 0.75rem;
    color: var(--color-text-soft);
    border: 1px solid rgba(148, 163, 184, 0.45);
    background: radial-gradient(circle at top left, rgba(34, 197, 94, 0.45), rgba(15, 23, 42, 0.9));
  }

  .hero-badge-dot {
    width: 0.38rem;
    height: 0.38rem;
    border-radius: 999px;
    background: #22c55e;
    box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.35);
  }

  .hero-title {
    font-size: 2.4rem;
    line-height: 1.12;
    letter-spacing: 0.02em;
    margin: 0;
    color: var(--color-text-strong);
  }

  .hero-highlight {
    color: #22c55e;
  }

  .hero-text {
    font-size: 0.95rem;
    color: var(--color-text-soft);
    line-height: 1.7;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }

  .hero-meta {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0.75rem 1rem;
    border-radius: 999px;
    border: 1px solid rgba(148, 163, 184, 0.4);
    background: radial-gradient(circle at left, rgba(34, 197, 94, 0.12), rgba(15, 23, 42, 0.9));
  }

  .meta-item {
    display: flex;
    flex-direction: column;
  }

  .meta-label {
    font-size: 0.75rem;
    color: var(--color-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .meta-value {
    font-size: 0.88rem;
    color: var(--color-text-main);
    font-weight: 500;
  }

  .meta-divider {
    width: 1px;
    height: 2.2rem;
    background: rgba(148, 163, 184, 0.4);
  }

  .hero-right {
    display: flex;
    align-items: stretch;
  }

  .hero-card {
    flex: 1;
    border-radius: var(--radius-xl);
    background: radial-gradient(circle at top left, rgba(34, 197, 94, 0.2), rgba(15, 23, 42, 0.98));
    border: 1px solid rgba(148, 163, 184, 0.45);
    box-shadow: var(--shadow-soft);
    padding: 1.6rem 1.5rem 1.4rem;
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
  }

  .hero-card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .hero-card-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-strong);
    margin-bottom: 0.25rem;
  }

  .hero-card-subtitle {
    font-size: 0.85rem;
    color: var(--color-text-soft);
  }

  .hero-card-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.9rem;
  }

  .hero-card-block {
    border-radius: 1rem;
    border: 1px solid rgba(148, 163, 184, 0.4);
    background: rgba(15, 23, 42, 0.8);
    padding: 0.75rem 0.8rem;
  }

  .hero-card-label {
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--color-text-muted);
    margin-bottom: 0.35rem;
  }

  .hero-card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tag {
    font-size: 0.75rem;
    padding: 0.28rem 0.6rem;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(148, 163, 184, 0.5);
  }

  .hero-card-points {
    display: flex;
    flex-direction: column;
    gap: 0.12rem;
    font-size: 0.82rem;
    color: var(--color-text-soft);
  }

  .hero-card-cta {
    margin-top: 0.4rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-decoration: none;
    border-radius: 1rem;
    padding: 0.8rem 0.9rem;
    background: radial-gradient(circle at left, rgba(34, 197, 94, 0.22), rgba(15, 23, 42, 0.95));
    border: 1px solid rgba(34, 197, 94, 0.75);
    color: var(--color-text-strong);
    font-size: 0.9rem;
    font-weight: 500;
    transition:
      transform 0.15s ease,
      box-shadow 0.15s ease;
  }

  .hero-card-cta-sub {
    font-size: 0.78rem;
    color: var(--color-text-soft);
    margin-top: 0.15rem;
  }

  .hero-card-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 18px 50px rgba(22, 163, 74, 0.7);
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .card {
    border-radius: var(--radius-lg);
    border: 1px solid rgba(148, 163, 184, 0.35);
    background: linear-gradient(
      135deg,
      rgba(15, 23, 42, 0.93),
      rgba(15, 23, 42, 0.98)
    );
    padding: 1.1rem 1.1rem 1rem;
    box-shadow: 0 18px 55px rgba(15, 23, 42, 0.95);
  }

  .card-header {
    margin-bottom: 0.65rem;
  }

  .card-title {
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-text-strong);
  }

  .card-text {
    font-size: 0.88rem;
    color: var(--color-text-soft);
    line-height: 1.6;
  }

  .card-list {
    list-style: none;
    padding: 0;
    margin: 0.3rem 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.85rem;
  }

  .card-list-item {
    display: flex;
    align-items: flex-start;
    gap: 0.4rem;
    color: var(--color-text-soft);
  }

  .card-bullet {
    width: 0.3rem;
    height: 0.3rem;
    margin-top: 0.35rem;
    border-radius: 999px;
    background: #22c55e;
  }

  .feature-card {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .feature-icon-wrapper {
    width: 2.1rem;
    height: 2.1rem;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(34, 197, 94, 0.15);
    border: 1px solid rgba(34, 197, 94, 0.6);
  }

  .feature-icon {
    width: 1.2rem;
    height: 1.2rem;
    color: #22c55e;
  }

  .steps-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.2rem;
  }

  .step-card {
    border-radius: var(--radius-lg);
    border: 1px solid rgba(148, 163, 184, 0.3);
    background: rgba(15, 23, 42, 0.96);
    padding: 0.9rem 0.9rem 0.85rem;
    display: flex;
    gap: 0.7rem;
  }

  .step-number {
    font-size: 0.78rem;
    font-weight: 600;
    color: #22c55e;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    padding-top: 0.2rem;
  }

  .step-title {
    font-size: 0.95rem;
    margin: 0 0 0.2rem;
    color: var(--color-text-strong);
  }

  .step-description {
    font-size: 0.84rem;
    color: var(--color-text-soft);
    line-height: 1.6;
  }

  .areas-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.2rem;
  }

  .area-card {
    border-radius: var(--radius-md);
    border: 1px solid rgba(148, 163, 184, 0.3);
    background: rgba(15, 23, 42, 0.96);
    padding: 0.8rem 0.9rem;
  }

  .area-name {
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 0.2rem;
    color: var(--color-text-strong);
  }

  .area-description {
    font-size: 0.85rem;
    color: var(--color-text-soft);
  }

  .contact-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 1.8rem;
    padding: 1.5rem 1.4rem;
    border-radius: var(--radius-xl);
    border: 1px solid rgba(148, 163, 184, 0.4);
    background: radial-gradient(circle at left, rgba(34, 197, 94, 0.14), rgba(15, 23, 42, 0.96));
    box-shadow: 0 22px 60px rgba(15, 23, 42, 0.95);
  }

  .contact-left {
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
  }

  .contact-items {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .contact-item {
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .contact-label {
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-text-muted);
  }

  .contact-value {
    font-size: 0.9rem;
    color: var(--color-text-main);
  }

  .contact-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }

  .contact-right {
    display: flex;
  }

  .contact-note-card {
    border-radius: var(--radius-lg);
    border: 1px dashed rgba(148, 163, 184, 0.55);
    background: rgba(15, 23, 42, 0.96);
    padding: 1rem 0.9rem 0.9rem;
  }

  .contact-note-title {
    font-size: 0.95rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
    color: var(--color-text-strong);
  }

  .contact-note-list {
    margin: 0 0 0.5rem;
    padding-left: 1rem;
    font-size: 0.85rem;
    color: var(--color-text-soft);
  }

  .contact-note-footer {
    font-size: 0.82rem;
    color: var(--color-text-muted);
  }

  .footer {
    padding-top: 2.5rem;
  }

  .footer-content {
    border-top: 1px solid rgba(148, 163, 184, 0.4);
    padding-top: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  .footer-left {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    flex-wrap: wrap;
  }

  .footer-right {
    display: flex;
    align-items: center;
  }

  .footer-brand {
    color: var(--color-text-main);
    font-weight: 500;
  }

  .footer-separator {
    opacity: 0.5;
  }

  @media (max-width: 960px) {
    .navbar {
      border-radius: 1.2rem;
      flex-wrap: wrap;
    }

    .nav-links {
      display: none;
    }

    .hero-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .hero-section {
      padding-top: 2rem;
    }

    .cards-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .steps-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .areas-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .contact-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 640px) {
  .page-wrapper {
    padding-inline: 0.6rem;
  }

  .navbar {
    padding-inline: 0.75rem;
  }

  .hero-title {
    font-size: 1.9rem;
  }

  /* Make the working-hours pill look clean on mobile */
  .hero-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-radius: 1.2rem;
  }

  .meta-divider {
    display: none;
  }

  .steps-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .areas-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .section {
    padding-inline: 1.1rem;
  }
}
  

`;

export default App;
