import React, { useState, useEffect } from 'react';
import { Leaf,  Heart, Zap, Truck, CheckCircle } from 'lucide-react';

// --- TypeScript Interfaces ---

interface NavLink {
  name: string;
  href: string;
}

interface Feature {
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  color: string;
}

interface Product {
  name: string;
  description: string;
  imagePlaceholder: string;
  bgColor: string;
}

// --- Data ---

const navLinks: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'Plans & Pricing', href: '#products' }, // Renamed for subscription focus
  { name: 'Our Promise', href: '#promise' },
  { name: 'Contact', href: '#contact' },
];

// Updated features to align with the subscription, slicing, and delivery model
const features: Feature[] = [
  {
    icon: Leaf,
    title: 'Curated Daily Slices',
    description: 'Enjoy perfectly portioned fruit slices, curated from seasonal varieties for optimal convenience and taste.',
    color: 'var(--color-green-600)',
  },
  {
    icon: CheckCircle,
    title: 'Customization Guaranteed',
    description: 'Fully customize your daily mix, excluding any fruits you don\'t prefer, to ensure every box is perfect for you.',
    color: 'var(--color-emerald-600)',
  },
  {
    icon: Truck,
    title: '7 AM - 9 AM Doorstep Delivery',
    description: 'Your box of freshness arrives every morning between 7 AM and 9 AM, ready to fuel your day right on time.',
    color: 'var(--color-blue-600)',
  },
];

// Updated product categories to reflect subscription tiers/plans
const productCategories: Product[] = [
  { name: 'The Solo Starter', description: 'Weekly 5-day plan. Ideal for individuals seeking convenient, healthy breakfast slices.', imagePlaceholder: 'https://placehold.co/400x300/FACC15/000000?text=Weekly+Plan', bgColor: 'var(--color-yellow-50)' },
  { name: 'The Weekend Warrior', description: 'Weekly 2-day plan (Sat/Sun). Perfect for weekend health boosts or family brunch.', imagePlaceholder: 'https://placehold.co/400x300/F87171/000000?text=Weekend+Plan', bgColor: 'var(--color-red-50)' },
  { name: 'The Full Month Deluxe', description: 'The best value: 30 days of prepaid, custom-sliced freshness delivered daily.', imagePlaceholder: 'https://placehold.co/400x300/FCD34D/000000?text=Monthly+Plan', bgColor: 'var(--color-amber-50)' },
  //{ name: 'The Fiber Focus Mix', description: 'A specialized box emphasizing high-fiber fruits like apples, pears, and selected berries.', imagePlaceholder: 'https://placehold.co/400x300/FECACA/000000?text=Fiber+Focus', bgColor: 'var(--color-rose-50)' },
  //{ name: 'The Hydration Boost', description: 'Focused on high-water content fruits like watermelon, melon, and citrus for peak hydration.', imagePlaceholder: 'https://placehold.co/400x300/BBF7D0/000000?text=Hydration+Mix', bgColor: 'var(--color-teal-50)' },
  //{ name: 'The Energy Recharge', description: 'Fruit slices designed for pre- or post-workout—quick energy from bananas, grapes, and mangoes.', imagePlaceholder: 'https://placehold.co/400x300/BFDBFE/000000?text=Energy+Boost', bgColor: 'var(--color-sky-50)' },
  //{ name: 'Custom Mix Builder', description: 'Allows full, granular control over slice selection and quantity for the ultimate personalized box.', imagePlaceholder: 'https://placehold.co/400x300/D1D5DB/000000?text=Customize+Mix', bgColor: 'var(--color-gray-50)' },
  //{ name: 'Office Bulk Plan', description: 'Discounted plans tailored for businesses, covering 10+ employees with morning delivery.', imagePlaceholder: 'https://placehold.co/400x300/C7D2FE/000000?text=Office+Bulk', bgColor: 'var(--color-indigo-50)' },
  { name: 'Kids\' Snack Pack', description: 'Safe, easy-to-eat slices (mandarins, grapes, bananas) portioned perfectly for children.', imagePlaceholder: 'https://placehold.co/400x300/F0F9FF/000000?text=Kids+Snacks', bgColor: 'var(--color-blue-50)' },
];

