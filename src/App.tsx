import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  Instagram, 
  Facebook,
  ArrowUpRight,
  Star,
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  Heart
} from 'lucide-react';
import './App.css';

// Scroll to top when route changes (navbar click)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/collection', label: 'Collection' },
    { path: '/journal', label: 'Journal' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-warm/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container-editorial">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="font-serif text-xl italic text-charcoal">
            Your Logo
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`label-editorial transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-bronze' : 'text-charcoal hover:text-bronze'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-gray-100 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-warm border-t border-gray-100 py-8">
          <div className="container-editorial flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="label-editorial text-charcoal"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-charcoal text-white py-20">
      <div className="container-editorial">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div>
            <span className="font-serif text-2xl italic text-white block mb-8">Your Logo</span>
            <p className="body-editorial text-white/60 mb-8">
              Crafting exceptional fragrances that capture the essence of timeless elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-bronze hover:text-bronze transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-bronze hover:text-bronze transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          {/* Navigation */}
          <div>
            <h4 className="label-editorial text-white/40 mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="body-editorial text-white/60 hover:text-bronze transition-colors">Home</Link></li>
              <li><Link to="/about" className="body-editorial text-white/60 hover:text-bronze transition-colors">About</Link></li>
              <li><Link to="/collection" className="body-editorial text-white/60 hover:text-bronze transition-colors">Collection</Link></li>
              <li><Link to="/journal" className="body-editorial text-white/60 hover:text-bronze transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="body-editorial text-white/60 hover:text-bronze transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Customer Care */}
          <div>
            <h4 className="label-editorial text-white/40 mb-8">Customer Care</h4>
            <ul className="space-y-4">
              <li><a href="#" className="body-editorial text-white/60 hover:text-bronze transition-colors">Shipping</a></li>
              <li><a href="#" className="body-editorial text-white/60 hover:text-bronze transition-colors">Returns</a></li>
              <li><a href="#" className="body-editorial text-white/60 hover:text-bronze transition-colors">FAQ</a></li>
              <li><a href="#" className="body-editorial text-white/60 hover:text-bronze transition-colors">Size Guide</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="label-editorial text-white/40 mb-8">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bronze mt-1" />
                <span className="body-editorial text-white/60">123 Rue de la Paix, Paris 75002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-bronze" />
                <span className="body-editorial text-white/60">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-bronze" />
                <span className="body-editorial text-white/60">hello@yourlogo.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 tracking-widest uppercase">
            © 2026 Your Logo. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/30 hover:text-bronze transition-colors tracking-widest uppercase">Privacy</a>
            <a href="#" className="text-xs text-white/30 hover:text-bronze transition-colors tracking-widest uppercase">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Home Page
function HomePage() {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featuredProducts = [
    { name: 'Noir Élégance', price: '$185', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop' },
    { name: 'Rose Dorée', price: '$165', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop' },
    { name: 'Ambre Velours', price: '$195', image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=800&fit=crop' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1920&h=1080&fit=crop"
            alt="Luxury Perfume"
            className="w-full h-full object-cover img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/30 to-transparent" />
        </div>
        
        <div className="container-editorial relative z-10 pt-32">
          <div className="max-w-2xl">
            <div className="line-decor mb-10" />
            <p className="label-editorial text-white/60 mb-6">Est. 2019 — Paris</p>
            <h1 className="heading-display text-white mb-8">
              The Art of<br />
              <span className="italic">Fragrance</span>
            </h1>
            <p className="text-white/70 text-lg mb-12 max-w-md leading-relaxed">
              Discover scents crafted with passion, inspired by the world's most exquisite ingredients.
            </p>
            <Link to="/collection" className="btn-editorial">
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="section-editorial bg-warm">
        <div className="container-editorial">
          <div 
            id="featured-header"
            data-animate
            className={`text-center mb-20 transition-all duration-1000 ${
              isVisible['featured-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="line-decor mx-auto mb-8" />
            <p className="label-editorial mb-6">The Collection</p>
            <h2 className="heading-xl">Signature Scents</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.name}
                id={`product-${index}`}
                data-animate
                className={`group cursor-pointer transition-all duration-1000 ${
                  isVisible[`product-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="heading-md mb-2">{product.name}</h3>
                  <p className="label-editorial text-bronze">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/collection" className="btn-outline-editorial">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-editorial bg-warm-dark">
        <div className="container-editorial">
          <div 
            id="about-preview"
            data-animate
            className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center transition-all duration-1000 ${
              isVisible['about-preview'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="order-2 lg:order-1">
              <div className="line-decor mb-8" />
              <p className="label-editorial mb-6">Our Story</p>
              <h2 className="heading-xl mb-8">
                Crafted with<br />
                <span className="italic">Passion</span>
              </h2>
              <div className="space-y-6 body-editorial">
                <p>
                  In the heart of Paris, where fragrance is an art form, we create perfumes 
                  that tell stories. Each bottle holds not just a scent, but a journey through 
                  the world's most exquisite ingredients.
                </p>
                <p>
                  Our master perfumers source rare essences from Grasse, the perfume capital 
                  of the world, blending tradition with innovation to create fragrances that 
                  are both timeless and distinctly modern.
                </p>
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 mt-10 label-editorial text-charcoal hover:text-bronze transition-colors group">
                Read Our Story
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&h=1000&fit=crop"
                  alt="Perfume Craftsmanship"
                  className="w-full h-full object-cover img-editorial"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 bg-charcoal">
        <div className="container-editorial">
          <div className="max-w-3xl mx-auto text-center">
            <div className="line-decor mx-auto mb-12 bg-bronze" />
            <blockquote className="heading-lg text-white italic mb-8">
              "A perfume is like a piece of clothing, a message, a way of presenting oneself 
              ... a costume that differs according to the woman who wears it."
            </blockquote>
            <p className="label-editorial text-white/40">— Paloma Picasso</p>
          </div>
        </div>
      </section>

      {/* Journal Preview */}
      <section className="section-editorial bg-warm">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div>
              <div className="line-decor mb-8" />
              <p className="label-editorial mb-6">From The Journal</p>
              <h2 className="heading-xl">Latest Stories</h2>
            </div>
            <Link to="/journal" className="label-editorial text-charcoal hover:text-bronze transition-colors flex items-center gap-2 group">
              View All
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <article className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden mb-6 bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=500&fit=crop"
                  alt="Journal Article"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="label-editorial mb-4">Fragrance Guide</p>
              <h3 className="heading-md mb-3 group-hover:text-bronze transition-colors">
                How to Choose Your Signature Scent
              </h3>
              <p className="body-editorial">
                Discover the art of finding a fragrance that truly represents your personality 
                and style.
              </p>
            </article>
            
            <article className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden mb-6 bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&h=500&fit=crop"
                  alt="Journal Article"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="label-editorial mb-4">Behind The Scenes</p>
              <h3 className="heading-md mb-3 group-hover:text-bronze transition-colors">
                The Journey of a Perfume Bottle
              </h3>
              <p className="body-editorial">
                From concept to creation, explore the meticulous process behind our 
                handcrafted fragrances.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

// About Page
function AboutPage() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="section-editorial">
        <div className="container-editorial">
          <div className="max-w-4xl mx-auto text-center">
            <div className="line-decor mx-auto mb-10" />
            <p className="label-editorial mb-6">About Us</p>
            <h1 className="heading-display mb-8">
              The Story of<br />
              <span className="italic">Your Logo</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Born from a passion for exceptional fragrances and a commitment to timeless elegance.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-editorial bg-warm-dark">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=1000&fit=crop"
                alt="Our Story"
                className="w-full h-full object-cover img-editorial"
              />
            </div>
            <div>
              <div className="line-decor mb-8" />
              <h2 className="heading-xl mb-8">
                A Legacy of<br />
                <span className="italic">Excellence</span>
              </h2>
              <div className="space-y-6 body-editorial">
                <p>
                  Founded in 2019 in the heart of Paris, Your Logo began with a simple yet ambitious 
                  vision: to create fragrances that capture the essence of luxury and sophistication. 
                  Our journey started in a small atelier, where our founder, inspired by the rich 
                  heritage of French perfumery, set out to craft scents that would stand the test of time.
                </p>
                <p>
                  Today, we work with master perfumers who have dedicated their lives to the art of 
                  fragrance. Each creation is a labor of love, blending rare and precious ingredients 
                  sourced from the world's most renowned perfume regions—from the rose fields of 
                  Grasse to the spice markets of the East.
                </p>
                <p>
                  We believe that a fragrance is more than just a scent; it is an expression of 
                  identity, a memory captured in a bottle, and an invisible accessory that leaves 
                  a lasting impression. This philosophy guides everything we do, from the selection 
                  of ingredients to the design of our packaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-editorial">
        <div className="container-editorial">
          <div className="text-center mb-20">
            <div className="line-decor mx-auto mb-8" />
            <p className="label-editorial mb-6">Our Values</p>
            <h2 className="heading-xl">What We Believe</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-8 border border-bronze flex items-center justify-center">
                <Star className="w-6 h-6 text-bronze" />
              </div>
              <h3 className="heading-md mb-4">Quality First</h3>
              <p className="body-editorial">
                We never compromise on the quality of our ingredients. Every essence is carefully 
                selected and tested to ensure the highest standards.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-8 border border-bronze flex items-center justify-center">
                <Heart className="w-6 h-6 text-bronze" />
              </div>
              <h3 className="heading-md mb-4">Crafted with Love</h3>
              <p className="body-editorial">
                Each fragrance is created with passion and attention to detail, reflecting our 
                commitment to the art of perfumery.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-8 border border-bronze flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-bronze" />
              </div>
              <h3 className="heading-md mb-4">Timeless Elegance</h3>
              <p className="body-editorial">
                We create fragrances that transcend trends, designed to be cherished for years 
                to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-editorial bg-warm-dark">
        <div className="container-editorial">
          <div className="text-center mb-20">
            <div className="line-decor mx-auto mb-8" />
            <p className="label-editorial mb-6">The Team</p>
            <h2 className="heading-xl">Meet Our Perfumers</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Marie Laurent', role: 'Master Perfumer', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop' },
              { name: 'Jean-Pierre Dubois', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop' },
              { name: 'Sophie Martin', role: 'Fragrance Designer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop' },
            ].map((person) => (
              <div key={person.name} className="text-center">
                <div className="aspect-[4/5] overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="heading-md mb-1">{person.name}</h3>
                <p className="label-editorial">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Collection Page
function CollectionPage() {
  const products = [
    { name: 'Noir Élégance', price: '$185', notes: 'Oud, Amber, Midnight Rose', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop' },
    { name: 'Rose Dorée', price: '$165', notes: 'Vanilla, Saffron, White Musk', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop' },
    { name: 'Ambre Velours', price: '$195', notes: 'Amber, Sandalwood, Bergamot', image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=800&fit=crop' },
    { name: 'Jardin Secret', price: '$175', notes: 'Jasmine, Gardenia, Green Tea', image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&h=800&fit=crop' },
    { name: 'Cuir Intense', price: '$210', notes: 'Leather, Tobacco, Cedarwood', image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=800&fit=crop' },
    { name: 'Fleur de Lys', price: '$155', notes: 'Lily, Iris, Powdery Notes', image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=600&h=800&fit=crop' },
  ];

  return (
    <div className="pt-32">
      {/* Header */}
      <section className="section-editorial">
        <div className="container-editorial">
          <div className="max-w-4xl mx-auto text-center">
            <div className="line-decor mx-auto mb-10" />
            <p className="label-editorial mb-6">The Collection</p>
            <h1 className="heading-display mb-8">
              Our<br />
              <span className="italic">Fragrances</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Each perfume is a masterpiece, crafted with the finest ingredients from around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="pb-32 bg-warm">
        <div className="container-editorial">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {products.map((product) => (
              <div key={product.name} className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="heading-md mb-2 group-hover:text-bronze transition-colors">{product.name}</h3>
                  <p className="body-editorial text-sm mb-3">{product.notes}</p>
                  <p className="label-editorial text-bronze">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Journal Page
function JournalPage() {
  const articles = [
    {
      title: 'How to Choose Your Signature Scent',
      category: 'Fragrance Guide',
      excerpt: 'Discover the art of finding a fragrance that truly represents your personality and style.',
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=500&fit=crop',
      date: 'January 15, 2026',
    },
    {
      title: 'The Journey of a Perfume Bottle',
      category: 'Behind The Scenes',
      excerpt: 'From concept to creation, explore the meticulous process behind our handcrafted fragrances.',
      image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&h=500&fit=crop',
      date: 'January 10, 2026',
    },
    {
      title: 'Understanding Fragrance Notes',
      category: 'Education',
      excerpt: 'Learn about top, heart, and base notes and how they create a harmonious scent.',
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&h=500&fit=crop',
      date: 'January 5, 2026',
    },
    {
      title: 'The History of French Perfumery',
      category: 'Heritage',
      excerpt: 'Explore the rich tradition of perfume-making in France, from Grasse to Paris.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=500&fit=crop',
      date: 'December 28, 2025',
    },
    {
      title: 'Caring for Your Fragrance Collection',
      category: 'Tips',
      excerpt: 'Learn how to store and preserve your perfumes to maintain their quality over time.',
      image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&h=500&fit=crop',
      date: 'December 20, 2025',
    },
    {
      title: 'Seasonal Fragrance Recommendations',
      category: 'Guide',
      excerpt: 'Discover the perfect scents for every season, from fresh spring florals to warm winter spices.',
      image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?w=800&h=500&fit=crop',
      date: 'December 15, 2025',
    },
  ];

  return (
    <div className="pt-32">
      {/* Header */}
      <section className="section-editorial">
        <div className="container-editorial">
          <div className="max-w-4xl mx-auto text-center">
            <div className="line-decor mx-auto mb-10" />
            <p className="label-editorial mb-6">The Journal</p>
            <h1 className="heading-display mb-8">
              Stories &<br />
              <span className="italic">Insights</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore the world of fragrance through our articles, guides, and behind-the-scenes stories.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-32 bg-warm">
        <div className="container-editorial">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.title} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <p className="label-editorial">{article.category}</p>
                  <span className="w-1 h-1 bg-gray-300 rounded-full" />
                  <p className="text-xs text-gray-400">{article.date}</p>
                </div>
                <h3 className="heading-md mb-3 group-hover:text-bronze transition-colors">
                  {article.title}
                </h3>
                <p className="body-editorial">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Contact Page
function ContactPage() {
  return (
    <div className="pt-32">
      {/* Header */}
      <section className="section-editorial">
        <div className="container-editorial">
          <div className="max-w-4xl mx-auto text-center">
            <div className="line-decor mx-auto mb-10" />
            <p className="label-editorial mb-6">Get In Touch</p>
            <h1 className="heading-display mb-8">
              Contact<br />
              <span className="italic">Us</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We'd love to hear from you. Reach out for inquiries, collaborations, or just to say hello.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-32 bg-warm">
        <div className="container-editorial">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <div>
              <div className="line-decor mb-8" />
              <h2 className="heading-lg mb-10">
                Let's Start a<br />
                <span className="italic">Conversation</span>
              </h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-bronze flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-bronze" />
                  </div>
                  <div>
                    <p className="label-editorial mb-2">Visit Us</p>
                    <p className="body-editorial">123 Rue de la Paix<br />Paris 75002, France</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-bronze flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-bronze" />
                  </div>
                  <div>
                    <p className="label-editorial mb-2">Email</p>
                    <p className="body-editorial">hello@yourlogo.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-bronze flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-bronze" />
                  </div>
                  <div>
                    <p className="label-editorial mb-2">Phone</p>
                    <p className="body-editorial">+33 1 23 45 67 89</p>
                  </div>
                </div>
              </div>
              
              {/* Hours */}
              <div className="pt-8 border-t border-gray-200">
                <p className="label-editorial mb-4">Opening Hours</p>
                <div className="space-y-2 body-editorial">
                  <p>Monday — Friday: 10am — 7pm</p>
                  <p>Saturday: 11am — 6pm</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-warm-dark p-10 lg:p-12">
              <h3 className="heading-md mb-8">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label-editorial mb-2 block">First Name</label>
                    <input type="text" className="input-editorial" placeholder="Your first name" />
                  </div>
                  <div>
                    <label className="label-editorial mb-2 block">Last Name</label>
                    <input type="text" className="input-editorial" placeholder="Your last name" />
                  </div>
                </div>
                <div>
                  <label className="label-editorial mb-2 block">Email</label>
                  <input type="email" className="input-editorial" placeholder="Your email address" />
                </div>
                <div>
                  <label className="label-editorial mb-2 block">Subject</label>
                  <input type="text" className="input-editorial" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="label-editorial mb-2 block">Message</label>
                  <textarea className="input-editorial resize-none" rows={4} placeholder="Tell us more..."></textarea>
                </div>
                <button type="submit" className="btn-editorial w-full">
                  Send Message
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-warm">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
