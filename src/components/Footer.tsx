import { PROFILE } from '../data/portfolioData';
import { PageRoute } from '../utils/portfolio';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#F7F6F2] border-t border-[#DCDAD2] text-[#66645E] py-8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-medium text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer"
          >
            {PROFILE.name}
          </button>
          <span aria-hidden="true">·</span>
          <span>© 2026</span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PROFILE.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110] transition-colors"
          >
            YouTube
          </a>
          <a
            href={PROFILE.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110] transition-colors"
          >
            X
          </a>
          <a
            href={PROFILE.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110] transition-colors"
          >
            Discord
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#111110] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
