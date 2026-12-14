import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BloomLogo } from './BloomLogo';

const NAV_ITEMS = [
  { id: 'identite', label: 'Identité' },
  { id: 'territoires', label: 'Territoires' },
  { id: 'methode-ctb', label: 'Méthode CTB' },
  { id: 'logo-palette', label: 'Logo & Couleurs' },
  { id: 'usages', label: 'Usages' },
];

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('identite');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);

      const sectionIds = [...NAV_ITEMS.map((i) => i.id), 'laboratoire'];
      let current = 'identite';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F9F6F9]/95 backdrop-blur-sm border-b border-[#E4DAE0]">
      <div className="max-w-[1180px] mx-auto px-6 h-[64px] flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark element */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="whitespace-nowrap shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#720D35]"
          aria-label="BLOOM — Retour en haut de la charte"
        >
          <BloomLogo
            inkColor="#720D35"
            oliveColor="#D42F70"
            bgColor="#F9F6F9"
            withBaseline={false}
            className="w-[92px] h-auto"
          />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Chapitres de la charte"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5A4450]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive
                    ? 'text-[#720D35] border-[#720D35]'
                    : 'border-transparent hover:text-[#720D35] hover:border-[#720D35]/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo('laboratoire')}
            className="px-4 py-2 text-sm font-medium bg-[#720D35] text-[#F2E66D] hover:bg-[#5B092A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#720D35]"
          >
            Laboratoire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#720D35] hover:bg-[#EFE7EC] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle mobile chapter menu */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="lg:hidden bg-[#F9F6F9] border-t border-[#E4DAE0] px-6 py-4 flex flex-col gap-3"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(item.id);
              }}
              className={`py-2 text-sm font-medium border-b border-[#E4DAE0]/60 last:border-b-0 ${
                activeId === item.id ? 'text-[#720D35]' : 'text-[#5A4450]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Thin reading progress bar */}
      <div className="h-[2px] w-full bg-[#E4DAE0]/60">
        <div
          className="h-full bg-[#D42F70] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
