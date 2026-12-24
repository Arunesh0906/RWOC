// @ts-nocheck
'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  Code,
  Code2,
  GitBranch,
  Loader2,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import HeroExpandableCTA from '../../components/ui/hero-expandable-cta';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { eventsApi } from '../../lib/events';

const statusConfig = {
  draft: { label: 'Coming Soon', color: 'bg-neutral-700', icon: Clock },
  published: { label: 'Announced', color: 'bg-neutral-700', icon: Sparkles },
  registration: {
    label: 'Registration Open',
    color: 'bg-green-700',
    icon: Users,
  },
  ongoing: { label: 'Live Now', color: 'bg-red-600', icon: Trophy },
  completed: { label: 'Completed', color: 'bg-neutral-700', icon: CheckCircle },
};

const formatDate = dateString => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export default function HomeClient() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('teamToken');
    const eventSlug = localStorage.getItem('currentEventSlug');
    if (token && eventSlug) {
      router.replace(`/events/${eventSlug}/dashboard`);
      return;
    }

    const fetchEvents = async () => {
      try {
        const response = await eventsApi.getAll();
        const eventList =
          response.data?.data ?? response.data?.events ?? response.data ?? [];
        setEvents(Array.isArray(eventList) ? eventList : []);
      } catch (err) {
        const status = err?.response?.status;
        if (!err?.response || status >= 500) {
          console.warn(
            `Events API unavailable${status ? ` (HTTP ${status})` : ''} — backend may be offline.`
          );
        } else {
          console.error('Failed to fetch events:', err);
        }
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [router]);

  const features = [
    {
      icon: Code2,
      title: 'Open Source Contributions',
      description: 'Contribute to real-world projects and build your portfolio with meaningful code.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Form teams, collaborate with peers, and compete together in structured challenges.',
    },
    {
      icon: Award,
      title: 'Recognition & Prizes',
      description: 'Top performers earn certificates, swag, and cash rewards.',
    },
    {
      icon: GitBranch,
      title: 'Git & GitHub Workflows',
      description: 'Practice version control, pull requests, and real code review cycles.',
    },
  ];

  const stats = [
    { value: '500+', label: 'Participants', icon: Users },
    { value: '50+', label: 'Projects', icon: Code },
    { value: '100+', label: 'PRs Merged', icon: GitBranch },
    { value: '₹50K+', label: 'Prize Pool', icon: Trophy },
  ];

  const steps = [
    {
      step: '01',
      title: 'Register Your Team',
      description: 'Create an account and form a team with your peers.',
      icon: Users,
    },
    {
      step: '02',
      title: 'Complete Challenges',
      description: 'Compete in quizzes and ship pull requests on real repositories.',
      icon: Code,
    },
    {
      step: '03',
      title: 'Win Prizes',
      description: 'Climb the leaderboard and claim rewards.',
      icon: Trophy,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-red-600/40">
      {/* Hero Section */}
      <section className="relative border-b border-white/10">
        <div className="relative z-10 container max-w-6xl mx-auto px-4 pt-24 pb-20 md:pt-32 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-left space-y-7"
          >
            {/* Status Tag */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm border border-white/15 bg-[#111113]">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-neutral-200 font-medium text-xs tracking-wide uppercase">
                RWOC 2026 is Live
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">
              Mantra<span className="text-red-500">stra</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-neutral-400 max-w-xl leading-relaxed">
              MMMUT&apos;s open-source program. Contribute to real projects,
              work with mentors, and compete for prizes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-start items-start sm:items-center pt-2">
              <HeroExpandableCTA buttonText="Register Now" eventSlug="rwoc-2026" />
              <Link href="#events">
                <Button
                  size="lg"
                  variant="outline"
                  className="px-7 py-6 text-base border-white/15 bg-transparent hover:bg-white/5 hover:border-red-500/60 text-white font-semibold"
                >
                  Explore Events
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 border border-white/10 rounded-sm bg-[#111113] divide-x divide-y md:divide-y-0 divide-white/10 mt-14 max-w-4xl overflow-hidden">
              {stats.map(stat => (
                <div key={stat.label} className="p-6 text-left">
                  <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-b border-white/10 bg-[#0a0a0a]">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Why Join
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Built for builders
            </h2>
            <p className="text-neutral-400 text-base md:text-lg">
              Whether you are shipping your first pull request or leading a team,
              the format stays practical from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map(feature => (
              <Card
                key={feature.title}
                className="border border-white/10 bg-[#111113] hover:border-red-500/50 transition-colors rounded-sm"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-neutral-400 text-sm md:text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-24 border-b border-white/10 bg-[#0a0a0a]">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
                Active Events
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                Choose your challenge
              </h2>
            </div>
            <p className="text-neutral-400 max-w-md text-sm md:text-base">
              Register your team and compete in live and upcoming events.
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-red-500" />
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {events.slice(0, 6).map((event, index) => {
                const status = statusConfig[event.status] || statusConfig.draft;
                const StatusIcon = status.icon;

                return (
                  <Link key={event._id || index} href={`/events/${event.slug}`}>
                    <Card className="group h-full border border-white/10 bg-[#111113] hover:border-red-500/60 transition-colors cursor-pointer rounded-sm">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold text-white ${status.color}`}
                          >
                            {status.label}
                          </span>
                        </div>
                        <CardTitle className="text-xl text-white group-hover:text-red-400 transition-colors line-clamp-1">
                          {event.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 text-neutral-400">
                          {event.description || 'Register and compete with other teams.'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm text-neutral-500">
                          {event.eventStart && (
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4 text-red-500" />
                              {formatDate(event.eventStart)}
                            </span>
                          )}
                          {event.maxTeams && (
                            <span className="flex items-center gap-1.5">
                              <Users className="w-4 h-4 text-red-500" />
                              {event.registeredCount || 0}/{event.maxTeams}
                            </span>
                          )}
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="ghost"
                          className="w-full justify-between text-neutral-200 hover:text-white hover:bg-white/5 border border-white/10"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-left p-10 border border-white/10 rounded-sm bg-[#111113]">
              <h3 className="text-xl font-semibold text-white mb-2">No events loaded</h3>
              <p className="text-neutral-400 text-sm max-w-md">
                Check back shortly for upcoming events and competitions.
              </p>
            </div>
          )}

          {events.length > 6 && (
            <div className="mt-10">
              <Link href="/events">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/15 bg-transparent hover:bg-white/5 hover:border-red-500/60 text-white font-semibold"
                >
                  View All Events
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 border-b border-white/10 bg-[#0a0a0a]">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-500 mb-3">
              Process
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map(item => (
              <div
                key={item.step}
                className="p-7 rounded-sm border border-white/10 bg-[#111113] flex flex-col gap-5"
              >
                <span className="font-mono text-sm font-semibold text-red-500">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/events/rwoc-2026">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-500 text-white font-semibold px-8 py-6 text-base border-0"
              >
                Go to RWOC 2026
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container max-w-6xl mx-auto px-4 text-left space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Ready to start?
          </h2>
          <p className="text-base md:text-lg text-neutral-400 max-w-xl">
            Register your team for RWOC 2026 and begin contributing.
          </p>
          <div className="pt-2">
            <Link href="/events/rwoc-2026">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-neutral-200 font-semibold px-8 py-6 text-base"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
