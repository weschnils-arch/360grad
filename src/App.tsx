import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Moon, Sun, Star, Quote, ChevronDown, Check, Menu, X, Mail, Phone } from 'lucide-react';
import auraLux2 from './assets/AuraLux2.jpg';
import auraLux4 from './assets/AuraLux4.jpg';
import kindheitswunde from './assets/kindheitswunde.jpg';
import author1 from './assets/testimonials/author1.jpg';
import author2 from './assets/testimonials/author2.jpg';
import author3 from './assets/testimonials/author3.jpg';
import './index.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Create stars for the cosmic background
  const [stars, setStars] = useState<any[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 500 }).map((_, i) => {
      const isMilkyWay = Math.random() > 0.4;
      let left, top;
      if (isMilkyWay) {
        // Create a diagonal band across the screen (top-left to bottom-right)
        const pos = Math.random() * 120 - 10; // -10 to 110
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 40;
        left = pos;
        top = pos + spread; // diagonal top-left to bottom-right
      } else {
        left = Math.random() * 100;
        top = Math.random() * 100;
      }

      const colorRoll = Math.random();
      let color = 'var(--star-color)';
      if (isMilkyWay) {
        if (colorRoll > 0.9) color = '#a8c7fa';
        else if (colorRoll > 0.8) color = '#ffd3b6';
        else color = 'rgba(255, 255, 255, 0.8)';
      }

      return {
        id: i,
        left: `${left}vw`,
        top: `${top}vh`,
        size: `${Math.random() * (isMilkyWay ? 2.5 : 1.5) + 0.5}px`,
        duration: `${Math.random() * 6 + 3}s`,
        backgroundColor: color,
        boxShadow: isMilkyWay && Math.random() > 0.7 ? `0 0 ${Math.random() * 5 + 2}px ${color}` : 'none'
      };
    });
    setStars(generatedStars);

    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark-mode');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark-mode');
      setIsDarkMode(true);
    }
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const navLinks = [
    { name: 'Seelenkompass', href: '#dienstleistung' },
    { name: 'Vision', href: '#problem-loesung' },
    { name: 'Dein Weg', href: '#vorteile' },
    { name: 'Erfahrungen', href: '#fallstudien' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  const faqs = [
    {
      question: "Was ist der Seelenkompass?",
      answer: "Der Seelenkompass ist eine besondere Methode, die dein Geburtsdatum als einzigartigen Code für deine Seele verwendet. Auch wenn es auf den ersten Blick der Numerologie ähnelt, ist diese Methode doch anders: Die Zahlen haben hier eine spezielle Bedeutung und bieten eine tiefere Interpretationsebene."
    },
    {
      question: "Für wen ist eine Seelenkompass-Analyse geeignet?",
      answer: "Für jeden, der tiefere Einblicke in seine Lebensaufgabe, seine Beziehungen (Familie & Liebe), seine Persönlichkeitsstrukturen oder alte seelische Blockaden gewinnen möchte. Es ist ein Lichtschalter für mehr Klarheit, wenn du das Gefühl hast, festzustecken oder den tieferen Sinn deines Weges suchst."
    },
    {
      question: "Wie läuft eine Analyse ab?",
      answer: "Du kannst die Analyse schriftlich als detailliertes PDF per E-Mail erhalten (z.B. 88€ für die Lebensaufgabe). Alternativ ist auch ein persönliches Gespräch möglich, bei dem der Preis nach Zeitaufwand abgerechnet wird (80€/Stunde)."
    },
    {
      question: "Brauche ich Vorkenntnisse?",
      answer: "Nein, du benötigst keinerlei astrologische oder numerologische Vorkenntnisse. Die Analyse wird verständlich und einfühlsam aufbereitet, sodass du die Erkenntnisse direkt in deinen Alltag integrieren kannst."
    },
    {
      question: "Kann ich einzelne Module später ergänzen?",
      answer: "Ja, absolut! Du kannst mit einem Fundament wie der Lebensaufgabe starten und später Module wie 'Familie & Partner', 'Frühere Leben' oder deine 'Semesterjahre' hinzufügen."
    }
  ];

  return (
    <div className="app-container">
      {/* 1. HEADER / NAVIGATION */}
      <nav className={`nav-glass ${scrolled ? 'scrolled' : ''}`}>
        <div className="brand-font" style={{ fontSize: '1.5rem', fontWeight: 600 }}>360GRAD</div>

        <div className="nav-links desktop-only">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
          ))}
          <a href="#kontakt" className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Termin vereinbaren</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-panel"
            style={{
              position: 'fixed', top: '70px', left: '1rem', right: '1rem',
              zIndex: 999, display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontSize: '1.1rem', padding: '0.5rem 0', borderBottom: '1px solid var(--glass-border)' }}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="cosmic-bg">
        <div className="milky-way-dust"></div>
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
              backgroundColor: star.backgroundColor,
              boxShadow: star.boxShadow
            }}
          />
        ))}
      </div>

      <div className="rotating-chart">
        <svg viewBox="-10 -10 120 120" className="compass-svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.2" fill="none" opacity="0.3" />
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 3" fill="none" opacity="0.4" />
          <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="0.2" fill="none" opacity="0.3" />
          <circle cx="50" cy="50" r="5" stroke="currentColor" strokeWidth="0.3" fill="none" />
          <path d="M50 5 L52 48 L95 50 L52 52 L50 95 L48 52 L5 50 L48 48 Z" stroke="currentColor" strokeWidth="0.3" fill="currentColor" fillOpacity="0.05" />
          <path d="M50 20 L51.5 48.5 L80 50 L51.5 51.5 L50 80 L48.5 51.5 L20 50 L48.5 48.5 Z" stroke="currentColor" strokeWidth="0.2" fill="none" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.1" opacity="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" opacity="0.5" />
          <text x="50" y="2" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none" className="brand-font" opacity="0.7">N</text>
          <text x="98" y="52" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none" className="brand-font" opacity="0.7">E</text>
          <text x="50" y="102" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none" className="brand-font" opacity="0.7">S</text>
          <text x="2" y="52" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none" className="brand-font" opacity="0.7">W</text>
        </svg>
      </div>

      {/* 2. HERO-SEKTION */}
      <section className="hero-section" id="hero">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="moon-element"></div>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Seelenkompass
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Dein Lichtschalter für mehr Klarheit. Die EINZIGARTIGE Methode in Österreich, die dein Geburtsdatum als einzigartigen Code für deine Seele verwendet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a href="#dienstleistung" className="btn-primary">
            Entdecke deine Reise
          </a>
          <a href="#problem-loesung" className="btn-primary" style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}>
            Mehr Erfahren
          </a>
        </motion.div>
      </section>

      {/* 3. SPEZIFISCHE DIENSTLEISTUNG */}
      <section className="section" id="dienstleistung">
        <motion.div
          className="glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="grid-2">
            <div className="text-content">
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Dein Wegbegleiter fürs Leben</h2>
              <p className="service-desc">
                Der Seelenkompass ist eine besondere Methode, die dein Geburtsdatum als einzigartigen Code für deine Seele verwendet. Diese Zahlen haben eine spezielle Bedeutung und bieten eine tiefere Interpretationsebene.
              </p>

              <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                {['Was ist deine Haupt-Lebensaufgabe?', 'Welche Unterstützung hast du erhalten?', 'In welchen Lebensphasen befindest du dich?', 'Was kannst du aus Ereignissen lernen?'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    <div style={{ background: 'var(--accent-purple-glow)', borderRadius: '50%', padding: '4px', color: 'var(--accent-purple)' }}>
                      <Check size={16} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="btn-primary" style={{ width: 'fit-content' }}>Jetzt Analyse anfragen</a>
            </div>
            <div>
              <img src={auraLux2} alt="AuraLux 2" className="image-panel" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. PROBLEM & LÖSUNG */}
      <section className="section section-dark" id="problem-loesung">
        <motion.div
          className="glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="grid-2">
            <div>
              <img src={kindheitswunde} alt="Kindheitswunden" className="image-panel image-panel-square" style={{ objectFit: 'cover', objectPosition: 'top' }} />
            </div>
            <div className="text-content">
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Enthüllung der Kindheitswunden</h2>
              <p className="service-desc">
                Wusstest du, dass wir alle eine grundlegende Verletzung mit uns tragen, die wir von unseren Eltern erhalten haben?
              </p>
              <p className="service-desc">
                Diese Verletzung beeinflusst nicht nur unser aktuelles Leben und unsere Beziehungen, sondern kann auch ein Hindernis sein — eine Aufgabe, die unser gesamtes Leben beeinflusst. Wenn wir sie nicht erkennen, wird sie uns ein Leben lang behindern.
              </p>
              <p className="service-desc" style={{ color: 'var(--accent-purple)', fontWeight: 500 }}>
                💡 Die Lösung: Wenn wir sie als Chance betrachten, geben wir uns selbst die Möglichkeit, durch die Verarbeitung von ihren Lasten befreit zu werden. Der Seelenkompass zeigt dir diesen Weg der Heilung auf.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. VORTEILE / BENEFITS (Die Module) */}
      <section className="section" id="vorteile">
        <h2 className="section-title">Deine Lebensanalyse Module</h2>
        <motion.div
          className="grid-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Deine Lebensaufgabe</h3>
            <p className="service-desc">
              Unsere Lebensaufgabe, auch als "Mission Zahl" bekannt, zeigt uns, was unsere Hauptaufgabe in diesem Leben ist und wie wir unser Leben am erfülltesten leben können.
            </p>
            <div className="service-price">88€</div>
          </motion.div>

          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Schicksalhafte Beziehungen</h3>
            <p className="service-desc">
              Warum hast du genau die Menschen getroffen, die eine wichtige Rolle in deinem Leben spielen? Was könnt ihr voneinander lernen? Der Seelenkompass gibt dir Antworten.
            </p>
            <div className="service-price">44€</div>
          </motion.div>

          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Botschaft des früheren Lebens</h3>
            <p className="service-desc">
              Der Seelenkompass zeigt auf, wie unser früheres Leben das jetzige beeinflusst und in welchem Hauptthema wir uns in diesem Leben weiterentwickeln müssen.
            </p>
            <div className="service-price">35€</div>
          </motion.div>

          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Deine Lebensphasen</h3>
            <p className="service-desc">
              Das Leben ist in verschiedene Phasen unterteilt. Wenn du weißt, in welcher Phase du dich befindest, kannst du Schwierigkeiten leichter überstehen.
            </p>
            <div className="service-price">35€</div>
          </motion.div>

          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Die Aufgabe des Jahres</h3>
            <p className="service-desc">
              Jedes Jahr hält besondere Herausforderungen bereit. Wenn du die Aufgaben kennst, die das jeweilige Jahr für dich bereithält, kannst du Chancen optimal nutzen.
            </p>
            <div className="service-price">35€</div>
          </motion.div>

          <motion.div className="glass-panel service-card" variants={fadeInUp}>
            <div style={{ marginBottom: '1rem', color: 'var(--accent-purple)' }}><Star size={32} /></div>
            <h3 className="service-title">Familie, Liebe & Persönlichkeit</h3>
            <p className="service-desc">
              Spiegelt dominierende Verhaltensmuster wider. Wähle wichtige Personen deines Lebens, die für deine Entwicklung eine bedeutsame Rolle spielen.
            </p>
            <div className="service-price">88€</div>
          </motion.div>
        </motion.div>
      </section>

      {/* 6. FALLSTUDIEN / TESTIMONIALS */}
      <section className="section" id="fallstudien">
        <h2 className="section-title">Erfahrungen</h2>
        <motion.div
          className="grid-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div className="glass-panel testimonial-card" variants={fadeInUp}>
            <Quote className="quote-icon" />
            <img src={author1} alt="Kerstin R." className="testimonial-avatar" />
            <p className="testimonial-text">
              "Ich war bei Hajni beim Seelenkompass und bin total begeistert! Hajni macht das mit so viel Liebe und man merkt genau, dass es ihre Leidenschaft ist. Der Seelenkompass ist nochmal eine ganz andere Methode die eine andere Klarheit bringt. Ich konnte mich mit so vielen Punkten identifizieren."
            </p>
            <div className="testimonial-author">Kerstin R.</div>
          </motion.div>

          <motion.div className="glass-panel testimonial-card" variants={fadeInUp}>
            <Quote className="quote-icon" />
            <img src={author2} alt="Steffi B." className="testimonial-avatar" />
            <p className="testimonial-text">
              "..., liebe Hanni, danke dir vielmals! Du hast das soo gut und verständlich erklärt. Es hat mich sehr berührt und ich fühle mich viel klarer. Jetzt weiß ich, dass ich für meine Ziele alles schon in mir habe und einfach meinen ersten Schritt machen darf."
            </p>
            <div className="testimonial-author">Steffi B.</div>
          </motion.div>

          <motion.div className="glass-panel testimonial-card" variants={fadeInUp}>
            <Quote className="quote-icon" />
            <img src={author3} alt="Najda D." className="testimonial-avatar" />
            <p className="testimonial-text" style={{ fontSize: '1.1rem' }}>
              "Experiencing this analysis was truly special. It offered me new insights and perspectives that I hadn't considered before... I gained many new realisations that have made it much easier to identify patterns, behaviours, and situations that don't serve my growth. The depth of the interpretation was both intriguing and eye-opening."
            </p>
            <div className="testimonial-author">Najda D.</div>
          </motion.div>
        </motion.div>
      </section>

      {/* 7. PROZESS & 8. EXPERTE */}
      <section className="section section-dark" id="prozess">
        <motion.div
          className="glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="grid-2">
            <div className="text-content">
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Dein Erkenntnisweg</h2>
              <div className="process-list">
                <div className="process-step">
                  <div className="process-number">01</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Kontaktaufnahme</h4>
                    <p className="service-desc" style={{ marginBottom: 0 }}>Du schreibst mir eine E-Mail oder rufst an und wir besprechen, welche Module dich aktuell am meisten rufen.</p>
                  </div>
                </div>
                <div className="process-step">
                  <div className="process-number">02</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Die Analyse</h4>
                    <p className="service-desc" style={{ marginBottom: 0 }}>Anhand deines Geburtsdatums (und der deiner wichtigsten Menschen) erstelle ich deinen persönlichen Seelenkompass.</p>
                  </div>
                </div>
                <div className="process-step">
                  <div className="process-number">03</div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Übergabe & Fokus</h4>
                    <p className="service-desc" style={{ marginBottom: 0 }}>Entweder als ausführliches PDF direkt in dein Postfach oder in einem tiefgehenden persönlichen Gespräch zur Integration.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img src={auraLux4} alt="AuraLux 4" className="image-panel" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 10. FAQ */}
      <section className="section" id="faq">
        <h2 className="section-title">Häufige Fragen</h2>
        <motion.div
          className="glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${activeFaq === i ? 'active' : ''}`}
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div className="faq-question">
                  {faq.question}
                  <ChevronDown
                    size={20}
                    style={{ transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s ease' }}
                  />
                </div>
                <div className="faq-answer">{faq.answer}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 9. KONTAKT-PROZESS */}
      <section className="section" id="kontakt">
        <motion.div
          className="glass-panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Erkenne deinen freien Willen</h2>
          <p className="service-desc" style={{ maxWidth: '600px', margin: '0 auto 3rem' }}>
            Ob du die Bedeutung der Dinge hinter den Kulissen erkennen möchtest oder nicht, bleibt deine Entscheidung. Der freie Wille liegt immer in deinen Händen. Tauche ein in die Geheimnisse deines Lebens!
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '500px', margin: '0 auto' }}>
            <input
              type="text"
              placeholder="Dein Name"
              style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', outline: 'none' }}
            />
            <input
              type="email"
              placeholder="Deine E-Mail Adresse"
              style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', outline: 'none' }}
            />
            <textarea
              placeholder="Deine Nachricht / Welche Module interessieren dich?"
              rows={4}
              style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
            ></textarea>
            <button type="button" className="btn-primary" style={{ width: '100%', padding: '1rem' }}>Anfrage senden</button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={20} color="var(--accent-purple)" />
              <span>auralux32@gmail.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={20} color="var(--accent-purple)" />
              <span>+43 (0) 690 520 1056</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 11. FOOTER */}
      <footer className="footer">
        <div className="brand-font" style={{ fontSize: '2rem', marginBottom: '1rem' }}>360GRAD</div>
        <p>Entdecke was dein persönlicher Seelenkompass zeigt!</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '2rem' }}>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Impressum</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Datenschutz</a>
          <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>AGB</a>
        </div>

        <div style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.6 }}>
          © 2026 360GRAD Seelenkompass Analyse
        </div>
      </footer>
    </div>
  );
}

export default App;
