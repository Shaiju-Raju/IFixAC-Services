import React from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';
import './styles.css';

// ─── DATA ────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: '❄️',
    title: 'Air Conditioning',
    desc: 'Complete AC care for all brands — split units, central AC, HVAC & commercial systems.',
    items: [
      'AC & Jet Servicing', 'Installation & Uninstallation',
      'Central & Package A/C Repair', 'Gas Filling & Leak Detection',
      'Duct Installation & Cleaning', 'Chiller Plant Maintenance',
      'HVAC Services', 'All AC Electrical Work', 'Central Split A/C',
    ],
  },
  {
    icon: '🧊',
    title: 'Refrigerator Service',
    desc: 'Expert repair for household fridges, commercial chillers & deep freezers — all brands.',
    items: [
      'All Brand Fridge Repair', 'Gas Filling',
      'Compressor Replacement', 'Freezer & Chiller Repair',
      'Minus Degree Freezer Service', 'Water Cooler Repairing',
      'Cooling System Overhaul',
    ],
  },
  {
    icon: '🫧',
    title: 'Washing Machine',
    desc: 'Same-day washing machine repair at your doorstep — all faults, all brands, all models.',
    items: [
      'Leaking & Noisy Repair', 'Spin & Drain Servicing',
      'Door & Lock Repair', 'Water Fill Issue Fix',
      'Smell Cleaning', 'PCB & Motor Replacement',
    ],
  },
];