// --- Components ---

interface PrebookButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    children: React.ReactNode;
    href: string;
    target?: string;
}

const PrebookButton: React.FC<PrebookButtonProps> = ({ children, href, target = '_self' }) => (
    <a
      href={href}
      className="prebook-button"
      target={target}
    >
      {children}
    </a>
);

const LoadingScreen: React.FC = () => (
    <div className="loading-screen">
      <div className="fruit-loader">
        {/* Using a custom class for styling the icon */}
        <Leaf className="fruit-leaf" />
        <div className="fruit-body"></div>
      </div>
      <p className="loading-text">Harvesting the freshest data...</p>
    </div>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // NOTE: This is the Google Form URL. Change this placeholder to your actual form link.
  const PREBOOK_FORM_URL: string = "https://wa.me/9398965934";

  // Simulate loading data
  useEffect(() => {
    // Wait 2 seconds to simulate network latency
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <>
        <style>{cssStyles}</style>
        <LoadingScreen />
      </>
    );
  }

  // Main App Content
  return (
    <div className="min-h-screen font-sans bg-white" id="home">
      <style>{cssStyles}</style>

      {/* Header/Navigation Bar */}
      <header className="sticky-header">
        <div className="container header-content">
          {/* Logo */}
          <div className="logo-container">
            <a href="#" className="logo-link">
              <Leaf className="logo-icon" />
              Swasthfruit
            </a>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="menu-button"
              aria-expanded={isMenuOpen}
              aria-controls="nav-menu"
            >
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Nav Links */}
          <nav id="nav-menu" className={`nav-links ${isMenuOpen ? 'nav-links-open' : 'nav-links-closed'}`}>
            {navLinks.map((link: NavLink) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link-item"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <PrebookButton href={PREBOOK_FORM_URL} target="_blank">Pre-Book Your Plan</PrebookButton>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="container hero-content-wrapper">
            {/* Text Content */}
            <div className="hero-text-content">
              <h1 className="hero-title">
                Your Daily <span className="text-green">Fruit Slices.</span> Customized. <span className="text-yellow">Prepaid.</span> Delivered.
              </h1>
              <p className="hero-subtitle">
                Swasthfruit is a prepaid subscription service delivering fresh, custom-sliced mixed fruit boxes to your door every morning between 7 AM and 9 AM.
              </p>
              <div className="hero-buttons">
                <PrebookButton href={PREBOOK_FORM_URL} target="_blank">Secure My Priority Plan</PrebookButton>
                <a href="#products" className="promise-link">
                  <Heart className="w-5 h-5 mr-2" /> Explore Plans & Pricing
                </a>
              </div>
            </div>

            {/* Catchy Slogan Box (Subscription Summary) */}
            <div className="hero-slogan-box">
              <Zap className="hero-slogan-icon" />
              <p className="hero-slogan-text-small">7 AM - 9 AM Delivery Window</p>
              <p className="hero-slogan-text-large">Subscription Convenience</p>
              <p className="hero-slogan-text-small">Prepaid Monthly Plans Available</p>
            </div>
          </div>
        </section>

        {/* Feature/Promise Section */}
        <section className="promise-section" id="promise">
          <div className="container">
            <h2 className="section-title">How Your Swasthfruit Subscription Works</h2>
            <p className="section-subtitle">We focus on freshness, customization, and reliability for your convenience.</p>

            <div className="feature-grid">
              {features.map((feature: Feature, index: number) => (
                <div key={index} className="feature-card">
                  <feature.icon className="feature-icon" style={{ color: feature.color }} strokeWidth={2.5} />
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Showcase Section (Plans) */}
        <section className="product-section" id="products">
          <div className="container">
            <h2 className="section-title">Choose Your Subscription Plan</h2>
            <p className="section-subtitle">Find the prepaid monthly or bulk plan that matches your convenience and preferences.</p>

            <div className="product-grid">
              {productCategories.map((product: Product, index: number) => (
                <div key={index} className="product-card" style={{ backgroundColor: product.bgColor }}>
                  <img
                    src={product.imagePlaceholder}
                    alt={product.name}
                    className="product-image"
                    onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { 
                        const target = e.target as HTMLImageElement;
                        target.onerror = null; 
                        target.src = "https://placehold.co/400x300/FACC15/000000?text=Plan+Box"; 
                    }}
                  />
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <a href={PREBOOK_FORM_URL} target="_blank" className="product-link">
                      Pre-Book This Plan <Zap className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section (Pre-booking CTA) */}
        <section className="prebook-cta-section" id="prebook-cta">
          <div className="container">
            <div className="prebook-cta-card">
              <h2 className="cta-title">Ready to Start Your Healthier Mornings?</h2>
              <p className="cta-subtitle">
                Join our priority pre-booking list now to secure your spot and receive an exclusive launch discount on your first prepaid month.
              </p>
              <PrebookButton href={PREBOOK_FORM_URL} target="_blank">Secure My Spot</PrebookButton>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="main-footer" id="contact">
        <div className="container footer-grid">
          {/* Logo/Mission */}
          <div className="footer-col">
            <a href="#" className="logo-link footer-logo-link">
              <Leaf className="logo-icon w-6 h-6 mr-2 text-green-500" />
              Swasthfruit
            </a>
            <p className="footer-mission">Nourishing lives with the best nature has to offer. Freshness guaranteed. Subscription based.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="#products" className="footer-link-item">View Subscription Plans</a></li>
              <li><a href="#promise" className="footer-link-item">Delivery & Customization</a></li>
              <li><a href="#" className="footer-link-item">Careers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-list">
            <li><a href="#" className="footer-link-item">FAQ</a></li>
              <li><a href="#" className="footer-link-item">Prepaid Policy</a></li>
              <li><a href="#" className="footer-link-item">Cancel/Pause Plan</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Get in Touch</h4>
            <p className="footer-contact">Email: <a href="mailto:swasthfruit@gmail.com" className="footer-link-item">swasthfruit@gmail.com</a></p>
            <div className="footer-social-links">
              {/* Dummy SVG Icons for Socials */}
              <a href="#" className="footer-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M14 10h-2v4h2v2h-2v2h-2v-4h-2v-2h2v-4h2z"/><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 18h-2v-2h2v2zm0-4h-2v-4h2v4zm4 4h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></a>
              <a href="#" className="footer-social-link"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19h-2v-4h2v4zm4 0h-2v-4h2v4zm4 0h-2v-4h2v4zm4-16h-2v2h2v-2zm-4 0h-2v2h2v-2zm-4 0h-2v2h2v-2zm-4 0h-2v2h2v-2zm-4 0h-2v2h2v-2zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm0-4h-2v2h2v-2zm0-4h-2v2h2v-2zm0-4h-2v2h2v-2z"/></svg></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-text">
          &copy; {new Date().getFullYear()} Swasthfruit. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

// --- Custom CSS Styles (Updated) ---

const cssStyles: string = `
  /* Tailwind-like variables for easy color changes */
  :root {
    --color-green-50: #F0FDF4;
    --color-green-600: #10B981;
    --color-green-700: #047857;
    --color-yellow-600: #D97706;
    --color-yellow-50: #FFFDEB;
    --color-amber-50: #FFFBEB;
    --color-red-50: #FEF2F2;
    --color-emerald-600: #059669;
    --color-blue-600: #2563EB;
    --color-gray-800: #1F2937;
    --color-gray-50: #F9FAFB;
    --color-gray-100: #F3F4F6;
    --color-gray-900: #111827;

    --color-rose-50: #FFF1F2;
    --color-teal-50: #F0FDFA;
    --color-sky-50: #F0F9FF;
    --color-indigo-50: #EEF2FF;
  }

  /* Global smooth scroll */
  html {
    scroll-behavior: smooth;
  }

  /* Base & Utilities */
  .container {
    max-width: 1280px;
    padding-left: 1rem;
    padding-right: 1rem;
    margin-left: auto;
    margin-right: auto;
  }
  .section-title {
    font-size: 2.25rem; /* 3xl */
    font-weight: 700;
    text-align: center;
    color: var(--color-gray-800);
    margin-bottom: 0.5rem;
  }
  .section-subtitle {
    font-size: 1.25rem; /* xl */
    text-align: center;
    color: #6B7280; /* Gray-500 */
    margin-bottom: 3rem;
  }
  .text-green {
    color: var(--color-green-600);
  }
  .text-yellow {
    color: var(--color-yellow-600);
  }

  /* --- Pre-Booking Button --- */
  .prebook-button {
    display: inline-block;
    padding: 0.75rem 2rem;
    font-size: 1.125rem; /* lg */
    font-weight: 700;
    color: white;
    background-color: var(--color-green-600);
    border-radius: 9999px; /* rounded-full */
    box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.4), 0 4px 6px -2px rgba(16, 185, 129, 0.2);
    transition: transform 0.3s, background-color 0.3s;
    text-decoration: none;
  }
  .prebook-button:hover {
    background-color: var(--color-green-700);
    transform: scale(1.05);
  }
  .prebook-button:active {
    transform: scale(0.98);
  }

  /* --- Header --- */
  .sticky-header {
    position: sticky;
    top: 0;
    z-index: 40;
    background-color: white;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  }
  .header-content {
    padding-top: 1rem;
    padding-bottom: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .logo-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }
  .logo-link {
    display: flex;
    align-items: center;
    font-size: 1.875rem;
    font-weight: 800;
    color: var(--color-green-700);
    text-decoration: none;
  }
  .logo-icon {
    width: 2rem;
    height: 2rem;
    margin-right: 0.5rem;
    color: var(--color-green-600);
  }
  .menu-button {
    color: #6B7280;
    outline: none;
  }
  .menu-button:hover {
    color: var(--color-green-600);
  }
  @media (min-width: 768px) {
    .logo-container {
      width: auto;
    }
    .menu-button {
      display: none;
    }
  }

  .nav-links {
    display: flex;
    flex-direction: column;
    margin-top: 1rem;
    padding-bottom: 0.5rem;
    width: 100%;
    transition: max-height 0.3s ease-in-out, opacity 0.3s;
    overflow: hidden;
  }
  .nav-links-closed {
    max-height: 0;
    opacity: 0;
  }
  .nav-links-open {
    max-height: 300px; /* Sufficient height for all links */
    opacity: 1;
  }
  @media (min-width: 768px) {
    .nav-links {
      flex-direction: row;
      margin-top: 0;
      width: auto;
      max-height: none !important;
      opacity: 1 !important;
      align-items: center;
      justify-content: flex-end;
      gap: 2rem;
    }
  }
  .nav-link-item {
    display: block;
    padding: 0.5rem 0;
    font-size: 1.125rem;
    font-weight: 500;
    color: #4B5563; /* Gray-600 */
    transition: color 0.15s, border-bottom 0.15s;
    text-decoration: none;
  }
  .nav-link-item:hover {
    color: var(--color-green-600);
    border-bottom: 2px solid var(--color-green-600);
    padding-bottom: 0.25rem;
  }
  @media (min-width: 768px) {
    .nav-link-item {
        padding: 0;
    }
  }

  /* --- Hero Section --- */
  .hero-section {
    padding: 4rem 0;
    background-color: var(--color-green-50);
  }
  .hero-content-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  @media (min-width: 1024px) {
    .hero-content-wrapper {
      flex-direction: row;
    }
  }
  .hero-text-content {
    order: 2;
    width: 100%;
    margin-bottom: 2.5rem;
  }
  @media (min-width: 1024px) {
    .hero-text-content {
      order: 1;
      width: 50%;
      margin-bottom: 0;
    }
  }
  .hero-title {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.025em;
    color: var(--color-gray-900);
  }
  @media (min-width: 768px) {
    .hero-title {
      font-size: 4.5rem;
    }
  }
  .hero-subtitle {
    margin-top: 1.5rem;
    margin-bottom: 2.5rem;
    font-size: 1.25rem;
    color: #4B5563; /* Gray-600 */
  }
  @media (min-width: 768px) {
    .hero-subtitle {
      font-size: 1.5rem;
    }
  }
  .hero-buttons {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  @media (min-width: 640px) {
    .hero-buttons {
      flex-direction: row;
    }
  }
  .promise-link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.75rem 2rem;
    font-size: 1.125rem;
    font-weight: 500;
    color: var(--color-green-600);
    background-color: white;
    border: 2px solid var(--color-green-600);
    border-radius: 9999px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    transition: background-color 0.3s, box-shadow 0.3s;
    text-decoration: none;
  }
  .promise-link:hover {
    background-color: var(--color-green-50);
    box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.2);
  }

  /* --- Hero Slogan Box (Replaces Image) --- */
  .hero-slogan-box {
    order: 1;
    margin-bottom: 2.5rem;
    width: 100%;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: 300px;
    background-color: var(--color-green-700); /* Darker green background */
    border-radius: 1.5rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
    transition: transform 0.5s, box-shadow 0.5s;
  }
  @media (min-width: 1024px) {
    .hero-slogan-box {
      order: 2;
      width: 41.666667%; /* lg:w-5/12 */
      margin-bottom: 0;
      min-height: 400px;
      padding: 3rem;
    }
  }
  .hero-slogan-icon {
    width: 3rem;
    height: 3rem;
    color: var(--color-green-50); /* Very light green/off-white */
    margin-bottom: 1rem;
  }
  .hero-slogan-text-small {
    font-size: 1.5rem;
    font-weight: 500;
    color: #E5E7EB; /* Light gray */
    line-height: 1.3;
  }
  .hero-slogan-text-large {
    font-size: 3rem;
    font-weight: 800;
    color: white;
    line-height: 1.2;
    margin: 0.5rem 0;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  }
  @media (min-width: 768px) {
    .hero-slogan-text-large {
      font-size: 4rem;
    }
  }

  /* --- Feature Section --- */
  .promise-section {
    padding: 4rem 0;
    background-color: white;
  }
  @media (min-width: 768px) {
    .promise-section {
      padding: 6rem 0;
    }
  }
  .feature-grid {
    display: grid;
    gap: 2.5rem;
  }
  @media (min-width: 768px) {
    .feature-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .feature-card {
    padding: 2rem;
    background-color: var(--color-gray-50);
    border-radius: 1rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    border: 1px solid var(--color-gray-100);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .feature-card:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    transform: scale(1.03);
  }
  .feature-icon {
    width: 2.5rem;
    height: 2.5rem;
    margin-bottom: 1rem;
  }
  .feature-title {
    margin-bottom: 0.75rem;
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--color-gray-900);
  }
  .feature-description {
    color: #4B5563; /* Gray-600 */
  }

  /* --- Product Section --- */
  .product-section {
    padding: 4rem 0;
    background-color: var(--color-green-50);
  }
  @media (min-width: 768px) {
    .product-section {
      padding: 6rem 0;
    }
  }
  .product-grid {
    display: grid;
    gap: 2rem;
  }
  @media (min-width: 768px) {
    .product-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .product-card {
    overflow: hidden;
    border-radius: 1rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .product-card:hover {
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    transform: scale(1.03);
  }
  .product-image {
    object-fit: cover;
    width: 100%;
    height: 16rem; /* h-64 */
  }
  .product-info {
    padding: 1.5rem;
  }
  .product-name {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-gray-800);
  }
  .product-description {
    margin-top: 0.5rem;
    color: #4B5563; /* Gray-600 */
  }
  .product-link {
    display: inline-flex;
    align-items: center;
    margin-top: 1rem;
    color: var(--color-green-600);
    font-weight: 600;
    transition: color 0.15s;
    text-decoration: none;
  }
  .product-link:hover {
    color: var(--color-green-700);
  }

  /* --- CTA Section --- */
  .prebook-cta-section {
    padding: 4rem 0;
    background-color: white;
  }
  @media (min-width: 768px) {
    .prebook-cta-section {
      padding: 6rem 0;
    }
  }
  .prebook-cta-card {
    padding: 2.5rem;
    text-align: center;
    background-color: var(--color-yellow-50);
    border-radius: 1.5rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    border: 4px solid #FDE68A; /* yellow-200 */
  }
  .cta-title {
    font-size: 2.25rem;
    font-weight: 800;
    color: var(--color-gray-900);
  }
  @media (min-width: 768px) {
    .cta-title {
      font-size: 3rem;
    }
  }
  .cta-subtitle {
    margin-top: 1rem;
    margin-bottom: 2rem;
    font-size: 1.25rem;
    color: #374151; /* Gray-700 */
  }

  /* --- Footer --- */
  .main-footer {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
    background-color: var(--color-gray-800);
    color: white;
  }
  .footer-grid {
    display: grid;
    gap: 2rem;
  }
  @media (min-width: 768px) {
    .footer-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .footer-col {
    /* Base for column */
  }
  .footer-logo-link {
    color: white;
  }
  .footer-mission {
    margin-top: 0.75rem;
    color: #9CA3AF; /* Gray-400 */
  }
  .footer-heading {
    margin-bottom: 1rem;
    font-size: 1.25rem;
    font-weight: 600;
    color: white;
  }
  .footer-list {
    list-style: none;
    padding: 0;
    margin: 0;
    line-height: 1.75;
  }
  .footer-link-item {
    color: #9CA3AF;
    text-decoration: none;
    transition: color 0.15s;
  }
  .footer-link-item:hover {
    color: var(--color-green-600);
  }
  .footer-contact {
    color: #9CA3AF;
  }
  .footer-social-links {
    display: flex;
    margin-top: 1rem;
    gap: 1rem;
  }
  .footer-social-link {
    color: #9CA3AF;
    transition: color 0.15s;
  }
  .footer-social-link:hover {
    color: var(--color-green-600);
  }
  .footer-bottom-text {
    padding-top: 2rem;
    margin-top: 2rem;
    font-size: 0.875rem;
    text-align: center;
    border-top: 1px solid #4B5563; /* Gray-700 */
  }

  /* ---------------------- */
  /* --- Loading Screen --- */
  /* ---------------------- */

  .loading-screen {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: var(--color-green-50);
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
  }

  .fruit-loader {
    position: relative;
    width: 5rem;
    height: 5rem;
    margin-bottom: 1.5rem;
  }

  .fruit-body {
    width: 100%;
    height: 100%;
    /* Changed color to green for branding consistency */
    background-color: var(--color-green-600); 
    border-radius: 50%;
    box-shadow: inset 0 -5px 10px rgba(0,0,0,0.2);
    animation: bounce 1.2s infinite ease-in-out alternate;
  }

  .fruit-leaf {
    position: absolute;
    top: -0.5rem;
    left: 50%;
    transform: translateX(-50%) rotate(10deg);
    color: var(--color-green-700); /* Darker green for leaf */
    width: 1.5rem;
    height: 1.5rem;
    animation: sway 1.2s infinite ease-in-out alternate;
  }

  .loading-text {
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--color-green-700);
    animation: pulse 2s infinite;
  }

  @keyframes bounce {
    0% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-1rem) scale(1.05); }
    100% { transform: translateY(0) scale(1); }
  }

  @keyframes sway {
    0% { transform: translateX(-50%) rotate(10deg); }
    100% { transform: translateX(-50%) rotate(-10deg); }
  }

  @keyframes pulse {
    0% { opacity: 0.7; }
    50% { opacity: 1; }
    100% { opacity: 0.7; }
  }
`;

export default App;