const SAYS = ['Pommes?', 'Moin!', 'Kreisch!', 'Spart Zeit!'];
const STARS = [[6, 6], [14, 18, 1], [24, 9], [4, 28], [9, 40, 1], [72, 5], [80, 16, 1], [89, 8], [95, 26], [91, 40], [64, 12], [36, 4, 1]];

function Gull() {
  const [hop, setHop] = React.useState(false);
  const [say, setSay] = React.useState(-1);
  const [show, setShow] = React.useState(false);
  const t = React.useRef();
  const still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const jump = () => { if (still) return; setHop(false); requestAnimationFrame(() => requestAnimationFrame(() => setHop(true))); };
  React.useEffect(() => { const i = setInterval(jump, 7000); return () => clearInterval(i); }, []);
  const tap = () => {
    jump();
    setSay(s => (s + 1) % SAYS.length);
    setShow(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setShow(false), 1800);
  };
  return (
    <button className="gull" onClick={tap} aria-label="Möwe antippen">
      <div className="gull-pop"><div className="gull-bob">
        <div className={'gull-hop' + (hop ? ' go' : '')} onAnimationEnd={() => setHop(false)}>
          <img src={IMG + 'mascot-cut.webp'} alt="Pixelmöwe" />
        </div>
      </div></div>
      <span className={'bubble' + (show ? ' show' : '')} aria-live="polite">{SAYS[Math.max(say, 0)]}</span>
    </button>
  );
}

function Hero() {
  let i = 0;
  const letters = (s) => s.split('').map(c => <span key={i} style={{ '--i': i++ }}>{c}</span>);
  return (
    <section className="hero" data-screen-label="Hero">
      <div className="hero-frame">
        {STARS.map(([x, y, o], k) => <i key={k} className={'star' + (o ? ' o' : '')} style={{ left: x + '%', top: y + '%', animationDelay: (k * 370 % 2600) + 'ms' }}></i>)}
        <div className="hero-body">
          <Gull />
          <h1 className="wordmark" aria-label="Pixelmöwe">{letters('Pixel')}<b>{letters('möwe')}</b></h1>
          <p className="slogan">Saves time. Steals fries.</p>
          <p className="hero-text">Kleine Tools und Minigames aus Hamburg – gebaut nach Feierabend, gemacht für deinen.</p>
          <div className="hero-cta">
            <DS.Button variant="accent" size="large" href="#tools">Tools für deine Bude</DS.Button>
            <DS.Button variant="secondary-white" size="large" href="#games">Zu den Games</DS.Button>
          </div>
        </div>
        <div className="hero-harbor"><img className="pix" src={IMG + 'harbor-banner.webp'} alt="Hamburger Hafen bei Nacht in Pixel-Art" /></div>
      </div>
    </section>
  );
}

const GAMES = [
  ['Azeroth Survival', 'azeroth-survival.webp', 'Überlebe Welle um Welle im Stil von Vampire Survivors. Wähle Allianz oder Horde – die Gegner passen sich deiner Fraktion an.', 'https://www.curseforge.com/wow/addons/azeroth-survival'],
  ['Azeroth Romantik', 'azeroth-romantik.webp', 'Gemütliches Plättchenlegen mit Wäldern, Bergen, Schnee und Wüste. Baue deine eigene kleine Welt – perfekt für Wartezeiten.', 'https://www.curseforge.com/wow/addons/azeroth-romantik'],
  ['Azeroth Dungeons', 'azeroth-dungeons.webp', 'Kartenspiel-Roguelike in den Todesminen. Wähle Krieger, Magier oder Schurke, bau dein Deck und kämpf dich bis zu Edwin VanCleef durch.', 'https://www.curseforge.com/wow/addons/azeroth-dungeons']
];

