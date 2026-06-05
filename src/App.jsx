import { useState, useEffect, useRef } from 'react'

function App() {
  const [openFaq, setOpenFaq] = useState(null)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const trackInputRef = useRef(null)

  useEffect(() => {
    // Scroll reveal animation observer
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on')
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -28px 0px' }
    )
    document.querySelectorAll('.r').forEach((el) => io.observe(el))

    // Handle scroll for nav shadow
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleScrollToCta = () => {
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* NAV */}
      <nav style={hasScrolled ? { boxShadow: '0 2px 16px rgba(0,0,0,0.09)' } : {}}>
        <div className="nav-inner">
          <a className="nav-logo" href="#">
            <div className="logo-mark">
              <div className="logo-initials">RE</div>
            </div>
            <div>
              <div className="nav-brand-name">Royal Express</div>
              <span className="nav-brand-sub">Global Freight & Logistics</span>
            </div>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#process">How It Works</a>
            <a href="#updates">Updates</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="nav-right">
            <span className="nav-tel">24/7 Support: +1 800 769 2539</span>
            <button className="btn-outline" onClick={() => trackInputRef.current?.focus()}>
              Track Shipment
            </button>
            <button className="btn-fill" onClick={handleScrollToCta}>
              Get a Quote
            </button>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
            <a href="#updates" onClick={() => setMobileMenuOpen(false)}>Updates</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <hr className="mobile-drawer-divider" />
            <span className="mobile-drawer-tel">24/7 Support: +1 800 769 2539</span>
            <div className="mobile-drawer-actions">
              <button className="btn-outline" onClick={() => { setMobileMenuOpen(false); trackInputRef.current?.focus(); }}>
                Track Shipment
              </button>
              <button className="btn-fill" onClick={() => { setMobileMenuOpen(false); handleScrollToCta(); }}>
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="/royal-express-hero.jpg"
            alt="Hero Background"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-eyebrow r">Trusted since 1994</div>
          <h1 className="hero-h1 r d1">
            Precision Freight.
            <br />
            <em>Global Reach.</em>
          </h1>
          <p className="hero-sub r d2">
            180+ countries. Every mode of transport. One point of accountability — from collection to
            delivery.
          </p>
          <div className="track-form r d3">
            <div className="track-label">Track</div>
            <input
              ref={trackInputRef}
              className="track-input"
              type="text"
              placeholder="Enter your tracking number(s)"
            />
            <button className="track-btn" onClick={() => alert('Tracking system connection would go here')}>
              Track →
            </button>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">
        <div className="qa-inner">
          <a className="qa-card" href="#services">
            <div className="qa-icon">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="6" width="18" height="12" rx="2" stroke="#b8860b" strokeWidth="1.5" fill="none" />
                <path d="M6 6V4a2 2 0 014 0v2" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M12 6V4a2 2 0 014 0v2" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="13" r="1.5" fill="#b8860b" />
                <circle cx="14" cy="13" r="1.5" fill="#b8860b" />
              </svg>
            </div>
            <div>
              <div className="qa-title">Ship Now</div>
              <div className="qa-sub">The fastest service for your next shipment</div>
            </div>
          </a>
          <a className="qa-card" href="#cta">
            <div className="qa-icon">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 4h14v10H4z" stroke="#b8860b" strokeWidth="1.5" fill="none" rx="1" />
                <path d="M7 18h8M11 14v4" stroke="#b8860b" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M8 8h6M8 11h4" stroke="#b8860b" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>
            <div>
              <div className="qa-title">Get a Quote</div>
              <div className="qa-sub">Estimated cost for your cargo, within 4 hours</div>
            </div>
          </a>
          <a className="qa-card" href="#services">
            <div className="qa-icon">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="#b8860b" strokeWidth="1.5" fill="none" />
                <rect x="12" y="3" width="7" height="7" rx="1" stroke="#b8860b" strokeWidth="1.5" fill="none" />
                <rect x="3" y="12" width="7" height="7" rx="1" stroke="#b8860b" strokeWidth="1.5" fill="none" />
                <rect x="12" y="12" width="7" height="7" rx="1" stroke="#b8860b" strokeWidth="1.5" fill="none" opacity="0.5" />
              </svg>
            </div>
            <div>
              <div className="qa-title">Royal Express for Business</div>
              <div className="qa-sub">Solutions built around your supply chain</div>
            </div>
          </a>
        </div>
      </div>

      {/* ALERT */}
      <div className="alert-banner">
        <div className="alert-inner">
          <div className="alert-icon">⚡</div>
          <div>
            <div className="alert-text-title">Navigating Global Trade Complexity in 2025</div>
            <div className="alert-text-body">
              New US tariff schedules and evolving customs requirements are affecting transit times on several
              corridors. Our compliance team is actively managing all affected shipments.
            </div>
          </div>
          <button className="alert-btn" onClick={handleScrollToCta}>
            Explore Our Solutions →
          </button>
        </div>
      </div>

      {/* EDITORIAL 1: Express Delivery */}
      <section className="editorial" id="services">
        <div className="ed-block">
          <div className="ed-visual">
            <img
              src="/express.jpg"
              alt="Document & Parcel Shipping"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div className="ed-body r">
            <span className="section-tag">Document & Parcel Shipping</span>
            <h2 className="ed-h2">
              Express Delivery.
              <br />
              For All Shippers.
            </h2>
            <div className="ed-subtitle">The undisputed leader in international express shipping</div>
            <p className="ed-desc">
              From a single envelope to a pallet of goods — Royal Express delivers to 180+ countries with the
              speed, reliability, and documentation support you need to ship with confidence.
            </p>
            <div className="services-label">Services Available</div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-dot"></div>Next Business Day Delivery
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Tailored Business Solutions
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Flexible Import/Export Options
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Wide Variety of Optional Services
              </div>
            </div>
            <button className="btn-red" onClick={handleScrollToCta}>
              Explore Express Services
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7h8M8 4l3 3-3 3"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* EDITORIAL 2: Cargo/Forwarding */}
      <section className="editorial">
        <div className="ed-block flip">
          <div className="ed-visual">
            <img
              src="/cargo.jpg"
              alt="Cargo Shipping"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div className="ed-body r">
            <span className="section-tag">Cargo Shipping</span>
            <h2 className="ed-h2">
              Global Freight
              <br />
              Forwarding.
            </h2>
            <div className="ed-subtitle">Business Only — Air, Sea, Rail & Road</div>
            <p className="ed-desc">
              Discover comprehensive shipping and logistics service options from Royal Express Global
              Forwarding. Full visibility, expert customs brokerage, and dedicated account management on every
              consignment.
            </p>
            <div className="services-label">Services Available</div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-dot"></div>Air Freight (FCL & LCL)
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Ocean Freight
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Road Freight (FTL & LTL)
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Rail Freight
              </div>
            </div>
            <button className="btn-red" onClick={handleScrollToCta}>
              Explore Global Forwarding
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7h8M8 4l3 3-3 3"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* EDITORIAL 3: Specialised */}
      <section className="editorial">
        <div className="ed-block">
          <div className="ed-visual">
            <img
              src="/specialized.jpg"
              alt="Specialised Logistics"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div className="ed-body r">
            <span className="section-tag">Specialised Logistics</span>
            <h2 className="ed-h2">
              Sensitive Cargo.
              <br />
              Handled Right.
            </h2>
            <div className="ed-subtitle">GDP-Certified · Cold Chain · Dangerous Goods</div>
            <p className="ed-desc">
              Pharmaceutical trials, perishables, fine art, oversized project cargo — we have the
              certifications, the equipment, and the experienced operators to handle what most freight
              forwarders cannot.
            </p>
            <div className="services-label">Capabilities</div>
            <div className="services-grid">
              <div className="service-item">
                <div className="service-dot"></div>GDP-Certified Cold Chain
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Dangerous Goods (Class 1–9)
              </div>
              <div className="service-item">
                <div className="service-dot"></div>High-Value &amp; Fine Art
              </div>
              <div className="service-item">
                <div className="service-dot"></div>Project &amp; Oversized Cargo
              </div>
            </div>
            <button className="btn-red" onClick={handleScrollToCta}>
              Explore Specialised Solutions
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7h8M8 4l3 3-3 3"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip">
        <div className="stats-inner">
          <div className="stat-item r">
            <div className="stat-val">
              4.3M<span>+</span>
            </div>
            <div className="stat-label">Shipments Delivered</div>
            <div className="stat-sub">Since founding in 1994</div>
          </div>
          <div className="stat-item r d1">
            <div className="stat-val">
              180<span>+</span>
            </div>
            <div className="stat-label">Countries Served</div>
            <div className="stat-sub">Every corridor, every mode</div>
          </div>
          <div className="stat-item r d2">
            <div className="stat-val">
              99.94<span>%</span>
            </div>
            <div className="stat-label">On-Time Rate</div>
            <div className="stat-sub">12-month rolling average</div>
          </div>
          <div className="stat-item r d3">
            <div className="stat-val">
              24<span>/7</span>
            </div>
            <div className="stat-label">Operations Support</div>
            <div className="stat-sub">Named operator assigned</div>
          </div>
        </div>
      </div>

      {/* PROCESS */}
      <section className="process-section" id="process">
        <div className="process-inner">
          <div className="section-header r">
            <h2 className="section-title">
              Three steps. <em>Zero ambiguity.</em>
            </h2>
            <p className="section-subtitle">
              From quote to delivery — a clear, accountable process with a named operator at every stage.
            </p>
          </div>
          <div className="process-grid">
            <div className="process-step r">
              <div className="step-num">01</div>
              <div className="step-title">Book Your Global Shipment</div>
              <div className="step-desc">
                Submit your cargo details online or speak to an operator. Receive a binding quote within 4
                hours, with a named account manager assigned to your consignment before collection begins.
              </div>
            </div>
            <div className="process-step r d1">
              <div className="step-num">02</div>
              <div className="step-title">We Handle the Route</div>
              <div className="step-desc">
                Collection, customs clearance, transshipment, final-mile delivery — our operators manage every
                leg. You are notified automatically at every status milestone, no chasing required.
              </div>
            </div>
            <div className="process-step r d2">
              <div className="step-num">03</div>
              <div className="step-title">Live Intelligence</div>
              <div className="step-desc">
                Track your cargo in real time on the Royal Express portal. GPS position, customs status,
                temperature logs, and ETA — all updated every 15 minutes. No login required for tracking.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPDATES */}
      <section className="updates-section" id="updates">
        <div className="updates-inner">
          <h2 className="updates-title r">Important Service Updates</h2>
          <p className="updates-sub r d1">Service bulletins keep you up to date with network news and alerts</p>
          <ul className="update-list r d2">
            <li className="update-item">
              <div className="update-bullet"></div>
              <div className="update-text">
                <a href="#">Operational Update — Middle East Corridor</a> · Clearance delays at Riyadh hub expected
                through end of Q1. Allow 24hr buffer on affected lanes.
              </div>
              <span className="update-date">14 Jan 2025</span>
            </li>
            <li className="update-item">
              <div className="update-bullet"></div>
              <div className="update-text">
                <a href="#">UK-EU Post-Brexit Customs: 2025 rule updates now in effect</a> · New documentation
                requirements for GB-origin goods entering EU27.
              </div>
              <span className="update-date">8 Jan 2025</span>
            </li>
            <li className="update-item">
              <div className="update-bullet"></div>
              <div className="update-text">
                <a href="#">US Import Tariff Changes — Schedule B updates affecting electronics and textiles</a> ·
                Our compliance team is reviewing all affected client classifications.
              </div>
              <span className="update-date">3 Jan 2025</span>
            </li>
            <li className="update-item">
              <div className="update-bullet"></div>
              <div className="update-text">
                <a href="#">New Rail Freight corridor: London to Chengdu — transit time now 16 days</a> · Now
                available for booking on all standard FCL consignments.
              </div>
              <span className="update-date">28 Dec 2024</span>
            </li>
          </ul>
        </div>
      </section>

      {/* CONTENT CARDS */}
      <section className="cards-section">
        <div className="cards-grid">
          <div className="content-card r">
            <div className="content-card-visual">
              {/* Sustainability / green logistics illustration */}
              <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="forestsky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2a4a28" />
                    <stop offset="100%" stopColor="#1a3a18" />
                  </linearGradient>
                </defs>
                <rect width="600" height="380" fill="url(#forestsky)" />
                {/* Rolling hills */}
                <path d="M0 280 Q150 220 300 250 Q450 280 600 230 L600 380 L0 380 Z" fill="#1e3818" />
                <path d="M0 320 Q200 280 400 300 Q500 310 600 280 L600 380 L0 380 Z" fill="#162c12" />
                {/* Trees */}
                <g fill="#1a4018">
                  <polygon points="80,180 60,240 100,240" />
                  <polygon points="80,160 55,210 105,210" />
                  <polygon points="140,200 118,255 162,255" />
                  <polygon points="140,180 112,225 168,225" />
                  <polygon points="200,170 178,230 222,230" />
                  <polygon points="200,150 172,205 228,205" />
                  <polygon points="420,190 398,248 442,248" />
                  <polygon points="420,170 392,218 448,218" />
                  <polygon points="480,180 460,238 500,238" />
                  <polygon points="480,162 455,210 505,210" />
                  <polygon points="540,200 520,254 560,254" />
                </g>
                {/* Electric/green delivery truck */}
                <g transform="translate(220,220)">
                  <rect x="0" y="20" width="160" height="60" rx="4" fill="#2a3a28" stroke="#3a4a38" strokeWidth="1.5" />
                  <rect x="0" y="20" width="50" height="52" rx="3" fill="#222a20" stroke="#3a4a38" strokeWidth="1" />
                  <rect x="6" y="26" width="32" height="22" rx="1" fill="#3a8060" opacity="0.7" />
                  {/* Royal Express green band */}
                  <rect x="0" y="46" width="160" height="7" fill="#3a9050" opacity="0.8" />
                  {/* electric bolt symbol */}
                  <text x="90" y="68" textAnchor="middle" fontSize="18" fill="#b8d860" opacity="0.9">
                    ⚡
                  </text>
                  {/* RE logo on truck */}
                  <rect x="68" y="28" width="52" height="22" rx="2" fill="#b8860b" opacity="0.85" />
                  <text
                    x="94"
                    y="43"
                    textAnchor="middle"
                    fontFamily="'Source Serif 4',serif"
                    fontSize="11"
                    fontWeight="700"
                    fill="white"
                    letterSpacing="0.06em"
                  >
                    RE
                  </text>
                  {/* wheels */}
                  <circle cx="32" cy="80" r="16" fill="#1a1e18" stroke="#3a4a38" strokeWidth="1.5" />
                  <circle cx="32" cy="80" r="8" fill="#222820" stroke="#3a9050" strokeWidth="1" strokeOpacity="0.6" />
                  <circle cx="126" cy="80" r="16" fill="#1a1e18" stroke="#3a4a38" strokeWidth="1.5" />
                  <circle cx="126" cy="80" r="8" fill="#222820" stroke="#3a9050" strokeWidth="1" strokeOpacity="0.6" />
                </g>
                {/* Stars/night sky feel */}
                <circle cx="500" cy="60" r="1.5" fill="white" opacity="0.5" />
                <circle cx="540" cy="40" r="1" fill="white" opacity="0.4" />
                <circle cx="80" cy="50" r="1.5" fill="white" opacity="0.5" />
                <circle cx="120" cy="30" r="1" fill="white" opacity="0.4" />
                {/* Circular "Net Zero" badge */}
                <circle cx="520" cy="110" r="44" fill="none" stroke="#3a9050" strokeWidth="2" opacity="0.5" />
                <text
                  x="520"
                  y="106"
                  textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  fill="#6ac880"
                  letterSpacing="0.06em"
                >
                  NET ZERO
                </text>
                <text
                  x="520"
                  y="122"
                  textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif"
                  fontSize="10"
                  fill="#6ac880"
                  letterSpacing="0.04em"
                >
                  BY 2050
                </text>
              </svg>
            </div>
            <div className="content-card-body">
              <span className="card-tag">Sustainability</span>
              <div className="card-title">Sustainable logistics begins with your supply chain decisions</div>
              <a href="#" className="card-link">
                Learn more →
              </a>
            </div>
          </div>
          <div className="content-card r d1">
            <div className="content-card-visual">
              {/* Global trade / world connections illustration */}
              <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="globeglow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1a2840" />
                    <stop offset="100%" stopColor="#0a1020" />
                  </radialGradient>
                </defs>
                <rect width="600" height="380" fill="url(#globeglow)" />
                {/* globe */}
                <circle cx="300" cy="190" r="150" fill="#101828" stroke="#1e2c40" strokeWidth="2" />
                {/* latitude lines */}
                <ellipse cx="300" cy="190" rx="150" ry="40" fill="none" stroke="#1e3050" strokeWidth="0.75" />
                <ellipse cx="300" cy="190" rx="150" ry="90" fill="none" stroke="#1e3050" strokeWidth="0.75" />
                <ellipse cx="300" cy="150" rx="130" ry="36" fill="none" stroke="#182840" strokeWidth="0.5" />
                <ellipse cx="300" cy="230" rx="130" ry="36" fill="none" stroke="#182840" strokeWidth="0.5" />
                {/* longitude lines */}
                <line x1="300" y1="40" x2="300" y2="340" stroke="#1e3050" strokeWidth="0.75" />
                <path
                  d="M188 75 Q300 110 412 75 Q420 190 412 305 Q300 270 188 305 Q180 190 188 75"
                  fill="none"
                  stroke="#182840"
                  strokeWidth="0.5"
                />
                {/* land masses simplified */}
                <path d="M220 120 Q250 110 270 125 Q280 140 265 155 Q245 162 225 150 Q210 138 220 120 Z" fill="#2a3c28" opacity="0.7" />
                <path d="M295 100 Q330 90 360 105 Q380 120 375 145 Q360 168 335 172 Q305 168 288 150 Q278 130 295 100 Z" fill="#2a3c28" opacity="0.7" />
                <path d="M240 165 Q265 158 280 172 Q290 185 278 200 Q260 208 244 198 Q232 186 240 165 Z" fill="#2a3828" opacity="0.6" />
                <path d="M330 165 Q358 155 378 170 Q392 188 385 210 Q368 225 345 218 Q326 205 330 165 Z" fill="#2a3828" opacity="0.6" />
                <path d="M280 218 Q310 210 330 225 Q340 240 325 255 Q305 262 285 250 Q272 236 280 218 Z" fill="#283426" opacity="0.6" />

                {/* Trade route lines with animation */}
                <path d="M230 135 Q300 100 355 130" fill="none" stroke="#b8860b" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7">
                  <animate attributeName="stroke-dashoffset" from="60" to="0" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M248 175 Q300 155 355 170" fill="none" stroke="#b8860b" strokeWidth="1" strokeDasharray="5 4" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="60" to="0" dur="4s" begin="1s" repeatCount="indefinite" />
                </path>
                <path d="M265 225 Q300 210 335 222" fill="none" stroke="#b8860b" strokeWidth="1" strokeDasharray="5 4" opacity="0.4">
                  <animate attributeName="stroke-dashoffset" from="60" to="0" dur="3.5s" begin="0.5s" repeatCount="indefinite" />
                </path>

                {/* Hub dots */}
                <circle cx="240" cy="132" r="4" fill="#b8860b" opacity="0.9" />
                <circle cx="360" cy="128" r="4" fill="#b8860b" opacity="0.9" />
                <circle cx="255" cy="178" r="3.5" fill="#b8860b" opacity="0.8" />
                <circle cx="350" cy="172" r="3.5" fill="#b8860b" opacity="0.8" />
                <circle cx="300" cy="222" r="3.5" fill="#b8860b" opacity="0.7" />

                {/* Ambient glow dots */}
                <circle cx="240" cy="132" r="10" fill="#b8860b" opacity="0.1" />
                <circle cx="360" cy="128" r="10" fill="#b8860b" opacity="0.1" />

                {/* Title text overlay */}
                <text
                  x="300"
                  y="356"
                  textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif"
                  fontSize="9"
                  fill="rgba(184,134,11,0.4)"
                  letterSpacing="0.22em"
                >
                  180+ COUNTRIES CONNECTED
                </text>
              </svg>
            </div>
            <div className="content-card-body">
              <span className="card-tag">Global Trade Intelligence</span>
              <div className="card-title">
                Globalisation holds firm at a record level — what that means for your freight
              </div>
              <a href="#" className="card-link">
                Read the report →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi-section">
        <div className="testi-inner">
          <h2 className="section-title r">
            Quiet confidence <em>at scale.</em>
          </h2>
          <div className="testi-grid">
            <div className="testi-card r">
              <div className="testi-stars">
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
              </div>
              <div className="testi-quote">
                Royal Express handled our pharmaceutical trial materials across four continents with an
                unblemished cold-chain record. The GDP documentation was immaculate. We wouldn't use anyone
                else.
              </div>
              <div className="testi-person">James Whitfield — VP Supply Chain</div>
              <div className="testi-company">Global Pharma Solutions, London</div>
            </div>
            <div className="testi-card r d1">
              <div className="testi-stars">
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
              </div>
              <div className="testi-quote">
                We moved manufacturing to Shenzhen and needed a freight partner who could handle the
                complexity. Royal Express has a named person on every shipment. That accountability is rare
                in this industry.
              </div>
              <div className="testi-person">Amara Osei — Head of Operations</div>
              <div className="testi-company">Volta Electronics, Accra</div>
            </div>
            <div className="testi-card r d2">
              <div className="testi-stars">
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
              </div>
              <div className="testi-quote">
                Three years. Four hundred shipments. Two customs disputes handled flawlessly. Royal Express
                doesn't promise what they can't deliver — which is exactly what you need when the cargo
                matters.
              </div>
              <div className="testi-person">Lena Fischer — Procurement Director</div>
              <div className="testi-company">Rheinmetall Industrial, Frankfurt</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <div className="faq-inner">
          <div className="r">
            <h2 className="faq-sidebar-title">
              Common <em>questions.</em>
            </h2>
            <p className="faq-sidebar-body">
              Everything you need to make an informed decision about your next shipment, answered directly,
              without the marketing language.
            </p>
            <button className="btn-gold-outline" onClick={handleScrollToCta}>
              Get a Quote
            </button>
          </div>
          <div className="r d2">
            <div className={`faq-item ${openFaq === 0 ? 'open' : ''}`} onClick={() => toggleFaq(0)}>
              <div className="faq-q">
                How quickly can I get a freight quote?
                <span className="faq-icon">{openFaq === 0 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                Binding quotes are issued within 4 business hours. For urgent shipments, call our operations line
                for a quote within 30 minutes. Every quote we send is the price you pay — no hidden fees, no fuel
                surcharge surprises.
              </div>
            </div>
            <div className={`faq-item ${openFaq === 1 ? 'open' : ''}`} onClick={() => toggleFaq(1)}>
              <div className="faq-q">
                Do you handle customs clearance?
                <span className="faq-icon">{openFaq === 1 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                Yes. Royal Express operates licensed customs brokerage in 68 markets. We handle all
                documentation, duty calculation, and clearance submissions. For regulated goods our compliance
                team reviews and advises before shipment.
              </div>
            </div>
            <div className={`faq-item ${openFaq === 2 ? 'open' : ''}`} onClick={() => toggleFaq(2)}>
              <div className="faq-q">
                Is my cargo insured during transit?
                <span className="faq-icon">{openFaq === 2 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                All Royal Express shipments are covered up to £2M per consignment under our marine cargo policy.
                Extended coverage is available for high-value or project cargo. Our policy covers all-risk from
                origin warehouse to destination.
              </div>
            </div>
            <div className={`faq-item ${openFaq === 3 ? 'open' : ''}`} onClick={() => toggleFaq(3)}>
              <div className="faq-q">
                How does real-time tracking work?
                <span className="faq-icon">{openFaq === 3 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                Every shipment receives a unique tracking number accessible on our portal without login. GPS
                position updates every 15 minutes for road freight. Air and sea are updated at each milestone.
                Email and SMS alerts are configured at booking.
              </div>
            </div>
            <div className={`faq-item ${openFaq === 4 ? 'open' : ''}`} onClick={() => toggleFaq(4)}>
              <div className="faq-q">
                Can you handle emergency or last-minute shipments?
                <span className="faq-icon">{openFaq === 4 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                Yes. Our emergency freight desk operates 24/7. We maintain charter flight relationships and
                expedited trucking capacity on major corridors. Call our emergency line — response under 20
                minutes, guaranteed.
              </div>
            </div>
            <div className={`faq-item ${openFaq === 5 ? 'open' : ''}`} onClick={() => toggleFaq(5)}>
              <div className="faq-q">
                What cargo types do you specialise in?
                <span className="faq-icon">{openFaq === 5 ? '−' : '+'}</span>
              </div>
              <div className="faq-a">
                General cargo, project cargo, pharmaceutical (GDP-certified), dangerous goods (IATA Class 1–9),
                oversized and out-of-gauge, perishables, fine art, and high-value goods. We have dedicated handling
                protocols for each category.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="cta-inner">
          <div>
            <span className="cta-eyebrow r">Ready to ship?</span>
            <h2 className="cta-h1 r d1">
              Move what matters,
              <br />
              <em>with intent.</em>
            </h2>
            <p className="cta-body r d2">
              Join 4,200+ businesses that trust Royal Express with their most critical cargo. A named
              operator. A binding quote. A guarantee you can hold us to.
            </p>
          </div>
          <div className="cta-box r d3">
            <div className="cta-box-label">Average quote response time</div>
            <div className="cta-time">4 hrs</div>
            <div className="cta-time-sub">Binding price · Named operator assigned · No hidden charges</div>
            <button className="btn-white" onClick={() => alert('Connect your quote form or CRM here')}>
              Request a Freight Quote
            </button>
            <button className="btn-outline-white" onClick={() => alert('Connect your phone or live chat here')}>
              Speak to an Operator — 24/7
            </button>
            <div className="guarantees">
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>Free binding quote
              </div>
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>Named operator
              </div>
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>£2M cargo insurance
              </div>
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>No hidden charges
              </div>
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>24/7 support
              </div>
              <div className="guarantee">
                <span className="guarantee-tick">✓</span>180+ countries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div className="logo-mark" style={{ width: '36px', height: '36px' }}>
                  <div className="logo-initials" style={{ fontSize: '14px' }}>
                    RE
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--f-serif)', fontSize: '17px', fontWeight: 700, color: 'var(--ink)' }}>
                    Royal Express
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--ink4)',
                      fontFamily: 'var(--f-sans)',
                    }}
                  >
                    Global Freight & Logistics
                  </div>
                </div>
              </div>
              <p className="footer-brand-tagline">
                Precision freight across 180+ countries since 1994. Air, sea, road, and rail — unified under
                one account manager, one standard, one guarantee.
              </p>
            </div>
            <div>
              <div className="footer-col-title">Quick Links</div>
              <ul className="footer-links">
                <li>
                  <a href="#">Customer Service</a>
                </li>
                <li>
                  <a href="#">Track a Shipment</a>
                </li>
                <li>
                  <a href="#">Developer Tools</a>
                </li>
                <li>
                  <a href="#">Get a Quote</a>
                </li>
                <li>
                  <a href="#">For Business</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Our Divisions</div>
              <ul className="footer-links">
                <li>
                  <a href="#">Royal Express</a>
                </li>
                <li>
                  <a href="#">Global Forwarding</a>
                </li>
                <li>
                  <a href="#">Specialised Logistics</a>
                </li>
                <li>
                  <a href="#">Other Divisions</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Company</div>
              <ul className="footer-links">
                <li>
                  <a href="#">About Royal Express</a>
                </li>
                <li>
                  <a href="#">Newsroom</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
                <li>
                  <a href="#">Investors</a>
                </li>
                <li>
                  <a href="#">Sustainability</a>
                </li>
                <li>
                  <a href="#">Brand & Technology</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Contact</div>
              <ul className="footer-links">
                <li>
                  <a href="#">+1 800 769 2539</a>
                </li>
                <li>
                  <a href="#">ops@royalexpress.com</a>
                </li>
                <li>
                  <a href="#" style={{ marginTop: '6px', display: 'block' }}>
                    London — HQ
                  </a>
                </li>
                <li>
                  <a href="#">Dubai — Hub</a>
                </li>
                <li>
                  <a href="#">Singapore — Hub</a>
                </li>
                <li>
                  <a href="#">Lagos — West Africa</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">
              © 2025 Royal Express Freight Ltd. All rights reserved. Registered in England & Wales No.
              3842716
            </div>
            <div className="footer-legal">
              <a href="#">Privacy Notice</a>
              <a href="#">Legal Notice</a>
              <a href="#">Terms of Use</a>
              <a href="#">Cookie Settings</a>
              <a href="#">Modern Slavery Act</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
