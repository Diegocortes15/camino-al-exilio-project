import { useEffect, useState } from 'react';
import type { Lang } from '@/types/content';
import { I18N } from '@/config/i18n';
import { sections } from '@/config/sections';
import { ACCENT_PRESETS, theme as themeDefaults } from '@/config/theme';
import { useTweaks } from '@/hooks/useTweaks';
import { useSpotlight } from '@/hooks/useSpotlight';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Loader } from '@/components/Loader';
import { BackToTop } from '@/components/BackToTop';
import { TweaksPanel } from '@/components/TweaksPanel';

import { Hero } from '@/components/sections/Hero';
import { BandAbout } from '@/components/sections/BandAbout';
import { ShowsList } from '@/components/sections/ShowsList';
import { Gallery } from '@/components/sections/Gallery';
import { Videos } from '@/components/sections/Videos';
import { Instagram } from '@/components/sections/Instagram';
import { ContactForm } from '@/components/sections/ContactForm';

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [tweaks, setTweak] = useTweaks(themeDefaults);
  const [loaderDone, setLoaderDone] = useState(false);

  const t = I18N[lang];

  // Apply accent CSS variables whenever the accent changes
  useEffect(() => {
    const preset = ACCENT_PRESETS[tweaks.accent] ?? ACCENT_PRESETS.mint;
    document.documentElement.style.setProperty('--accent', preset.hex);
    document.documentElement.style.setProperty('--accent-rgb', preset.rgb);
  }, [tweaks.accent]);

  // Toggle grain class on body
  useEffect(() => {
    document.body.classList.toggle('grain', tweaks.grain);
  }, [tweaks.grain]);

  // Skip loader entirely when disabled in config
  useEffect(() => {
    if (!tweaks.loader) setLoaderDone(true);
  }, [tweaks.loader]);

  const spotRef = useSpotlight(tweaks.spotlight);

  const onBook = () => {
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {tweaks.spotlight && <div ref={spotRef} className="spotlight" aria-hidden="true" />}

      {tweaks.loader && !loaderDone && <Loader t={t} onDone={() => setLoaderDone(true)} />}

      <Header t={t} lang={lang} setLang={setLang} onBook={onBook} />

      <main>
        {sections.hero && <Hero t={t} onBook={onBook} />}
        {sections.sobre && <BandAbout t={t} lang={lang} />}
        {sections.shows && <ShowsList t={t} lang={lang} />}
        {sections.galeria && <Gallery t={t} />}
        {sections.videos && <Videos t={t} lang={lang} />}
        {sections.instagram && <Instagram t={t} lang={lang} />}
        {sections.contacto && <ContactForm t={t} lang={lang} />}
      </main>

      <Footer t={t} lang={lang} setLang={setLang} />

      <BackToTop />

      <TweaksPanel tweaks={tweaks} setTweak={setTweak} />
    </>
  );
}