function Games() {
  return (
    <section id="games" className="sec warm" data-screen-label="Games">
      <div className="wrap">
        <div className="head rv">
          <Label>Games</Label>
          <h2 style={{ marginTop: 20 }}>Minigames für WoW Forever</h2>
          <p>Warteschlange, Flugroute oder Raid-Pause? Meine Addons bringen kleine Spiele direkt ins Spiel – kostenlos auf CurseForge.</p>
          <p className="head-more">Noch mehr meiner Projekte findest du auf <a href="https://www.curseforge.com/members/pixelmoewe_games/projects">meinem CurseForge-Account</a>.</p>
        </div>
        <div className="grid2">
          {GAMES.map(([t, img, d, url], k) => (
            <div key={t} className="rv game" style={{ '--d': k * 120 + 'ms' }}>
              <DS.Card hover padding="none" style={{ height: '100%' }}>
                <div className="game-img"><img loading="lazy" className="pix" src={IMG + img} alt={t} /></div>
                <div className="game-body">
                  <h3 className="card-h"><span className="sq"></span>{t}</h3>
                  <p style={{ marginBottom: 24 }}>{d}</p>
                  <DS.TextLink href={url}>Auf CurseForge ansehen</DS.TextLink>
                </div>
              </DS.Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TOOLS = [
  ['calendar-days', 'Dienstpläne', 'Schichten planen, Ausfälle eintragen, offene Schichten sofort sehen.', 'kombuese/#schichtplan', 'In Kombüse ansehen'],
  ['contact', 'Kundenkarteien', 'Stammkunden anlegen, Stempel sammeln und Besuche im Blick behalten.', 'kombuese/#treuekarte', 'In Kombüse ansehen'],
  ['package', 'Tracker & mehr', 'Lager, Bestellungen, Aufgaben – angepasst an die Abläufe in deiner Bude.', '#anfrage', 'Eigenes Tool anfragen']
];

const PLAN_FILE = 'jahresplaner/pixelmoewe-jahresplaner-2027.html';
// Lädt die Planer-Datei herunter, statt sie zu öffnen (DS.Button kennt kein download-Attribut)
// Zählt Ereignisse in Pirsch (cookiefrei), tut nichts, wenn Pirsch blockiert ist
const track = (name) => { try { window.pirsch && window.pirsch(name); } catch (err) {} };
const downloadPlan = (e) => {
  e.preventDefault(); track('Jahresplaner Download');
  const a = document.createElement('a');
  a.href = PLAN_FILE; a.download = 'Pixelmoewe-Jahresplaner-2027.html';
  document.body.appendChild(a); a.click(); a.remove();
};

function Tools() {
  return (
    <section id="tools" className="sec" data-screen-label="Tools">
      <div className="wrap">
        <div className="split" style={{ marginBottom: 'clamp(var(--space-48),6vw,var(--space-80))' }}>
          <div className="rv">
            <Label>Tools</Label>
            <h2 style={{ marginTop: 20 }}>Digitale Helfer für kleine Buden</h2>
            <p style={{ color: 'var(--text-heading)', fontWeight: 700 }}>Für Cafés, Kioske, Studios & alle, die ihr Ding machen.</p>
            <p style={{ margin: 0 }}>Schluss mit Zettelchaos und unübersichtlichen Tabellen. Ich baue einfache Tools, die im Browser laufen – ohne Abo und ohne Schnickschnack.</p>
          </div>
          <div className="kiosk rv zoom" style={{ '--d': '120ms' }}><img loading="lazy" className="pix" src={IMG + 'tools-kiosk.webp'} alt="Die Möwe an ihrer Bude" /></div>
        </div>
        <div className="grid3">
          {TOOLS.map(([ic, t, d, url, cta], k) => (
            <div key={t} className="rv tool" style={{ '--d': k * 100 + 'ms' }}>
              <DS.Card hover href={url} padding="md" style={{ height: '100%' }}>
                <DS.IconCircle tone="orange" size={64} shape="square"><Icon n={ic} s={28} /></DS.IconCircle>
                <h3 className="card-h" style={{ marginTop: 28 }}><span className="sq"></span>{t}</h3>
                <p style={{ margin: '0 0 24px' }}>{d}</p>
                <span className="tool-go">{cta}<span aria-hidden="true">→</span></span>
              </DS.Card>
            </div>
          ))}
        </div>
        <div className="komb rv">
          <a className="komb-img" href="kombuese/" aria-label="Kombüse-Demo öffnen"><img src="kombuese/kombuese-banner.jpg" alt="Kombüse auf einem Laptop im Café" loading="lazy" /></a>
          <div className="komb-txt">
            <Label>Neu · Demo zum Testen</Label>
            <h3 className="card-h" style={{ marginTop: 20 }}><span className="sq"></span>Kombüse – das Cockpit für deine Bude</h3>
            <p>Schichtplan, Lager mit Barcode-Scan, digitale Treuekarte, Termine und Fristen in einem Dashboard. Noch ist Kombüse eine Demo: Probier sie aus und sag mir ehrlich, ob sie dir den Alltag erleichtern würde.</p>
            <div className="komb-btns">
              <DS.Button variant="accent" href="kombuese/" iconRight={<Icon n="arrow-right" s={18} />}>Demo ausprobieren</DS.Button>
              <DS.Button variant="secondary" href="kombuese/#feedback">Feedback geben</DS.Button>
            </div>
          </div>
        </div>
        <div className="komb rv">
          <a className="komb-img" href="jahresplaner/" aria-label="Jahresplaner online ansehen"><img src="jahresplaner/jahresplaner-banner.jpg" alt="Der Pixelmöwe-Jahresplaner: Tagesansicht am Laptop im Nachtmodus und am Handy im Tagmodus" loading="lazy" /></a>
          <div className="komb-txt">
            <Label>Neu · Kostenlos</Label>
            <h3 className="card-h" style={{ marginTop: 20 }}><span className="sq"></span>Jahresplaner 2027</h3>
            <p>Dein Tag, deine Woche und dein Jahr an einem Ort: Tagesplan, Top 3, Gewohnheiten, Wasser und Schlaf, ein Wochenkalender zum Verschieben, Lebensrad, Ziele-Bingo und jeden Tag ein Pixel. Pixel- oder Modern-Design, Tag/Nacht. Läuft einfach im Browser, ohne Konto. Deine Daten bleiben bei dir.</p>
            <div className="komb-btns">
              <DS.Button variant="accent" href={PLAN_FILE} onClick={downloadPlan} iconLeft={<Icon n="download" s={18} />}>Kostenlos herunterladen</DS.Button>
              <DS.Button variant="secondary" href="jahresplaner/" onClick={(e) => { e.preventDefault(); track('Jahresplaner Online'); setTimeout(() => { location.href = 'jahresplaner/'; }, 200); }}>Online ausprobieren</DS.Button>
            </div>
          </div>
        </div>
        <div id="anfrage" className="ask rv">
          <div className="ask-in">
            <div className="ask-txt">
              <p>Du hast ein Problem, das ein kleines Tool lösen könnte? Schreib mir – das erste Gespräch ist kostenlos.</p>
              <DS.Button variant="accent" href="mailto:hallo@pixelmoewe.de?subject=Anfrage Tool" iconRight={<Icon n="send" s={18} />}>Anfrage senden</DS.Button>
            </div>
            <div className="ask-img"><img loading="lazy" className="pix" src={IMG + 'custom-request.webp'} alt="Die Möwe setzt ein Puzzleteil in ein Tool ein" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="ueber" className="sec" data-screen-label="Über">
      <div className="wrap split">
        <div className="about-img rv zoom">
          <div className="frame"><img loading="lazy" className="pix" src={IMG + 'about-studio.webp'} alt="Die Möwe abends am Rechner" /></div>
          <div className="logo-round"><img src={IMG + 'mascot-cut.webp'} alt="Pixelmöwe Logo" /></div>
        </div>
        <div className="rv" style={{ '--d': '120ms' }}>
          <Label>Über Pixelmöwe</Label>
          <h2 style={{ marginTop: 20 }}>Moin, ich bin Paku!</h2>
          <p>Tagsüber führe ich ein Team im Einzelhandel, abends tüftle ich an kleinen Tools und Spielen. Pixelmöwe ist mein Projekt für alles, was Zeit spart und Spaß macht.</p>
          <p style={{ margin: 0 }}>Aus meinem Arbeitsalltag weiß ich, wo im Alltag Zeit verloren geht – und genau dort setzen meine Tools an.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="sec warm" data-screen-label="Kontakt">
      <div className="wrap">
        <div className="contact rv zoom">
          <div className="contact-img"><img loading="lazy" className="pix" src={IMG + 'contact-banner.webp'} alt="Die Möwe bringt Post über die Speicherstadt" /></div>
          <div className="contact-txt">
            <DS.Badge kind="primary" tone="orange" size="small" style={{ textTransform: 'uppercase', letterSpacing: '.08em' }}>Kontakt</DS.Badge>
            <h2>Sag Moin!</h2>
            <p>Fragen, Ideen, Feedback zu den Addons oder eine Anfrage für dein Tool:</p>
            <DS.Button variant="accent" size="large" href="mailto:hallo@pixelmoewe.de" iconLeft={<Icon n="mail" s={20} />}>hallo@pixelmoewe.de</DS.Button>
            <div className="social">
              <DS.Button variant="secondary-white" size="small" href="https://www.instagram.com/pixelmoewe_hh" iconLeft={<Icon n="instagram" s={18} />}>Instagram</DS.Button>
              <DS.Button variant="secondary-white" size="small" href="https://www.tiktok.com/@pixelmoewe" iconLeft={<Icon n="music-2" s={18} />}>TikTok</DS.Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const { scrolled, active } = useSite();
  return (
    <div id="top">
      <Navbar scrolled={scrolled} active={active} />
      <main><Hero /><Tools /><Games /><About /><Contact /></main>
      <Footer />
    </div>
  );
}
mount(<Home />);
