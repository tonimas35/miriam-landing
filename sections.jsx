/* global React */
const { useState, useEffect, useRef } = React;

/* ----------------------------------------------------------------
   Iconos (inline SVG, stroke fino athletic)
---------------------------------------------------------------- */
function Icon({ name, size = 18, stroke = 1.6, ...rest }) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round",
    strokeLinejoin: "round", ...rest,
  };
  switch (name) {
    case "arrow":
      return (<svg {...common}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>);
    case "check":
      return (<svg {...common}><path d="m20 6-11 11-5-5" /></svg>);
    case "whatsapp":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...rest}>
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
        </svg>
      );
    case "mail":
      return (<svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>);
    case "phone":
      return (<svg {...common}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 13l2 5v3a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>);
    case "external":
      return (<svg {...common}><path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></svg>);
    case "linkedin":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...rest}>
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21H9V9Z" />
        </svg>
      );
    default: return null;
  }
}
window.Icon = Icon;

const WA_LINK = "https://wa.me/34674991378?text=" + encodeURIComponent("Hola Miriam, vengo de tu landing y quiero reservar una llamada de 20 min.");
window.WA_LINK = WA_LINK;
const PORTFOLIO = "https://miriambaleztenairazoqui.github.io/PortfolioMiriam/";
const LINKEDIN = "https://www.linkedin.com/in/miriam-baleztena-irazoqui-aa6493217";
window.PORTFOLIO = PORTFOLIO;
window.LINKEDIN = LINKEDIN;

/* ----------------------------------------------------------------
   CountUp — anima al entrar en viewport
---------------------------------------------------------------- */
function CountUp({ value, decimals = 0, suffix = "", prefix = "", duration = 1500, enabled = true }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(enabled ? 0 : value);

  useEffect(() => {
    if (!enabled) { setDisplay(value); return; }
    const el = ref.current;
    if (!el) return;
    let started = false;
    let obs = null;
    let fallback = null;

    const run = () => {
      if (started) return;
      started = true;
      if (obs) obs.disconnect();
      if (fallback) clearTimeout(fallback);
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(value * eased);
        if (p < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      };
      requestAnimationFrame(tick);
    };

    // Si ya está en pantalla al montar, arranca de inmediato.
    const r = el.getBoundingClientRect();
    if (r.top < (window.innerHeight || 0) && r.bottom > 0) {
      run();
    } else if ("IntersectionObserver" in window) {
      obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) run(); });
      }, { threshold: 0.35 });
      obs.observe(el);
    }

    // Red de seguridad: si nada dispara la animación, muestra el valor real.
    fallback = setTimeout(() => { if (!started) run(); }, 1200);

    return () => { if (obs) obs.disconnect(); if (fallback) clearTimeout(fallback); };
  }, [value, duration, enabled]);

  const formatted = display.toLocaleString("es-ES", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (<span ref={ref}>{prefix}{formatted}<span className="suffix">{suffix}</span></span>);
}
window.CountUp = CountUp;

/* ----------------------------------------------------------------
   NAV
---------------------------------------------------------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="container nav-inner">
        <a href="#top" className="wordmark">
          <span className="mark">MB</span>
          <span className="wm-text">
            <span className="wm-name">Miriam Baleztena</span>
            <span className="sub">Social Media · Deporte</span>
          </span>
        </a>
        <div className="nav-actions">
          <a href={PORTFOLIO} target="_blank" rel="noopener" className="nav-link">Portfolio <Icon name="external" size={13} /></a>
          <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-primary">
            Reserva una llamada <Icon name="arrow" size={16} className="arrow" />
          </a>
        </div>
      </div>
    </nav>
  );
}
window.Nav = Nav;

/* ----------------------------------------------------------------
   HERO — 3 variantes
---------------------------------------------------------------- */
const CLIENTS = ["Real Sociedad", "The Underdogs", "Santiveri", "Lamine Yamal", "Ansu Fati", "La Créme"];

function Marquee() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {items.map((c, i) => (
          <span className="marquee-item" key={i}><span className="marquee-i">{c}</span></span>
        ))}
      </div>
    </div>
  );
}

function HeroHeadline({ variant }) {
  if (variant === "statement") {
    return (
      <h1 className="display">
        Redes de nivel<br />agencia.<br />
        <span className="underline-accent">a precio freelance.</span>
      </h1>
    );
  }
  return (
    <h1 className="display">
      Redes de nivel agencia<br />
      <span className="script">a precio de freelance.</span>
    </h1>
  );
}

