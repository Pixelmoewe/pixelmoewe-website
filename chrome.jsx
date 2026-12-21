const DS = window.PixelmWeDesignSystem_3213c3;
const IMG = '';
const NAV = [['tools', 'Tools'], ['games', 'Games'], ['ueber', 'Über'], ['kontakt', 'Kontakt']];

// Symbole: ICONS kommt aus build/build.mjs (dort neue Namen eintragen)
function Icon({ n, s = 20 }) {
  return <span style={{ display: 'inline-flex', width: s, height: s }}><svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[n] }} /></span>;
}

// Die Seite steckt schon fertig im HTML, hier wird sie nur bedienbar gemacht
const mount = window.__render || (el => ReactDOM.hydrateRoot(document.getElementById('root'), el));

function Label({ children, tone = 'orange' }) {
  return <DS.Badge kind="secondary" tone={tone} size="small" style={{ textTransform: 'uppercase', letterSpacing: '.08em' }}>{children}</DS.Badge>;
}

// Scroll reveals, nav state, scroll spy, hero parallax
function useSite() {
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState('');
  React.useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('anim');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.rv,.stair').forEach(el => io.observe(el));
    const safety = setTimeout(() => document.querySelectorAll('.rv,.stair').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }), 1500);
    const secs = NAV.map(([id]) => document.getElementById(id)).filter(Boolean);
    const harbor = document.querySelector('.hero-harbor img');
    const frame = document.querySelector('.hero-frame');
    const hbody = document.querySelector('.hero-body');
    const cta = document.querySelector('.hero-cta');
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 12);
        let cur = '';
        secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
        setActive(cur);
        if (harbor && !still) harbor.style.setProperty('--py', Math.min(y * .12, 70) + 'px');
        if (frame && !still) {
          frame.style.setProperty('--p', Math.min(y / (frame.offsetHeight * .85), 1).toFixed(3));
          // fade the copy only once the CTA row is leaving the viewport
          const start = Math.max(frame.offsetTop + hbody.offsetTop + cta.offsetTop + cta.offsetHeight - innerHeight * .45, 0);
          const q = Math.min(Math.max((y - start) / 260, 0), 1);
          frame.style.setProperty('--q', q.toFixed(3));
          hbody.style.pointerEvents = q > .9 ? 'none' : '';
        }
      });
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); io.disconnect(); clearTimeout(safety); };
  }, []);
  return { scrolled, active };
}

function ThemeToggle() {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  const flip = () => { const d = !dark; setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light'; try { localStorage.setItem('pm-theme', d ? 'dark' : 'light'); } catch (e) {} };
  return <button className="theme" onClick={flip} aria-label={dark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'} title={dark ? 'Heller Modus' : 'Dunkler Modus'}><Icon n={dark ? 'sun' : 'moon'} s={20} /></button>;
}

function Navbar({ home = true, scrolled, active }) {
  const base = home ? '' : 'index.html';
  const [open, setOpen] = React.useState(false);
  const head = React.useRef();
  const burger = React.useRef();
  React.useEffect(() => {
    if (!open) return;
    const key = e => { if (e.key === 'Escape') { setOpen(false); burger.current.focus(); } };
    const out = e => { if (!head.current.contains(e.target)) setOpen(false); };
    const wide = matchMedia('(min-width:761px)');
    const grow = () => setOpen(false);
    addEventListener('keydown', key); addEventListener('pointerdown', out); wide.addEventListener('change', grow);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out); wide.removeEventListener('change', grow); };
  }, [open]);
  return (
    <header ref={head} className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap nav-in">
        <a className="brand" href={home ? '#top' : 'index.html'} aria-label="Pixelmöwe, nach oben">
          <span className="brand-ic"><img src={IMG + 'mascot-cut.webp'} alt="" /></span>
          <span>Pixel<b>möwe</b></span>
        </a>
        <div className="nav-right"><nav id="menu" className={'nav-links' + (open ? ' open' : '')} aria-label="Hauptmenü">
          {NAV.map(([id, l]) => <a key={id} href={base + '#' + id} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{l}</a>)}
        </nav><ThemeToggle />
        <button ref={burger} type="button" className="theme burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Menü schließen' : 'Menü öffnen'}><Icon n={open ? 'x' : 'menu'} s={22} /></button></div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span>© 2026 Pixelmöwe · Hamburg</span>
        <div className="foot-links"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></div>
      </div>
      <div className="stair" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(n => <i key={n} style={{ '--n': n }}></i>)}</div>
    </footer>
  );
}

function LegalPage({ label, title, children }) {
  const { scrolled } = useSite();
  return (
    <div id="top">
      <Navbar home={false} scrolled={scrolled} />
      <main className="legal">
        <Label>{label}</Label>
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </div>
  );
}
const LH = ({ children }) => <h2><span className="sq"></span>{children}</h2>;

Object.assign(window, { DS, IMG, NAV, Icon, Label, useSite, Navbar, Footer, LegalPage, LH });
