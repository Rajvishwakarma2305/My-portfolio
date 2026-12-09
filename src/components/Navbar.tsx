import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'community', label: 'Community' },
  { id: 'skills', label: 'Skills' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 flex h-[88px] items-center justify-between border-b border-[#ccdcf5]/14 px-[var(--gutter)] transition-colors duration-300 md:h-[104px] ${
        scrolled ? 'bg-[#030303]/82 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* Plain editorial anchor — explicitly skipping logos or Raj's name as a logo */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          handleLink('top');
        }}
        className="font-mono text-[11px] tracking-[1.2px] text-[#aaa9a4] transition-colors hover:text-[#ff8c59] whitespace-nowrap shrink-0"
      >
        BUILDER&apos;S PLAYGROUND · MUMBAI
      </a>

      {/* Navigation links + Pill Contact CTA matching Sarthak's header */}
      <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => {
              e.preventDefault();
              handleLink(link.id);
            }}
            className="text-[12px] text-[#f1eee8] transition-colors hover:text-[#ff8c59] whitespace-nowrap shrink-0"
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleLink('contact');
          }}
          className="gradient-arrow-btn group ml-4 inline-flex items-center gap-5 rounded-full border border-[#4c4c4c] px-5 py-3 text-[12px] font-medium text-[#f1eee8] whitespace-nowrap shrink-0"
        >
          <span>Let&apos;s talk</span>
          <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMobileOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#f1eee8] md:hidden"
      >
        <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[88px] border-b border-[#ccdcf5]/14 bg-[#0b0b0b]/96 px-6 py-6 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.id);
                }}
                className="flex items-center justify-between border-b border-[#ccdcf5]/10 py-4 text-base text-[#f1eee8]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink('contact');
              }}
              className="mt-4 flex items-center justify-between pt-3 text-base text-[#ff8c59]"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