function HeroCTA({ countEnabled }) {
  return (
    <React.Fragment>
      <div className="hero-cta-row">
        <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-primary">
          Reserva una llamada de 20 min <Icon name="arrow" size={17} className="arrow" />
        </a>
        <a href={PORTFOLIO} target="_blank" rel="noopener" className="btn btn-ghost">
          Ver mi portfolio <Icon name="external" size={16} />
        </a>
      </div>
      <span className="hero-cta-note">Sin compromiso · respondo el mismo día · casos reales en el portfolio</span>
    </React.Fragment>
  );
}

function Hero({ variant, countEnabled }) {
  const sub = "Para creadores de fitness y deporte. Estrategia, contenido y colaboraciones con marcas — con años gestionando redes de deportistas y marcas de élite a la espalda. No una curva de aprendizaje a tu costa.";
  return (
    <section className={"hero hero--" + variant} id="top">
      <div className="hero-bg">
        <div className="grid"></div>
        <div className="glow"></div>
      </div>
      <div className="container hero-inner">
        {variant === "split" ? (
          <div className="hero-grid">
            <div>
              <div className="eyebrow hero-eyebrow"><span className="dot"></span>Social Media · Fitness &amp; Deporte</div>
              <HeroHeadline variant={variant} />
              <p className="hero-sub">{sub}</p>
              <HeroCTA countEnabled={countEnabled} />
            </div>
            <div className="stat-stack">
              <div className="stat-card">
                <span className="v accent"><CountUp value={4.1} decimals={1} suffix="M" enabled={countEnabled} /></span>
                <span className="l">impresiones en campañas</span>
              </div>
              <div className="stat-card">
                <span className="v accent"><CountUp value={80} suffix="+" enabled={countEnabled} /></span>
                <span className="l">colaboraciones con influencers</span>
              </div>
              <div className="stat-card">
                <span className="v"><CountUp value={497} suffix="K" enabled={countEnabled} /></span>
                <span className="l">cuentas alcanzadas / mes</span>
              </div>
              <a className="stat-card stat-card--link" href={PORTFOLIO} target="_blank" rel="noopener">
                <span className="v">élite</span>
                <span className="l">contenido para Lamine Yamal y Ansu Fati
                  <span className="stat-more">Ver casos <Icon name="arrow" size={13} className="arrow" /></span>
                </span>
              </a>
            </div>
          </div>
        ) : (
          <div>
            <div className="eyebrow hero-eyebrow"><span className="dot"></span>Social Media · Fitness &amp; Deporte</div>
            <HeroHeadline variant={variant} />
            <p className="hero-sub">{sub}</p>
            <HeroCTA countEnabled={countEnabled} />
          </div>
        )}
      </div>
      <div className="container"><Marquee /></div>
    </section>
  );
}
window.Hero = Hero;

/* ----------------------------------------------------------------
   CREDENCIALES
---------------------------------------------------------------- */
function Credentials({ countEnabled }) {
  return (
    <section className="cred section-pad" id="credenciales">
      <div className="container">
        <div className="sect-eyebrow reveal">Credenciales</div>
        <div className="sect-head reveal">
          <span className="ghost">NO EMPIEZO</span>
          <span className="scr">de cero</span>
        </div>
        <h2 className="cred-support reveal">
          Traigo años gestionando redes de marcas y deportistas de élite — esto es <span className="script">lo que llevo dentro.</span>
        </h2>
        <div className="cred-grid reveal">
          <div className="cred-cell">
            <div className="num"><CountUp value={4.1} decimals={1} suffix="M" enabled={countEnabled} /></div>
            <div className="desc">impresiones generadas en campañas</div>
          </div>
          <div className="cred-cell">
            <div className="num"><CountUp value={80} suffix="+" enabled={countEnabled} /></div>
            <div className="desc">colaboraciones con influencers cerradas</div>
          </div>
          <div className="cred-cell">
            <div>
              <div className="ctag">Deportistas de élite</div>
              <div className="name-stack">Lamine Yamal<br />Ansu Fati</div>
            </div>
            <div className="desc">contenido y reports para sus perfiles</div>
          </div>
          <div className="cred-cell">
            <div>
              <div className="ctag">En directo</div>
              <div className="name-stack">Real Sociedad de Fútbol</div>
            </div>
            <div className="desc">community manager · matchday desde el palco</div>
          </div>
        </div>
        <a href={PORTFOLIO} target="_blank" rel="noopener" className="cred-link reveal">
          <span>Velo tú mismo — <b>casos de éxito completos</b> con métricas reales</span>
          <Icon name="external" size={17} />
        </a>
      </div>
    </section>
  );
}
window.Credentials = Credentials;

