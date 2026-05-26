// app.jsx — main App, tweaks state, theme application


const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#ff5b1f",
  "theme": "dark",
  "heroVariant": "poster",
  "servicesVariant": "grid",
  "density": "regular"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks via CSS vars + data-attrs
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.setAttribute('data-theme', t.theme);
    document.body.setAttribute('data-density', t.density);
    // accent-ink chooses readable text on accent (dark by default; for very dark accents we'd flip but keep simple)
    document.documentElement.style.setProperty('--accent-ink', isLight(t.accent) ? '#0d0d0b' : '#f4f1e8');
  }, [t.accent, t.theme, t.density]);

  return (
    <>
      <Nav accent={t.accent} />
      <Hero variant={t.heroVariant} />
      <BrandStrip />
      <Services variant={t.servicesVariant} />
      <Portfolio />
      <Process />
      <Clients />
      <CTA />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Тема" />
        <TweakRadio
          label="Фон"
          value={t.theme}
          options={[
            { value: 'dark',  label: 'Тёмная' },
            { value: 'cream', label: 'Светлая' },
          ]}
          onChange={(v) => setTweak('theme', v)}
        />
        <TweakColor
          label="Акцент"
          value={t.accent}
          options={['#ff5b1f', '#d4ff4a', '#ff3b30', '#229ED9', '#f5f1e6']}
          onChange={(v) => setTweak('accent', v)}
        />

        <TweakSection label="Hero" />
        <TweakRadio
          label="Вариант"
          value={t.heroVariant}
          options={[
            { value: 'poster',  label: 'Постер' },
            { value: 'split',   label: 'Сплит' },
            { value: 'marquee', label: 'Бегущая' },
          ]}
          onChange={(v) => setTweak('heroVariant', v)}
        />

        <TweakSection label="Услуги" />
        <TweakRadio
          label="Вёрстка"
          value={t.servicesVariant}
          options={[
            { value: 'grid', label: 'Карточки' },
            { value: 'list', label: 'Список' },
          ]}
          onChange={(v) => setTweak('servicesVariant', v)}
        />

        <TweakSection label="Плотность" />
        <TweakRadio
          label="Воздух"
          value={t.density}
          options={[
            { value: 'compact', label: 'Плотно' },
            { value: 'regular', label: 'Норма' },
            { value: 'comfy',   label: 'Просторно' },
          ]}
          onChange={(v) => setTweak('density', v)}
        />
      </TweaksPanel>
    </>
  );
}

function isLight(hex) {
  const h = hex.replace('#','');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
  // perceived luminance
  const L = (0.299*r + 0.587*g + 0.114*b) / 255;
  return L > 0.7;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
