'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';

const Layout = ({ children }) => {
  const { team, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push('/events');
  };

  const getEventSlug = () => {
    const match = pathname.match(/\/events\/([^\/]+)/);
    return match ? match[1] : null;
  };

  const eventSlug = getEventSlug();

  const navLinks =
    team && eventSlug
      ? [
          { name: 'Dashboard', path: `/events/${eventSlug}/dashboard` },
          { name: 'Quizzes', path: `/events/${eventSlug}/quizzes` },
          { name: 'Profile', path: `/events/${eventSlug}/profile` },
          { name: 'Leaderboard', path: `/events/${eventSlug}/leaderboard` },
        ]
      : [
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events' },
          { name: 'RWOC', path: '/events/rwoc-2026', isLive: true },
        ];

  const isActive = path => pathname === path;

  useEffect(() => {
    if (!team) return;

    const token = localStorage.getItem('teamToken');
    if (!token) return;

    const currentEventSlug = localStorage.getItem('currentEventSlug');
    const targetSlug = eventSlug || currentEventSlug;

    const isHome = pathname === '/';
    const isEventsList = pathname === '/events';
    const isEventLanding =
      /^\/events\/[^\/]+$/.test(pathname) &&
      !pathname.endsWith('/dashboard');

    if ((isHome || isEventsList || isEventLanding) && targetSlug) {
      router.replace(`/events/${targetSlug}/dashboard`);
    }
  }, [team, pathname, eventSlug, router]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50">
        <div
          className={`transition-colors duration-200 border-b ${
            scrolled
              ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-white/10'
              : 'bg-[#0a0a0a]/90 border-white/5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Brand */}
              <Link href="/" className="flex items-center group">
                <span className="text-lg font-bold tracking-wider uppercase text-white">
                  MMMUT <span className="text-red-500">RESO</span>
                </span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors flex items-center gap-2 ${
                      isActive(link.path)
                        ? 'bg-red-600 text-white'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    {link.isLive && (
                      <span className="px-1.5 py-0.5 rounded bg-red-500/15 border border-red-500/30 text-[10px] font-semibold text-red-400 uppercase tracking-wider">
                        Live
                      </span>
                    )}
                  </Link>
                ))}
              </nav>

              {/* User Actions */}
              <div className="hidden md:flex items-center gap-3">
                {team ? (
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#111113] border border-white/10">
                      <span className="h-2 w-2 rounded-full bg-red-500" />
                      <span className="text-sm text-white font-medium">
                        {team.teamName}
                      </span>
                    </div>
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      className="border-white/15 bg-transparent hover:bg-white/5 text-white"
                      size="sm"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link href="/events">
                    <Button
                      className="bg-red-600 hover:bg-red-500 text-white font-semibold border-0"
                      size="sm"
                    >
                      View Events
                    </Button>
                  </Link>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 rounded-sm border border-white/10 text-neutral-300 hover:text-white hover:border-white/25 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mx-4 mt-2 bg-[#111113] rounded-sm border border-white/10 overflow-hidden">
            <div className="p-2 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-sm text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-red-600 text-white'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.isLive && (
                    <span className="px-1.5 py-0.5 rounded bg-red-500/15 border border-red-500/30 text-[10px] font-semibold text-red-400 uppercase">
                      Live
                    </span>
                  )}
                </Link>
              ))}
            </div>
            <div className="p-3 border-t border-white/10">
              {team ? (
                <div className="space-y-2.5">
                  <div className="px-3 py-2 rounded-sm bg-[#0a0a0a] border border-white/10">
                    <span className="text-xs text-neutral-500 block">
                      Logged in as
                    </span>
                    <span className="text-sm text-white font-medium">
                      {team.teamName}
                    </span>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full border-white/15 bg-transparent hover:bg-white/5 text-white"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <Link href="/events">
                  <Button className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold">
                    View Events
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">{children}</main>
    </div>
  );
};

export default Layout;
