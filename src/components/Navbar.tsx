import { useState, useEffect, useCallback } from 'react';
import { Clock, Menu, X, ArrowRight } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

function getLondonTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Europe/London',
  }).format(new Date());
}

export default function Navbar() {
  const [londonTime, setLondonTime] = useState(getLondonTime);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLondonTime(getLondonTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) setMobileOpen(false);
    },
    []
  );

  const navLinks = ['Projects', 'Studio', 'Journal', 'Connect'];

  return (
    <>
      <nav className="relative z-20">
        <div className="max-w-[1440px] mx-auto p-2 sm:p-3">
          <div className="bg-white rounded-full px-5 py-[5px] flex items-center justify-between">
            {/* Left: Logo + Nav Links */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-[10px] sm:text-[11px] font-bold tracking-tight">
                  AX
                </span>
              </div>
              <div className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-[14px] text-gray-900 hover:text-gray-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Time, CTA */}
            <div className="hidden md:flex items-center gap-4">
              <span className="hidden lg:inline text-[13px] text-gray-600 whitespace-nowrap">
                Taking on projects for Q1 2026
              </span>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-600 whitespace-nowrap">
                <Clock size={14} />
                <span className="tabular-nums">{londonTime} in London</span>
              </div>
              <AnimatedButton
                text="Book a strategy call"
                className="bg-gray-900 text-[13px] font-medium text-white pl-0 pr-0 py-2"
                iconClassName="w-6 h-6 bg-white"
                arrowColor="white"
              />
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60"
          onClick={handleOverlayClick}
        >
          <div
            className="absolute bottom-0 left-0 right-0 mx-3 mb-3 bg-white rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] translate-y-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Time Badge */}
              <div className="inline-flex items-center gap-1.5 text-[13px] text-gray-600 bg-gray-100 rounded-full px-3 py-1.5 mb-8">
                <Clock size={14} />
                <span className="tabular-nums">{londonTime} in London</span>
              </div>

              {/* Nav Links */}
              <div className="flex flex-col gap-6 mb-10">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-[28px] sm:text-[32px] font-medium text-gray-900 leading-tight"
                  >
                    {link}
                  </a>
                ))}
              </div>

              {/* CTA */}
              <button
                className="w-full bg-gray-900 text-white rounded-full py-3.5 flex items-center justify-center gap-2 text-[15px] font-medium cursor-pointer"
                onClick={() => setMobileOpen(false)}
              >
                Start a project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Close button */}
            <button
              className="absolute top-4 right-4 w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center cursor-pointer"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
