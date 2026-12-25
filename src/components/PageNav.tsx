import { PageRoute } from '../utils/portfolio';

interface PageNavProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const LINKS: { route: PageRoute; label: string }[] = [
  { route: 'work', label: 'Work' },
  { route: 'cv', label: 'CV' },
  { route: 'streams', label: 'Streams' },
  { route: 'music', label: 'Music' },
];

/**
 * Quiet inline typographic navigation row sitting directly inside each sub-page
 * flow — no sticky top bar or boxed header shell.
 */
export function PageNav({ activeRoute, onNavigate }: PageNavProps) {
  return (
    <nav
      aria-label="Page navigation"
      className="no-print flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 sm:mb-14 border-b border-[#DCDAD2] text-xs sm:text-sm"
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer font-medium whitespace-nowrap"
      >
        ← Nishan
      </button>

      <div className="flex flex-wrap items-center gap-5 sm:gap-7">
        {LINKS.map((link) => {
          const isActive = activeRoute === link.route;
          return (
            <button
              key={link.route}
              type="button"
              onClick={() => onNavigate(link.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`cursor-pointer transition-colors whitespace-nowrap pb-0.5 ${
                isActive
                  ? 'text-[#111110] font-medium border-b border-[#111110]'
                  : 'text-[#66645E] hover:text-[#111110]'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
