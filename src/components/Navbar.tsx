import {Fragment, useState} from 'react';

export type NavSection = 'Labs' | 'Studio' | 'Openings' | 'Shop' | 'Get in touch';

interface NavbarProps {
  onSelectSection: (section: NavSection) => void;
}

const NAV_LINKS: Array<Exclude<NavSection, 'Get in touch'>> = [
  'Labs',
  'Studio',
  'Openings',
  'Shop',
];

export function Navbar({onSelectSection}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: NavSection,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onSelectSection(section);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
          }}
          className="flex items-center gap-3 text-white shrink-0"
        >
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-white whitespace-nowrap"
            style={{fontFamily: 'var(--font-heading)'}}
          >
            Mainframe®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white select-none leading-none"
            style={{letterSpacing: '-0.02em'}}
          >
            ✳︎
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center text-[23px] text-white"
        >
          {NAV_LINKS.map((label, index) => (
            <Fragment key={label}>
              <a
                href={`#${label.toLowerCase()}`}
                onClick={(e) => handleLinkClick(e, label)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre">
                  ,{' '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'Get in touch')}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0"
        >
          Get in touch
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black rotate-45 translate-y-[7px]' : 'bg-white'
            }`}
          />
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black opacity-0' : 'bg-white'
            }`}
          />
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black -rotate-45 -translate-y-[7px]' : 'bg-white'
            }`}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        {NAV_LINKS.map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleLinkClick(e, label)}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={(e) => handleLinkClick(e, 'Get in touch')}
          className="text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
