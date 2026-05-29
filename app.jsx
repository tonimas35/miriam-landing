/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakToggle,
   Nav, Hero, Credentials, Differentiator, Packages, Launch, Contact, Footer */
const { useEffect } = React;

const ACCENTS = {
  terracota: { accent: "#C2703B", ink: "#FFFFFF" },
  oliva:     { accent: "#7C7A45", ink: "#FFFFFF" },
  burdeos:   { accent: "#9A4438", ink: "#FFFFFF" },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "terracota",
  "heroVariant": "split",
  "showCounter": true,
  "countAnim": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const accent = ACCENTS[t.accent] || ACCENTS.terracota;

  // Aplica tokens al :root
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--accent", accent.accent);
    r.style.setProperty("--accent-ink", accent.ink);
  }, [accent.accent, accent.ink]);

  // Scroll premium: Lenis (scroll suave con inercia) + GSAP ScrollTrigger
  // (entradas encadenadas + parallax sutil). Con fallback accesible.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll(".reveal"));

    // Sin animación (reduced-motion o librerías no cargadas): todo visible.
    if (reduce || !window.gsap || !window.ScrollTrigger) {
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Lenis — scroll con inercia, sincronizado con el reloj de GSAP
    let lenis = null;
    let rafId = null;
    const anchors = [];
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);

      // Enlaces ancla (#top, #paquetes…) → scroll suave con Lenis
      document.querySelectorAll('a[href^="#"]').forEach((a) => {
        const id = a.getAttribute("href");
        if (!id || id.length <= 1) return;
        const onClick = (e) => { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); };
        a.addEventListener("click", onClick);
        anchors.push([a, onClick]);
      });
    }

    const ctx = gsap.context(() => {
      // Reveals encadenados al entrar en viewport
      gsap.set(".reveal", { opacity: 0, y: 26 });
      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
            stagger: 0.09, overwrite: true,
          }),
      });

      // Parallax sutil del halo del hero
      gsap.to(".hero-bg .glow", {
        yPercent: 28, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      anchors.forEach(([a, fn]) => a.removeEventListener("click", fn));
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, [t.heroVariant, t.showCounter]);

  return (
    <React.Fragment>
      <Nav />
      <Hero variant={t.heroVariant} countEnabled={t.countAnim} />
      <Credentials countEnabled={t.countAnim} />
      <Differentiator />
      <Packages />
      <Launch showCounter={t.showCounter} />
      <Contact />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Hero" />
        <TweakRadio
          label="Variante"
          value={t.heroVariant}
          options={["centered", "split", "statement"]}
          onChange={(v) => setTweak("heroVariant", v)}
        />
        <TweakSection label="Color" />
        <TweakRadio
          label="Acento"
          value={t.accent}
          options={["terracota", "oliva", "burdeos"]}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakSection label="Movimiento" />
        <TweakToggle
          label="Conteo animado"
          value={t.countAnim}
          onChange={(v) => setTweak("countAnim", v)}
        />
        <TweakToggle
          label="Contador de plazas"
          value={t.showCounter}
          onChange={(v) => setTweak("showCounter", v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
