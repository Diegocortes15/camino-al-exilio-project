import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const f = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // show after scrolling past 800px AND hide near the footer
      setShow(y > 800 && max - y > 180);
    };
    window.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    f();
    return () => {
      window.removeEventListener('scroll', f);
      window.removeEventListener('resize', f);
    };
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full accent-bg text-ink accent-glow hover:scale-110 transition-all duration-300 flex items-center justify-center ${
        show
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <ArrowUp size={18} strokeWidth={2.2} />
    </button>
  );
}
