import { useEffect, useMemo, useState } from 'react';
import {
  coachingPackages,
  events,
  galleryImages,
  getNextMasterclassTimestamp,
  mapEmbedUrl,
  masterclassLink,
  masterclassTitle,
  products,
  reviews,
  whatsappLink,
} from './data/siteContent';
import TicketPopup from './components/TicketPopup';

const formatCurrency = (value) => value.toLocaleString('en-US');

function App() {
  const masterclassTimestamp = useMemo(() => getNextMasterclassTimestamp(), []);
  const [countdown, setCountdown] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  const [flash, setFlash] = useState(null);
  const [showPopup, setShowPopup] = useState(true);
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const masterclassIso = useMemo(
    () => new Date(masterclassTimestamp).toISOString(),
    [masterclassTimestamp]
  );

  useEffect(() => {
    const updateCountdown = () => {
      const distance = masterclassTimestamp - Date.now();
      if (distance <= 0) {
        setCountdown({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00',
        });
        return;
      }
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      setCountdown({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [masterclassTimestamp]);

  useEffect(() => {
    const shareBtn = document.querySelector('[data-action="share"]');
    if (!shareBtn) {
      return;
    }
    const handleShare = async () => {
      if (!navigator.share) {
        shareBtn.classList.add('disabled');
        return;
      }
      try {
        await navigator.share({ title: document.title, url: window.location.href });
      } catch (error) {
        console.warn('Share canceled or failed', error);
      }
    };
    shareBtn.addEventListener('click', handleShare);
    return () => shareBtn.removeEventListener('click', handleShare);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showPopup ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showPopup]);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    setFlash({
      category: 'success',
      message: 'You are in! Look out for masterclass updates soon.',
    });
    event.target.reset();
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    setFlash({
      category: 'success',
      message: 'Thank you for sharing your experience!',
    });
    event.target.reset();
  };

  const handleFlashClose = () => setFlash(null);
  const handlePopupClose = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && <TicketPopup isOpen={showPopup} onClose={handlePopupClose} />}
      <div className="page-wrapper">
        {flash && (
          <div className="flash-wrapper container mt-4">
            <div className={`alert alert-${flash.category} alert-dismissible fade show`} role="alert">
              {flash.message}
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="alert"
                aria-label="Close"
                onClick={handleFlashClose}
              ></button>
            </div>
          </div>
        )}
        <div id="top"></div>
        <nav className="navbar navbar-expand-lg navbar-light custom-navbar fixed-top">
          <div className="container">
            <a className="navbar-brand fw-semibold" href="#top">
              Keith Muoki Coaching
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
              <ul className="navbar-nav gap-lg-4 text-uppercase">
                <li className="nav-item">
                  <a className="nav-link" href="https://paystack.shop/coaching-sessions">
                    Private Coaching
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="https://paystack.shop/masterclasses">
                    Join Masterclass
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="https://paystack.shop/books-and-courses">
                    Books &amp; Courses
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <section id="hero" className="hero-section d-flex align-items-center">
          <div className="overlay"></div>
          <div className="container position-relative">
            <div className="row hero-split align-items-center g-5 g-xl-6">
              <div className="col-12 col-lg-6">
                <div className="hero-panel">
                  <p className="hero-eyebrow text-uppercase">Keith Muoki Coaching</p>
                  <h1 className="hero-headline">Transform Your Life With One-on-One Coaching That Actually Works</h1>
                  <p className="hero-subhead">
                    Personalized sessions designed to help you break negative patterns, think with clarity, rebuild confidence, strengthen emotional intelligence, elevate your income potential, and take full control of your life with purpose and direction.
                  </p>
                  <div className="hero-cta d-flex flex-column flex-sm-row gap-3">
                    <a href="https://calendly.com/keithmuoki" className="btn btn-lg btn-gold">
                      Private Coaching
                    </a>
                    <a href="https://paystack.shop/masterclasses" className="btn btn-lg btn-outline-gold">
                      Join Masterclass
                    </a>
                    <a href="https://paystack.shop/books-and-courses" className="btn btn-lg btn-outline-gold">
                      Shop Now
                    </a>
                  </div>
                  <div className="hero-divider"></div>
                  <div className="hero-contact-card p-4 rounded-4">
                    <h3 className="hero-contact-title fw-semibold mb-3">Connect with Keith</h3>
                    <div className="hero-contact-details">
                      <div className="hero-contact-item">
                        <span className="hero-contact-label">Phone &amp; Coaching Inquiries</span>
                        <a href="tel:+254705960183">+254 705 960 183</a>
                      </div>
                      <div className="hero-contact-item">
                        <span className="hero-contact-label">Chat on WhatsApp</span>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                          +254 101 887 581
                        </a>
                      </div>
                      <div className="hero-contact-item">
                        <span className="hero-contact-label">Adverts</span>
                        <a href="tel:+254750886617">+254 750 886 617</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="hero-gallery">
                  <div className="hero-card hero-card--primary">
                    <img src="/img/keith_260.JPG" alt="Keith Muoki speaking on stage" className="hero-card-img" />
                    <div className="hero-card-label">keithmuoki.com</div>
                  </div>
                  {/*  <div
                    className="hero-card hero-card--secondary"
                    style={{
                      background: 'linear-gradient(135deg, rgba(201, 166, 70, 0.9), rgba(12, 40, 110, 0.9))',
                      transform: 'rotate(-4deg)',
                    }}
                  >
                   <div className="hero-card-body">
                      <span className="hero-card-tag">Masterclasses</span>
                      <p>Live activation experiences across Africa.</p>
                    </div>
                  </div>*/}
                  {/*<div
                    className="hero-card hero-card--secondary"
                    style={{
                      background: 'linear-gradient(135deg, rgba(35, 130, 235, 0.9), rgba(9, 22, 58, 0.9))',
                      transform: 'rotate(5deg)',
                    }}
                  >
                    <div className="hero-card-body">
                      <span className="hero-card-tag">Momentum Pods</span>
                      <p>Weekly accountability sprints for founders.</p>
                    </div>
                  </div>*/}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="coaching" className="section-padding">
          <div className="container">
            <div className="row mb-5">
              <div className="col-lg-8">
                <h2 className="section-title">Private Coaching Session</h2>
              </div>
            </div>
            <div className="row g-4">
              {coachingPackages.map((packageItem) => (
                <div key={packageItem.name} className="col-12 col-md-6 col-lg-4">
                  <div className="card h-100 coaching-card">
                    <div className="coaching-card-image">
                      <img src={`/img/${packageItem.image}`} alt={`${packageItem.name} promotional image`} className="coaching-card-img" />
                    </div>
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title mb-1">{packageItem.name}</h5>
                      <p className="text-muted small mb-3">{packageItem.duration}</p>
                      <p className="card-text">{packageItem.description}</p>
                      <ul className="list-unstyled mt-3 mb-4">
                        {packageItem.features.map((feature) => (
                          <li key={feature}>&bull; {feature}</li>
                        ))}
                      </ul>
                      <div className="pricing-display mb-3">
                        <span className="price-kes">{packageItem.priceLabel}</span>
                        <span className="price-usd">USD {packageItem.priceUsd}</span>
                      </div>
                      <div className="d-grid gap-2 mt-auto">
                        <a href={packageItem.paystackLink} className="btn btn-gold" target="_blank" rel="noopener noreferrer">
                          Mpesa Checkout
                        </a>
                        <a href={packageItem.calendlyLink} className="btn btn-outline-gold" target="_blank"
                          rel="noopener noreferrer">
                          Stripe Checkout
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="products" className="section-padding">
          <div className="container">
            <div className="row justify-content-between align-items-center mb-4">
              <div className="col-lg-7">
                <h2 className="section-title">Books &amp; Courses</h2>
                <p className="section-subtitle">Curated tools for deep, lasting transformation across every dimension of your
                life.</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a className="text-decoration-none" href="#newsletter">
                  Join the newsletter for new releases &rarr;
                </a>
              </div>
            </div>
            <div className="row g-4">
              {products.map((product) => (
                <div key={product.title} className="col-12 col-md-6 col-lg-4">
                  <div className="card product-card h-100">
                    <div className="ratio ratio-4x3">
                      <img src={`/img/${product.image}`} className="card-img-top" alt={`${product.title} cover`} />
                    </div>
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{product.title}</h5>
                      <p className="card-text text-muted small">{product.description}</p>
                      <div className="mt-auto">
                        <div className="price mb-3">
                          <span className="price-kes">KES {formatCurrency(product.priceKes)}</span>
                          <span className="price-usd">USD {formatCurrency(product.priceUsd)}</span>
                        </div>
                        <a href="https://paystack.shop/books-and-courses" className="btn btn-gold w-100" target="_blank"
                          rel="noopener noreferrer">
                          Buy Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="masterclass" className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <h2 className="section-title">Friday Masterclass</h2>
                <p className="fw-semibold text-uppercase text-muted mb-3">{masterclassTitle}</p>
                <p className="section-subtitle mb-4">
                  Join Keith Muoki&apos;s powerful 2-hour live Zoom Masterclass every Friday at 8 PM EAT.
                </p>
                <p className="mb-4">
                  This group session is tailored for extreme mindset realignment, business clarity, relationship wisdom, and spiritual growth,
                  delivered unapologetically, undiluted, and uncensored with divine depth and practical power.
                </p>
                <p className="text-muted">Come ready to learn, be transformed, and awaken your highest self.</p>
                <div className="countdown" data-masterclass-time={masterclassIso}>
                  <div className="countdown-item">
                    <span className="countdown-number" id="days">
                      {countdown.days}
                    </span>
                    <span className="countdown-label">Days</span>
                  </div>
                  <div className="countdown-item">
                    <span className="countdown-number" id="hours">
                      {countdown.hours}
                    </span>
                    <span className="countdown-label">Hours</span>
                  </div>
                  <div className="countdown-item">
                    <span className="countdown-number" id="minutes">
                      {countdown.minutes}
                    </span>
                    <span className="countdown-label">Minutes</span>
                  </div>
                  <div className="countdown-item">
                    <span className="countdown-number" id="seconds">
                      {countdown.seconds}
                    </span>
                    <span className="countdown-label">Seconds</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 text-lg-end">
                <div className="masterclass-card p-4 rounded-4">
                  <p className="mb-2 fw-semibold">Every Friday at 8:00 PM EAT</p>
                  <p className="text-muted small">
                    You will receive the Zoom link and workbook immediately after securing your spot.
                  </p>
                  <a href={masterclassLink} className="btn btn-gold btn-lg w-100" target="_blank" rel="noopener noreferrer">
                    Reserve Your Spot
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="events" className="section-padding">
          <div className="container">
            <div className="row mb-5">
              <div className="col-lg-8">
                <h2 className="section-title">Upcoming Live Events Across Africa</h2>
                <p className="section-subtitle">Join Keith on tour as he activates leaders throughout the continent.</p>
              </div>
            </div>
            <div className="timeline">
              {events.map((event) => (
                <div key={event.title} className="timeline-card">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h5>{event.title}</h5>
                    <p className="mb-1 fw-semibold">
                      {event.date} - {event.city}
                    </p>
                    <p className="text-muted mb-3">{event.summary}</p>
                    <a href={event.waitlistLink} className="btn btn-outline-gold" target="_blank" rel="noopener noreferrer">
                      Join Waitlist / Buy Early Ticket
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="reviews" className="section-padding">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-6">
                <h2 className="section-title">Community Stories</h2>
                <p className="section-subtitle">
                  See how Keith&apos;s coaching is unlocking growth for leaders across Africa and the diaspora.
                </p>
                <div className="d-flex flex-column gap-4">
                  {reviews.map((review) => (
                    <article key={review.name} className="card border-0 shadow-lg bg-white bg-opacity-75 rounded-4">
                      <div className="card-body p-4">
                        <div className="d-flex align-items-center mb-3">
                          <div
                            className="rounded-circle bg-success-subtle text-dark fw-semibold d-inline-flex align-items-center justify-content-center me-3"
                            style={{ width: '52px', height: '52px' }}
                          >
                            {review.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="mb-0 fw-semibold">{review.name}</p>
                            <p className="text-uppercase text-muted small mb-0">{review.createdAt}</p>
                          </div>
                        </div>
                        <p className="mb-0">{review.message}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card border-0 shadow-lg bg-white bg-opacity-75 rounded-4">
                  <div className="card-body p-4">
                    <h3 className="h4 fw-semibold mb-3">Leave a Review</h3>
                    <p className="text-muted small mb-4">Tell us how Keith&apos;s coaching or resources have transformed you.</p>
                    <form onSubmit={handleReviewSubmit}>
                      <input type="hidden" name="form_type" value="review" />
                      <div className="mb-3">
                        <label htmlFor="review_name" className="form-label">
                          Name
                        </label>
                        <input type="text" className="form-control" id="review_name" name="review_name" placeholder="Your name" required />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="review_email" className="form-label">
                          Email (optional)
                        </label>
                        <input type="email" className="form-control" id="review_email" name="review_email" placeholder="you@example.com" />
                      </div>
                      <div className="mb-4">
                        <label htmlFor="review_message" className="form-label">
                          Your Experience
                        </label>
                        <textarea className="form-control" id="review_message" name="review_message" rows="4" placeholder="Share your transformation story" required></textarea>
                      </div>
                      <div className="d-grid">
                        <button type="submit" className="btn btn-gold">
                          Submit Review
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="testimonial-gallery" className="section-padding testimonial-gallery-section">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">Transformation In Focus</h2>
              <p className="section-subtitle">Real stories from the community captured at events, sessions, and masterclasses.</p>
            </div>
            <div className="testimonial-gallery">
              {galleryImages.map((image) => (
                <figure key={image} className="testimonial-gallery-item">
                  <img src={`/img/${image}`} alt="Community testimonial" />
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section id="newsletter" className="section-padding">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2 className="section-title">Get Weekly Coaching Power In Your Inbox</h2>
                <p className="section-subtitle">Simple, practical insights on money, mindset, and relationships so you can make better decisions, earn more, and live with clarity.</p>
              </div>
              <div className="col-lg-6">
                <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                  <input type="hidden" name="form_type" value="newsletter" />
                  <div className="input-group input-group-lg">
                    <input type="email" className="form-control" name="newsletter_email" placeholder="Enter your email" aria-label="Email address" required />
                    <button className="btn btn-gold" type="submit">Join</button>
                  </div>
                  <p className="form-hint text-muted mt-2">We respect your privacy. Unsubscribe at any time.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section id="cta" className="cta-banner text-center">
          <div className="overlay"></div>
          <div className="container position-relative">
            <h2 className="display-6 fw-semibold mb-4">Transform Your Life Today</h2>
            <p className="lead mb-4">The future you deserve is built from the decisions you make now.</p>
            <a href="https://linktr.ee/keithmuoki" className="btn btn-lg btn-gold">Start Your Journey</a>
          </div>
        </section>
        <footer className="footer">
          <div className="container py-5">
            <div className="row g-4">
              <div className="col-md-4">
                <h5 className="fw-semibold mb-3">Connect with Keith</h5>
                <p className="mb-1">
                  Phone: <a href="tel:+254705960183" className="text-decoration-none">+254705960183</a>
                </p>
                <p className="mb-1">
                  Email: <a href="mailto:hello@keithmuoki.com" className="text-decoration-none">coaching@keithmuoki.com</a>
                </p>
                <p className="mb-1">
                  WhatsApp: <a href="https://wa.me/254705960183" target="_blank" rel="noopener noreferrer" className="text-decoration-none">+254705960183</a>
                </p>
                <div className="social-icons mt-3">
                  <a href="https://instagram.com/keithmuoki" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="https://www.facebook.com/keithmuoki" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href="https://www.tiktok.com/@keith.muoki4" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                    <i className="bi bi-tiktok"></i>
                  </a>
                  <a href="https://www.linkedin.com/in/keithmuoki" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href="https://www.youtube.com/@keithmuoki" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <i className="bi bi-youtube"></i>
                  </a>
                </div>
              </div>
              <div className="col-md-4">
                <h5 className="fw-semibold mb-3">Visit Our HQ</h5>
                <p className="mb-3 text-muted">
                  Kujua Point LLC<br />
                  La Marina Road, Marina Creek<br />
                  Mtwapa, Kenya
                </p>
                <div className="ratio ratio-4x3 rounded overflow-hidden">
                  <iframe src={mapEmbedUrl} title="Kujua Point LLC location" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
              </div>
              <div className="col-md-4">
                <h5 className="fw-semibold mb-3">Office Hours</h5>
                <p className="mb-1">Mon - Fri: 10:00 AM - 6:00 PM EAT</p>
                <p className="mb-1">Saturday: 10:00 AM - 2:00 PM EAT</p>
                <p className="text-muted small mt-3">&copy; {currentYear} Keith Muoki . All Rights Reserved.</p>
              </div>
            </div>
            <p>MWM</p>
          </div>
        </footer>
      </div>
      <button
        className="quick-actions-toggle"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#quickActions"
        aria-controls="quickActions"
        aria-label="Open quick actions"
      >
        <i className="bi bi-list"></i>
      </button>
      <div className="offcanvas offcanvas-end quick-actions-offcanvas" tabIndex="-1" id="quickActions" aria-labelledby="quickActionsLabel">
        <div className="offcanvas-header">
          <div>
            <h5 className="offcanvas-title" id="quickActionsLabel">
              Explore
            </h5>
            <p className="text-muted small mb-0">Navigate and connect with Keith Muoki</p>
          </div>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body d-flex flex-column gap-4">
          <nav>
            <ul className="quick-actions-nav list-unstyled mb-0">
              <li>
                <a className="quick-actions-link" href="/">
                  <i className="bi bi-house"></i> Home
                </a>
              </li>
              <li className="quick-actions-collapse">
                <button
                  className="quick-actions-link quick-actions-link--toggle"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#quickActionsCategory"
                  aria-expanded="false"
                  aria-controls="quickActionsCategory"
                >
                  <i className="bi bi-grid"></i> Category <i className="bi bi-chevron-down ms-auto"></i>
                </button>
                <div className="collapse" id="quickActionsCategory">
                  <a className="quick-actions-sublink" href="#products">
                    Products
                  </a>
                </div>
              </li>
              <li>
                <a className="quick-actions-link" href="https://www.keithmuoki.com" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-globe"></i> Visit Keith Muoki - Official Website
                </a>
              </li>
            </ul>
          </nav>
          <div className="quick-actions-divider"></div>
          <ul className="quick-actions-nav list-unstyled mb-0">
            <li>
              <a className="quick-actions-link" href="#reviews">
                <i className="bi bi-chat-quote"></i> Leave a Review
              </a>
            </li>
            <li>
              <a className="quick-actions-link" href="https://facebook.com/keithmuokicoaching" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-facebook"></i> Facebook
              </a>
            </li>
            <li>
              <a className="quick-actions-link" href="https://instagram.com/keithmuoki" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram"></i> Instagram
              </a>
            </li>
            <li>
              <a className="quick-actions-link" href="https://wa.me/+254101887581" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-whatsapp"></i> WhatsApp
              </a>
            </li>
            <li>
              <button className="quick-actions-link btn-link quick-actions-action" type="button" data-action="share">
                <i className="bi bi-share"></i> Share
              </button>
            </li>
          </ul>
        </div>
      </div>
      <a href={whatsappLink} className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <i className="bi bi-whatsapp"></i>
      </a>
    </>
  );
}
export default App;