const FEATURES = [
  { icon: '🚪', title: 'Doorstep Service', desc: 'We come to you — no need to carry your appliance. Our technicians arrive at your convenience.' },
  { icon: '⚡', title: 'Same-Day Response', desc: 'Fast response time ensures minimal disruption. Emergency calls handled within hours.' },
  { icon: '🔬', title: 'All Brands & Models', desc: 'Samsung, LG, Daikin, Voltas, Whirlpool & more — residential to commercial.' },
  { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden charges. Get your quote before we start — always fair & competitive.' },
];

const TESTIMONIALS = [
  { avatar: 'ര', name: 'രാജൻ പിള്ള', place: 'അട്ടിങ്ങൽ', text: '"എന്റെ AC പെട്ടെന്ന് നിന്നുപോയി. iFix ടീം 2 മണിക്കൂറിനുള്ളിൽ എത്തി, മികച്ച രീതിയിൽ ശരിയാക്കി. വളരെ അഫോർഡബിൾ ആയ ചെലവിൽ, പ്രൊഫഷണൽ സർവീസ്! ❄️"' },
  { avatar: 'ശ്രേ', name: 'ശ്രേയ നായർ', place: 'അട്ടിങ്ങൽ', text: '"ഫ്രിഡ്ജ് വീട്ടിൽ വന്ന് ശരിയാക്കി. ടെക്‌നീഷ്യൻ വളരെ പ്രൊഫഷണൽ ആയിരുന്നു. ഒളിഞ്ഞ ചാർജൊന്നുമില്ല. iFix ഒരുപാട് ശുപാർശ ചെയ്യുന്നു! 🙌"' },
  { avatar: 'അ', name: 'അനൂപ് കുമാർ', place: 'അട്ടിങ്ങൽ', text: '"വാഷിംഗ് മെഷീൻ ലീക്ക് ആകുന്നുണ്ടായിരുന്നു. അന്നേ ദിവസം തന്നെ വന്ന് ഒരു മണിക്കൂറിൽ ശരിയാക്കി. iFix ആണ് ഫസ്റ്റ് ചോയ്‌സ്! 👍"' },
  { avatar: 'പ്ര', name: 'പ്രദീപ് വർമ്മ', place: 'പരവൂർ', text: '"സെൻട്രൽ AC ഗ്യാസ് ഫില്ലിംഗ് ചെയ്തു. വളരെ കൃത്യസമയത്ത് വന്നു, AC ഇപ്പോൾ ഒന്നാന്തരം തണുക്കുന്നു! iFix-ന് നന്ദി! 🌬️"' },
  { avatar: 'ല', name: 'ലക്ഷ്മി ദേവി', place: 'അട്ടിങ്ങൽ', text: '"റഫ്രിജറേറ്റർ കൂളിംഗ് ഇല്ലാതെ ആയിരുന്നു. iFix കോംപ്രസർ മാറ്റി, ഇപ്പോൾ പുതിയതുപോലെ. ഒരുപാട് കൃതജ്ഞത! 🧊"' },
  { avatar: 'മ', name: 'മനോജ് കൃഷ്ണൻ', place: 'വർക്കല', text: '"24 മണിക്കൂർ സർവീസ് ഉള്ളതുകൊണ്ട് രാത്രി AC കേടായപ്പോഴും വിളിക്കാൻ സാധിച്ചു. iFix ടീം ഒരുപാട് നന്ദി! 💯"' },
];

const SERVICE_OPTIONS = [
  'Air Conditioning Service', 'AC Installation', 'AC Gas Filling',
  'Central A/C Repair', 'HVAC Service', 'Chiller Plant Maintenance',
  'Duct Installation & Cleaning', 'Refrigerator Repair',
  'Water Cooler Repair', 'Washing Machine Repair', 'Other',
];

// ─── WHATSAPP ICON SVG ────────────────────────────────────────────────────────
const WhatsAppIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function Cursor() {
  const curRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (curRef.current) {
        curRef.current.style.left = e.clientX + 'px';
        curRef.current.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', onMove);

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px';
        ringRef.current.style.top = ring.current.y + 'px';
      }
      requestAnimationFrame(animate);
    };
    animate();

    const hoverEls = () => document.querySelectorAll('a,button,.scard,.tcard,.fitem,.ccard,.pcard');
    const onIn = () => { curRef.current?.classList.add('hovered'); ringRef.current?.classList.add('hovered'); };
    const onOut = () => { curRef.current?.classList.remove('hovered'); ringRef.current?.classList.remove('hovered'); };

    const attach = () => hoverEls().forEach(el => { el.addEventListener('mouseenter', onIn); el.addEventListener('mouseleave', onOut); });
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { document.removeEventListener('mousemove', onMove); mo.disconnect(); };
  }, []);

  return (
    <>
      <div className="cursor" ref={curRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}

// ─── REVEAL HOOK ─────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="nav" className={scrolled ? 'scrolled' : ''}>
      <a href="#home" className="nav-logo">
        <div className="logo-icon-box">🔧</div>
        <div className="logo-text-wrap">
          <div className="brand">i<span>Fix</span></div>
          <div className="tagline">Services ATL</div>
        </div>
      </a>
      <ul className="nav-links">
        {['services', 'about', 'video', 'testimonials', 'contact'].map(s => (
          <li key={s}><a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
        ))}
      </ul>
      <a href="#contact" className="nav-cta">📞 Book Now</a>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="orb orb1" />
      <div className="orb orb2" />

      <div className="hero-content">
        <div className="badge">
          <span className="badge-dot" />
          24 Hours Service — Attingal
        </div>
        <h1 className="hero-h1">
          Keeping You<br />
          <span className="hl">Cool &amp; Healthy</span>
          <span className="outline"> Always.</span>
        </h1>
        <p className="hero-desc">
          Expert repair &amp; installation for{' '}
          <strong>A/C, Refrigerators &amp; Washing Machines</strong> — all brands,
          all models. Certified technicians at your doorstep.
        </p>
        <div className="hero-btns">
          <a href="#contact" className="btn-p">🛠️ Book a Service</a>
          <a href="tel:+919037821201" className="btn-s">📞 Call Now</a>
        </div>
        <div className="hero-stats">
          {[['500+', 'AC Services'], ['300+', 'Fridge Repairs'], ['24/7', 'Available']].map(([n, l]) => (
            <div className="hstat" key={l}>
              <div className="hstat-n">{n}</div>
              <div className="hstat-l">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-right">
        {[
          { icon: '📱', label: 'Primary Line', value: '9037 82 1201', href: 'tel:+919037821201' },
          { icon: '☎️', label: 'Alternate Line', value: '6235 76 1201', href: 'tel:+916235761201' },
          { icon: '📍', label: 'Service Area', value: 'Attingal & Nearby', href: '#contact' },
          { icon: '✉️', label: 'Email', value: 'ifixservicesatl@gmail.com', href: 'mailto:ifixservicesatl@gmail.com' },
        ].map(({ icon, label, value, href }) => (
          <a key={label} href={href} className="pcard">
            <div className="pcard-icon">{icon}</div>
            <div className="pcard-info">
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          </a>
        ))}
      </div>

      <div className="scroll-ind">
        <span>Scroll</span>
        <div className="scroll-bar" />
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section className="services" id="services">
      <div className="slabel">What We Do</div>
      <h2 className="stitle">Complete <span>Appliance</span> Solutions</h2>
      <p className="sdesc">From routine servicing to complex repairs — all brands, all models. Fast doorstep service guaranteed.</p>
      <div className="sgrid">
        {SERVICES.map((s, i) => (
          <div className="scard reveal" key={s.title} style={{ transitionDelay: `${i * 0.12}s` }}>
            <div className="scard-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <ul className="slist">
              {s.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="reveal-l">
          <div className="slabel">Why Choose Us</div>
          <h2 className="stitle">Trusted by<br /><span>Hundreds</span> in Attingal</h2>
          <p className="sdesc">iFix Services ATL is Attingal's most reliable appliance service — known for speed, honesty &amp; lasting quality repairs.</p>
          <div className="flist">
            {FEATURES.map(f => (
              <div className="fitem" key={f.title}>
                <div className="fitem-icon">{f.icon}</div>
                <div><h4>{f.title}</h4><p>{f.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-vis reveal-l">
          <div className="big-ac">❄️</div>
          <div className="vis-badge vb1">
            <div className="bn">24/7</div>
            <div className="bl">Emergency Service</div>
          </div>
          <div className="vis-badge vb2">
            <div className="bn">500+</div>
            <div className="bl">Happy Customers</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function useCounter(target, active) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const dur = 2000, step = target / dur * 16;
    let c = 0;
    const iv = setInterval(() => {
      c += step;
      if (c >= target) { c = target; clearInterval(iv); }
      setCount(Math.floor(c));
    }, 16);
    return () => clearInterval(iv);
  }, [active, target]);
  return count;
}

function StatItem({ target, suffix, label }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const count = useCounter(target, active);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div className="stat-i" ref={ref}>
      <div className="sn">{count}{suffix}</div>
      <div className="sl">{label}</div>
    </div>
  );
}

function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-grid">
        <StatItem target={500} suffix="+" label="AC Services Done" />
        <StatItem target={300} suffix="+" label="Refrigerators Fixed" />
        <StatItem target={200} suffix="+" label="Washing Machines Repaired" />
        <StatItem target={100} suffix="%" label="Customer Satisfaction" />
      </div>
    </div>
  );
}

// ─── VIDEO / HOW WE WORK ──────────────────────────────────────────────────────
function VideoSection() {
  return (
    <section className="video-sec" id="video">
      <div className="slabel" style={{ justifyContent: 'center' }}>Watch Us Work</div>
      <h2 className="stitle reveal" style={{ maxWidth: 580, margin: '0 auto 14px', textAlign: 'center' }}>
        See How We <span>Restore</span> Your Appliances
      </h2>
      <p className="sdesc reveal" style={{ margin: '0 auto', textAlign: 'center' }}>
        Our certified technicians use professional tools &amp; proven techniques. See the iFix difference.
      </p>

      <div className="vid-cta-wrap reveal">
        <a href="https://www.instagram.com/ifix.servicesatl/" target="_blank" rel="noreferrer" className="vid-main-card">
          <div className="vid-main-bg">
            <div className="vid-ripple r1" />
            <div className="vid-ripple r2" />
            <div className="vid-ripple r3" />
            <div className="vid-icon-wrap">
              <div className="vid-play-circle">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          </div>
          <div className="vid-main-info">
            <div className="vid-platform"><span>📷</span><span>@ifix.servicesatl</span></div>
            <h3>Watch Our Work on Instagram</h3>
            <p>See real AC servicing, refrigerator repair &amp; washing machine fixes by our expert team — live from Attingal!</p>
            <div className="vid-cta-btn">View Videos &amp; Reels →</div>
          </div>
        </a>

        <div className="vid-links">
          <div className="vid-links-title">🎬 Watch our service video</div>
          {[
            { href: 'https://www.instagram.com/ifix.servicesatl/', icon: '📷', bg: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', title: 'Instagram Reels', sub: 'AC service & repair videos' },
            { href: 'https://wa.me/919037821201?text=Hi%20iFix!%20I%20saw%20your%20work%20and%20want%20to%20book%20a%20service.', icon: '💬', bg: '#25d366', title: 'Book instantly using WhatsApp', sub: 'Instant booking & enquiry' },
            { href: 'tel:+919037821201', icon: '📞', bg: 'var(--orange)', title: '9037 82 1201', sub: 'Call for free diagnosis' },
            { href: 'tel:+916235761201', icon: '☎️', bg: 'var(--orange-dark)', title: '6235 76 1201', sub: 'Alternate number' },
          ].map(({ href, icon, bg, title, sub }) => (
            <a key={title} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="vid-link-card">
              <div className="vid-link-icon" style={{ background: bg }}>{icon}</div>
              <div><strong>{title}</strong><span>{sub}</span></div>
              <div className="vid-link-arrow">→</div>
            </a>
          ))}
        </div>
      </div>

      <div className="process-cards reveal">
        {[
          { icon: '🔍', title: 'Diagnosis', desc: 'Thorough inspection to find the exact root cause before touching anything.' },
          { icon: '🔧', title: 'Expert Repair', desc: 'Professional fix using quality parts and the right tools for the job.' },
          { icon: '✅', title: 'Quality Check', desc: 'Final full test to ensure perfect performance before we leave your home.' },
        ].map(p => (
          <div className="prc" key={p.title}>
            <div className="prc-ic">{p.icon}</div>
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS CAROUSEL ────────────────────────────────────────────────────
function Testimonials() {
  const carouselRef = useRef(null);
  const [curIdx, setCurIdx] = useState(0);
  const total = TESTIMONIALS.length;

  const cardW = useCallback(() => {
    const el = carouselRef.current?.querySelector('.tcard');
    return el ? el.offsetWidth + 22 : 362;
  }, []);

  const goTo = useCallback((idx) => {
    const i = Math.max(0, Math.min(idx, total - 1));
    setCurIdx(i);
    carouselRef.current?.scrollTo({ left: i * cardW(), behavior: 'smooth' });
  }, [cardW, total]);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => setCurIdx(prev => {
      const next = (prev + 1) % total;
      carouselRef.current?.scrollTo({ left: next * cardW(), behavior: 'smooth' });
      return next;
    }), 4500);
    return () => clearInterval(t);
  }, [cardW, total]);

  // Drag to scroll
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    let isDown = false, startX = 0, scrollLeft = 0;
    const onDown = e => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; };
    const onUp = () => { isDown = false; };
    const onMove = e => { if (!isDown) return; e.preventDefault(); el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX) * 1.5; };
    let tStart = 0;
    const onTouchStart = e => { tStart = e.touches[0].clientX; };
    const onTouchEnd = e => { const diff = tStart - e.changedTouches[0].clientX; if (Math.abs(diff) > 50) goTo(curIdx + (diff > 0 ? 1 : -1)); };
    el.addEventListener('mousedown', onDown);
    el.addEventListener('mouseup', onUp);
    el.addEventListener('mouseleave', onUp);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('mouseup', onUp);
      el.removeEventListener('mouseleave', onUp);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [curIdx, goTo]);

  return (
    <section className="testimonials" id="testimonials">
      <div className="slabel">Customer Stories</div>
      <h2 className="stitle">What Customers <span>Say</span></h2>
      <p className="sdesc" style={{ marginBottom: 48 }}>Comments from customers who have used our service</p>

      <div className="t-carousel-wrap">
        <div className="t-carousel" ref={carouselRef}>
          {TESTIMONIALS.map((t, i) => (
            <div className="tcard" key={i}>
              <div className="tcard-top">
                <div className="tstars">★★★★★</div>
                <div className="t-google-badge">G</div>
              </div>
              <p className="ttext ml-text">{t.text}</p>
              <div className="tauthor">
                <div className="tavatar">{t.avatar}</div>
                <div><h4>{t.name}</h4><p>{t.place}</p></div>
              </div>
            </div>
          ))}
        </div>
        <button className="t-prev" onClick={() => goTo(curIdx - 1)}>&#8592;</button>
        <button className="t-next" onClick={() => goTo(curIdx + 1)}>&#8594;</button>
      </div>

      <div className="t-dots">
        {TESTIMONIALS.map((_, i) => (
          <button key={i} className={`t-dot${i === curIdx ? ' active' : ''}`} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}

// ─── BOOKING FORM ─────────────────────────────────────────────────────────────
function BookingForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', location: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = true;
    if (!form.phone.trim()) errs.phone = true;
    if (!form.service) errs.service = true;
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');

    const msg = `🔧 *New Service Booking — iFix Services ATL*\n\n👤 *Name:* ${form.name}\n📱 *Mobile:* ${form.phone}\n🛠️ *Service Required:* ${form.service}\n📍 *Location:* ${form.location || 'Not specified'}\n💬 *Message:* ${form.message || 'No additional message'}\n\n_Sent from iFix website booking form_`;
    window.open(`https://wa.me/919037821201?text=${encodeURIComponent(msg)}`, '_blank');

    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setForm({ name: '', phone: '', service: '', location: '', message: '' });
    }, 4000);
  };

  return (
    <div className="booking-form-box">
      <h3>Request a Service</h3>
      <p>Fill in your details — we'll call you back within 30 minutes.</p>

      <div className="frow">
        <div className="fg">
          <label>Your Name</label>
          <input className={errors.name ? 'error' : ''} type="text" placeholder="Your full name" value={form.name} onChange={set('name')} />
        </div>
        <div className="fg">
          <label>Mobile Number</label>
          <input className={errors.phone ? 'error' : ''} type="tel" placeholder="+91 XXXXXXXXXX" value={form.phone} onChange={set('phone')} />
        </div>
      </div>

      <div className="fg">
        <label>Service Required</label>
        <select className={errors.service ? 'error' : ''} value={form.service} onChange={set('service')}>
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <div className="fg">
        <label>Your Location</label>
        <input type="text" placeholder="Your area / address in Attingal..." value={form.location} onChange={set('location')} />
      </div>

      <div className="fg">
        <label>Message (Optional)</label>
        <textarea placeholder="Describe the issue briefly..." value={form.message} onChange={set('message')} />
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="f-error-box show">
          ⚠️ Please fill in your <strong>Name</strong>, <strong>Mobile Number</strong> and select a <strong>Service</strong>.
        </div>
      )}

      <button
        className={`submit-btn${status === 'success' ? ' success' : ''}`}
        onClick={handleSubmit}
        disabled={status === 'loading' || status === 'success'}
      >
        {status === 'success' ? (
          '✅ Opening WhatsApp...'
        ) : (
          <>
            <WhatsAppIcon />
            Send via WhatsApp
          </>
        )}
      </button>
    </div>
  );
}

// ─── CONTACT SECTION ──────────────────────────────────────────────────────────
function Contact() {
  return (
    <section className="booking" id="contact">
      <div className="booking-inner">
        <div className="contact-side reveal-l">
          <div className="slabel">Get In Touch</div>
          <h3>Book Your<br /><span style={{ color: 'var(--orange)' }}>Service Today</span></h3>
          <p>Available 24 hours — call us or fill the form. We'll be at your door in no time.</p>
          <div className="ccards">
            {[
              { icon: '📞', label: 'Call Us', content: <><a href="tel:+919037821201">+91 9037 82 1201</a><a href="tel:+916235761201">+91 6235 76 1201</a></> },
              { icon: '📧', label: 'Email', content: <a href="mailto:ifixservicesatl@gmail.com">ifixservicesatl@gmail.com</a> },
              { icon: '📍', label: 'Location', content: <strong>Attingal, Kerala</strong> },
              { icon: '🕐', label: 'Working Hours', content: <><strong>Mon–Sat: 9 AM – 8 PM</strong><div className="hours">Emergency: 24/7 Available</div></> },
            ].map(({ icon, label, content }) => (
              <div className="ccard" key={label}>
                <div className="ccard-ic">{icon}</div>
                <div><small>{label}</small>{content}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal-r">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="logo-icon-box" style={{ width: 40, height: 40, fontSize: '1.1rem' }}>🔧</div>
            <div className="logo-text-wrap">
              <div className="brand" style={{ fontSize: '1.5rem' }}>i<span>Fix</span></div>
              <div className="tagline">Services ATL</div>
            </div>
          </div>
          <p className="footer-desc">Your trusted partner for AC, Refrigerator &amp; Washing Machine services in Attingal. Fast, affordable &amp; reliable — 24/7.</p>
          <div className="footer-social">
            {[
              { href: 'https://www.instagram.com/ifix.servicesatl/', icon: '📷' },
              { href: 'https://wa.me/919037821201', icon: '💬' },
              { href: 'mailto:ifixservicesatl@gmail.com', icon: '✉️' },
              { href: 'tel:+919037821201', icon: '📞' },
            ].map(({ href, icon }) => (
              <a key={icon} href={href} className="fsoc" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{icon}</a>
            ))}
          </div>
        </div>

        <div className="fcol">
          <h4>Services</h4>
          <ul>
            {['Air Conditioning', 'AC Installation', 'Gas Filling', 'Refrigerator Repair', 'Washing Machine', 'HVAC Services'].map(s => (
              <li key={s}><a href="#services">{s}</a></li>
            ))}
          </ul>
        </div>

        <div className="fcol">
          <h4>Company</h4>
          <ul>
            {[['#about','About Us'],['#services','Our Services'],['#video','How We Work'],['#testimonials','Reviews'],['#contact','Contact'],['https://ifixservicesatl.in/book-now/','Book Online']].map(([href,label]) => (
              <li key={label}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="fcol">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+919037821201">📞 9037 82 1201</a></li>
            <li><a href="tel:+916235761201">📞 6235 76 1201</a></li>
            <li><a href="mailto:ifixservicesatl@gmail.com">✉️ Email Us</a></li>
            <li><a href="#contact">📍 Attingal, Kerala</a></li>
            <li><a href="https://www.instagram.com/ifix.servicesatl/" target="_blank" rel="noreferrer">📷 Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 iFix Services ATL. All rights reserved. | Attingal, Kerala</p>
        <p>Made with ❤️ for Attingal</p>
      </div>
    </footer>
  );
}

// ─── FLOATING BUTTONS ─────────────────────────────────────────────────────────
function FloatingButtons() {
  return (
    <>
      <a href="https://wa.me/919037821201?text=Hi%20iFix!%20I%20need%20a%20service%20booking." className="wa-fab" target="_blank" rel="noreferrer" title="WhatsApp">
        <span className="wa-tip">Chat on WhatsApp</span>
        <WhatsAppIcon />
      </a>
      <a href="tel:+919037821201" className="call-fab">
        <span className="call-tip">Call: 9037 82 1201</span>
        📞
      </a>
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  useReveal();

  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Services />
      <About />
      <StatsBar />
      <VideoSection />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
}