/* ----------------------------------------------------------------
   DIFERENCIADOR
---------------------------------------------------------------- */
function Differentiator() {
  return (
    <section className="diff section-pad" id="diferenciador">
      <div className="glow"></div>
      <div className="container diff-inner">
        <div className="sect-eyebrow reveal">Lo que me diferencia</div>
        <h2 className="reveal">
          No solo gestiono tu perfil: te consigo y negocio <span className="hl">colaboraciones con marcas.</span> Eso es <span className="script">lo que convierte seguidores en ingresos.</span>
        </h2>
        <p className="diff-sub reveal">
          Vengo del lado de la marca: sé cómo se decide un patrocinio, qué buscan y cuánto pagan. Hago influencer marketing de verdad — no envío DMs al azar.
        </p>
        <div className="diff-tags reveal">
          <span className="diff-tag"><b>1,3M</b> de alcance generado</span>
          <span className="diff-tag"><b>700+</b> envíos de seeding</span>
          <span className="diff-tag"><b>CTR 6,76%</b> en campañas</span>
          <span className="diff-tag">Meta Ads · Negociación · Seeding</span>
        </div>
      </div>
    </section>
  );
}
window.Differentiator = Differentiator;

/* ----------------------------------------------------------------
   PAQUETES
---------------------------------------------------------------- */
function Feat({ children, from }) {
  return (
    <li className={from ? "muted-from" : ""}>
      {!from && <span className="check"><Icon name="check" size={18} /></span>}
      <span>{children}</span>
    </li>
  );
}

function Packages() {
  return (
    <section className="section-pad" id="paquetes">
      <div className="container">
        <div className="sect-eyebrow reveal">Paquetes</div>
        <div className="pkg-head reveal">
          <div className="pkg-head-title">
            <div className="sect-head">
              <span className="ghost">ELIGE TU</span>
              <span className="scr">plan</span>
            </div>
          </div>
          <p>Empieza ligero o ve a por todas. Subes de plan cuando los resultados lo pidan, no antes.</p>
        </div>

        <div className="pkg-grid">
          {/* Despegue */}
          <div className="pkg-card reveal">
            <div className="pkg-name">Despegue</div>
            <div className="pkg-tagline">Pones orden y estrategia en tu perfil.</div>
            <div className="pkg-price">
              <span className="amt">150€</span><span className="per">/mes</span>
            </div>
            <div className="pkg-divider"></div>
            <ul className="pkg-feats">
              <Feat>Auditoría inicial + plan de contenido mensual</Feat>
              <Feat>Calendario de publicaciones</Feat>
              <Feat>Copys para 3 posts a la semana</Feat>
              <Feat>Informe mensual de métricas</Feat>
            </ul>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn">Reserva una llamada</a>
          </div>

          {/* Crecimiento — destacado */}
          <div className="pkg-card featured reveal">
            <span className="pkg-badge">Recomendado</span>
            <div className="pkg-name">Crecimiento</div>
            <div className="pkg-tagline">Contenido, comunidad y tu primer deal con marca.</div>
            <div className="pkg-price">
              <span className="amt">290€</span><span className="per">/mes</span>
            </div>
            <div className="pkg-divider"></div>
            <ul className="pkg-feats">
              <Feat from>Todo lo de Despegue, y además</Feat>
              <Feat>4 Reels / TikToks editados al mes</Feat>
              <Feat>Community management diario</Feat>
              <Feat>1 colaboración con marca gestionada al mes</Feat>
              <Feat>Videollamada mensual de estrategia</Feat>
            </ul>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-primary">Reserva una llamada <Icon name="arrow" size={16} className="arrow" /></a>
          </div>

          {/* Marca */}
          <div className="pkg-card reveal">
            <div className="pkg-name">Marca</div>
            <div className="pkg-tagline">Operación completa para creadores que ya facturan.</div>
            <div className="pkg-price">
              <span className="custom">A medida</span>
            </div>
            <div className="pkg-divider"></div>
            <ul className="pkg-feats">
              <Feat from>Todo lo de Crecimiento, y además</Feat>
              <Feat>Full service de redes</Feat>
              <Feat>Colaboraciones con marca activas</Feat>
              <Feat>Paid media (Meta Ads) gestionado</Feat>
            </ul>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn">Hablemos de tu caso</a>
          </div>
        </div>

        <p className="pkg-note reveal">
          <b>Comisión del 10-15% solo sobre los deals con marca que yo cierre para ti.</b> <span className="script">Gano cuando tú ganas.</span>
        </p>
      </div>
    </section>
  );
}
window.Packages = Packages;

