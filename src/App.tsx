import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu, X, Globe, Instagram, Facebook,
  ArrowUpRight, Sparkles, Heart, Clock,
  MapPin, Phone, Star
} from "lucide-react";

import HeroScene from "./components/HeroScene";
import Reveal from "./components/Reveal";
import { services, gallery, testimonials } from "./data";
import { config } from "./config";

export default function App() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const isArabic = language === "ar";

  const content = {
    home: isArabic ? "الرئيسية" : "Home",
    about: isArabic ? "عن المركز" : "About",
    services: isArabic ? "خدماتنا" : "Services",
    gallery: isArabic ? "معرضنا" : "Gallery",
    contact: isArabic ? "تواصلي معنا" : "Contact",
    book: isArabic ? "احجزي موعدك" : "Book Appointment",
    eyebrow: isArabic ? "عالم من الجمال والأناقة" : "THE ART OF BEAUTY",
    title: isArabic ? "جمالكِ، حكاية تستحق أن تُروى" : "Beauty is an art. You are the masterpiece.",
    description: isArabic
      ? "اكتشفي تجربة استثنائية تجمع بين العناية الفاخرة والجمال الطبيعي والاهتمام بكل التفاصيل."
      : "Discover an extraordinary beauty experience where luxury care meets natural elegance and every detail matters.",
    discover: isArabic ? "اكتشفي عالمنا" : "Discover More",
    aboutTitle: isArabic ? "الجمال يبدأ من هنا" : "Where Beauty Meets Elegance",
    aboutText: isArabic
      ? "في إلورا، نؤمن بأن الجمال ليس مجرد مظهر، بل تجربة متكاملة من الثقة والراحة والعناية. نقدم لكِ عالماً من الخدمات المصممة لتمنحكِ لحظات استثنائية."
      : "At ÉLORA, we believe beauty is more than appearance. It is a complete experience of confidence, comfort and care. We create exceptional moments through personalized beauty services.",
    serviceTitle: isArabic ? "خدماتنا المميزة" : "Our Signature Services",
    serviceText: isArabic
      ? "عناية استثنائية مصممة خصيصاً لكِ."
      : "Exceptional treatments, thoughtfully designed for you.",
    galleryTitle: isArabic ? "تفاصيل تصنع الفرق" : "The Beauty Experience",
    galleryText: isArabic
      ? "لحظات من عالم الجمال."
      : "A glimpse into our world of beauty.",
    reviewsTitle: isArabic ? "ماذا تقول عميلاتنا؟" : "Words of Appreciation",
    contactTitle: isArabic ? "ابدئي رحلتكِ معنا" : "Your Beauty Journey Starts Here",
    contactText: isArabic
      ? "نحن هنا لنمنحكِ تجربة تستحقينها."
      : "We are here to give you the experience you deserve.",
    footer: isArabic
      ? "الجمال في كل تفصيل."
      : "Beauty in every detail."
  };

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const bookLink = `https://wa.me/${config.whatsapp}`;

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className={isArabic ? "rtl" : "ltr"}>

      <header className="navbar">
        <a className="logo" href="#home" onClick={(e) => {
          e.preventDefault();
          goTo("home");
        }}>
          ÉLORA<span>.</span>
          <small>BEAUTY CENTER</small>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            ["home", content.home],
            ["about", content.about],
            ["services", content.services],
            ["gallery", content.gallery],
            ["contact", content.contact]
          ].map(([id, label]) => (
            <button key={id} onClick={() => goTo(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="language-button"
            onClick={() => setLanguage(isArabic ? "en" : "ar")}
            aria-label="Change language"
          >
            <Globe size={16} />
            {isArabic ? "EN" : "AR"}
          </button>

          <a className="nav-book" href={bookLink} target="_blank" rel="noreferrer">
            {content.book}
            <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow">
              <Sparkles size={15} /> {content.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1>{content.title}</h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p>{content.description}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="hero-actions">
              <button className="gold-button" onClick={() => goTo("services")}>
                {content.discover}
                <ArrowUpRight size={17} />
              </button>
              <a className="text-link" href={bookLink} target="_blank" rel="noreferrer">
                {content.book}
              </a>
            </div>
          </Reveal>

          <div className="hero-bottom">
            <span>01 / 04</span>
            <div className="hero-line" />
            <span>ÉLORA EXPERIENCE</span>
          </div>
        </div>

        <div className="hero-visual">
          <HeroScene />
          <div className="hero-orbit-label">
            <Sparkles size={14} />
            <span>PURE ELEGANCE</span>
          </div>
          <div className="hero-number">01</div>
        </div>

        <div className="vertical-note">THE ART OF SELF CARE</div>
      </section>

      <section id="about" className="about-section section-pad">
        <Reveal>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&q=85"
              alt="Luxury beauty salon interior"
            />
            <div className="image-caption">
              <span>ÉLORA</span>
              <small>YOUR BEAUTY DESTINATION</small>
            </div>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <span className="eyebrow">01 — ABOUT US</span>
            <h2>{content.aboutTitle}</h2>
            <p>{content.aboutText}</p>
            <div className="about-features">
              <div><Sparkles /> <span>{isArabic ? "عناية مميزة" : "Premium Care"}</span></div>
              <div><Heart /> <span>{isArabic ? "اهتمام شخصي" : "Personal Attention"}</span></div>
              <div><Star /> <span>{isArabic ? "جودة استثنائية" : "Exceptional Quality"}</span></div>
            </div>
            <button className="outline-button" onClick={() => goTo("contact")}>
              {content.contact}
              <ArrowUpRight size={16} />
            </button>
          </Reveal>
        </div>
      </section>

      <section id="services" className="services-section section-pad">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">02 — WHAT WE OFFER</span>
            <h2>{content.serviceTitle}</h2>
            <p>{content.serviceText}</p>
          </div>
        </Reveal>

        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <article className="service-card">
                <div className="service-image">
                  <img src={service.image} alt={service.title[language]} loading="lazy" />
                  <span className="service-number">0{index + 1}</span>
                </div>
                <div className="service-info">
                  <span>{service.category[language]}</span>
                  <h3>{service.title[language]}</h3>
                  <p>{service.description[language]}</p>
                  <a href={bookLink} target="_blank" rel="noreferrer">
                    {content.book} <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="quote-section">
        <Reveal>
          <Sparkles className="quote-icon" />
          <h2>
            {isArabic
              ? "امنحي نفسكِ لحظة من الجمال."
              : "Take a moment. Make it beautiful."}
          </h2>
          <span>ÉLORA BEAUTY CENTER</span>
        </Reveal>
      </section>

      <section id="gallery" className="gallery-section section-pad">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">03 — OUR WORLD</span>
            <h2>{content.galleryTitle}</h2>
            <p>{content.galleryText}</p>
          </div>
        </Reveal>

        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <Reveal key={image.src} delay={index * 0.08}>
              <div className={`gallery-item gallery-item-${index + 1}`}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <span>{image.label[language]}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="testimonials-section section-pad">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">04 — TESTIMONIALS</span>
            <h2>{content.reviewsTitle}</h2>
          </div>
        </Reveal>

        <div className="review-grid">
          {testimonials.map((item, index) => (
            <Reveal key={index} delay={index * 0.12}>
              <article className="review-card">
                <div className="stars">★★★★★</div>
                <p>"{item.quote[language]}"</p>
                <strong>{item.name}</strong>
                <small>{item.role[language]}</small>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <Reveal>
          <span className="eyebrow">05 — GET IN TOUCH</span>
          <h2>{content.contactTitle}</h2>
          <p>{content.contactText}</p>
          <a href={bookLink} target="_blank" rel="noreferrer" className="gold-button">
            {content.book} <ArrowUpRight size={17} />
          </a>
        </Reveal>

        <div className="contact-details">
          <div><MapPin /> <span>{config.address}</span></div>
          <div><Phone /> <span>{config.phone}</span></div>
          <div><Clock /> <span>{config.hours}</span></div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <a className="logo" href="#home">ÉLORA<span>.</span></a>
          <p>{content.footer}</p>
        </div>

        <div className="social-links">
          <a href={config.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          <a href={config.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
        </div>

        <span className="copyright">
          © {new Date().getFullYear()} ÉLORA BEAUTY CENTER. ALL RIGHTS RESERVED.
        </span>
      </footer>
    </main>
  );
    }