/* ----------------------------------------------------------------
   OFERTA DE LANZAMIENTO
---------------------------------------------------------------- */
function Launch({ showCounter }) {
  return (
    <section className="section-pad" id="lanzamiento">
      <div className="container">
        <div className="launch reveal">
          <div className="launch-inner">
            <div className="launch-top">
              <div>
                <div className="launch-kicker"><span className="pulse"></span>Plazas de fundador</div>
                <h2>Abro 3 plazas <span className="script">de fundador.</span></h2>
                <p className="launch-lead">
                  Trabajo de cerca con un número reducido de creadores para construir casos de éxito. Entras con condiciones que no se repiten.
                </p>
              </div>
              {showCounter && (
                <div className="slots">
                  <div className="slots-dots">
                    <span className="slots-dot taken"></span>
                    <span className="slots-dot free"></span>
                    <span className="slots-dot free"></span>
                  </div>
                  <div className="slots-label">2 de 3 plazas disponibles</div>
                </div>
              )}
            </div>

            <div className="launch-grid">
              <div className="launch-price">
                <div className="pname">Despegue</div>
                <div className="prow">
                  <span className="was">150€</span>
                  <span className="now">99€</span>
                  <span className="per">/mes</span>
                </div>
              </div>
              <div className="launch-price">
                <div className="pname">Crecimiento</div>
                <div className="prow">
                  <span className="was">290€</span>
                  <span className="now">190€</span>
                  <span className="per">/mes</span>
                </div>
              </div>
              <ul className="launch-benefits">
                <li><span className="check"><Icon name="check" size={18} /></span>Sin permanencia</li>
                <li><span className="check"><Icon name="check" size={18} /></span>Primer mes a prueba</li>
                <li><span className="check"><Icon name="check" size={18} /></span>Precio congelado para siempre</li>
              </ul>
            </div>

            <div className="launch-cta-row">
              <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-accent">
                Reserva tu plaza <Icon name="arrow" size={17} className="arrow" />
              </a>
              <span className="launch-fine">Plazas exclusivas — no es una rebaja, es acceso temprano.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Launch = Launch;

/* ----------------------------------------------------------------
   CONTACTO / CTA FINAL
---------------------------------------------------------------- */
function Contact() {
  return (
    <section className="section-pad contact" id="contacto">
      <div className="container">
        <h2 className="reveal">¿Hablamos<br /><span className="script">y reservas tu plaza?</span></h2>
        <p className="contact-sub reveal">
          20 minutos. Te digo sin rodeos qué haría con tu perfil y si puedo conseguirte colaboraciones. Si no encajamos, te lo digo igual.
        </p>
        <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-primary reveal">
          Reserva tu plaza <Icon name="arrow" size={18} className="arrow" />
        </a>

        <div className="contact-methods reveal">
          <a className="contact-chip" href={WA_LINK} target="_blank" rel="noopener">
            <Icon name="whatsapp" size={20} />
            <span><span className="clabel">WhatsApp</span><span className="cval">+34 674 991 378</span></span>
          </a>
          <a className="contact-chip" href="mailto:baleztenamiriam@gmail.com">
            <Icon name="mail" size={20} />
            <span><span className="clabel">Email</span><span className="cval">baleztenamiriam@gmail.com</span></span>
          </a>
          <a className="contact-chip" href={PORTFOLIO} target="_blank" rel="noopener">
            <Icon name="external" size={20} />
            <span><span className="clabel">Portfolio</span><span className="cval">Ver casos de éxito</span></span>
          </a>
          <a className="contact-chip" href={LINKEDIN} target="_blank" rel="noopener">
            <Icon name="linkedin" size={20} />
            <span><span className="clabel">LinkedIn</span><span className="cval">Miriam Baleztena</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
window.Contact = Contact;

/* ----------------------------------------------------------------
   FOOTER
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#top" className="wordmark">
          <span className="mark">MB</span>
          <span className="wm-text">
            <span className="wm-name">Miriam Baleztena</span>
          </span>
        </a>
        <span className="footer-copy">© 2026 · Social Media &amp; Community Manager · Barcelona</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
