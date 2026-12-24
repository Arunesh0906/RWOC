// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  FileText,
  Github,
  Loader2,
  LogOut,
  PlayCircle,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { eventsApi } from "../../../../lib/events";
import { quizzesApi } from "../../../../lib/quizzes";
import { teamsApi } from "../../../../lib/teams";
import { useAuth } from "../../../../context/AuthContext";

export default function DashboardPage({ params }) {
  const unwrappedParams = use(params);
  const { slug } = unwrappedParams;
  const router = useRouter();
  const { logout } = useAuth();

  const [event, setEvent] = useState(null);
  const [team, setTeam] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("teamToken");
    const storedTeam = localStorage.getItem("team");

    if (!token) {
      router.push(`/events/${slug}/login`);
      return;
    }

    if (storedTeam) {
      try {
        setTeam(JSON.parse(storedTeam));
      } catch (e) { }
    }

    const fetchData = async () => {
      try {
        // Fetch event
        const eventRes = await eventsApi.getBySlug(slug);
        setEvent(eventRes.data?.data || eventRes.data);

        // Fetch dashboard data
        try {
          const dashRes = await teamsApi.getDashboard(slug);
          const dashData = dashRes.data?.data || dashRes.data;
          setDashboardData(dashData);
          localStorage.setItem("dashboardData", JSON.stringify(dashData));
        } catch (e) {
          console.log("Dashboard data not available");
        }

        // Fetch quizzes
        try {
          const quizRes = await quizzesApi.getAll(slug);
          const quizList = quizRes.data?.data ?? quizRes.data ?? [];
          setQuizzes(Array.isArray(quizList) ? quizList : []);
        } catch (e) {
          console.log("Quizzes not available");
        }
      } catch (err) {
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug, router]);

  const handleLogout = () => {
    logout();
    router.push(`/events/${slug}`);
  };

  const teamCurrentRound =
    dashboardData?.roundStatuses?.reduce((max, r) => {
      if (
        r.status === "qualified" ||
        r.status === "eligible" ||
        r.status === "completed"
      ) {
        return Math.max(max, r.roundNumber);
      }
      return max;
    }, 1) || 1;

  console.log(teamCurrentRound)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-red-400" />
      </div>
    );
  }

  const quickActions = [
    {
      href: `/events/${slug}/quizzes`,
      icon: PlayCircle,
      title: "Quizzes",
      description: "Take quizzes",
      color: "cyan",
      count: quizzes.length,
    },
    ...(teamCurrentRound >= 3
      ? [
        {
          href: `/events/${slug}/issues`,
          icon: Github,
          title: "Issues",
          description: "Solve issues",
          color: "green",
        },
      ]
      : []),
    ...(event?.leaderboardPublished || teamCurrentRound >= 2
      ? [
        {
          href: `/events/${slug}/leaderboard`,
          icon: BarChart3,
          title: "Leaderboard",
          description: "View rankings",
          color: "purple",
        },
      ]
      : []),
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <Link
              href={`/events/${slug}`}
              className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 text-sm mb-2"
            >
              ← Back to {event?.title || "Event"}
            </Link>
            <h1 className="text-3xl font-bold text-white">
              {team?.teamName || "Team Dashboard"}
            </h1>
            <p className="text-neutral-400">{event?.title}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </motion.div>

        {/* Team Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-red-500/20 bg-gradient-to-r from-red-500/5 to-rose-500/5">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="p-4 rounded-md bg-gradient-to-br from-red-500/20 to-rose-500/10 border border-red-500/20">
                  <Users className="w-8 h-8 text-red-400" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white mb-1">
                    {team?.teamName || "Your Team"}
                  </h2>
                  <p className="text-neutral-400">
                    {team?.collegeName || "College"}
                  </p>
                  {team?.teamId && (
                    <p className="text-sm text-neutral-500 mt-1">
                      Team ID: {team.teamId}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-sm bg-white/5">
                    <p className="text-2xl font-bold text-white">
                      {dashboardData?.points?.totalPoints || 0}
                    </p>
                    <p className="text-xs text-neutral-500">Points</p>
                  </div>
                  <div className="text-center p-3 rounded-sm bg-white/5">
                    <p className="text-2xl font-bold text-white">
                      {dashboardData?.rank || "-"}
                    </p>
                    <p className="text-xs text-neutral-500">Rank</p>
                  </div>
                  <div className="text-center p-3 rounded-sm bg-white/5">
                    <p className="text-2xl font-bold text-white">
                      {teamCurrentRound}
                    </p>
                    <p className="text-xs text-neutral-500">Round</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tournament Progression */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {(() => {
            const roundsList =
              event?.rounds && event.rounds.length > 0
                ? event.rounds
                : [
                    { roundNumber: 1, name: "Round 1", type: "quiz" },
                    { roundNumber: 2, name: "Round 2", type: "issues" },
                    { roundNumber: 3, name: "Round 3", type: "submission" },
                  ];
            const totalRounds = roundsList.length;
            const currentIdx = Math.max(
              0,
              Math.min(
                totalRounds,
                roundsList.filter((r) => {
                  const s = dashboardData?.roundStatuses?.find(
                    (d) => d.roundNumber === r.roundNumber,
                  )?.status;
                  return (
                    s === "qualified" ||
                    s === "completed" ||
                    r.roundNumber === teamCurrentRound
                  );
                }).length,
              ),
            );
            const progressPct =
              totalRounds > 0 ? Math.round((currentIdx / totalRounds) * 100) : 0;

            const fmtDate = (d) =>
              d
                ? new Date(d).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : null;

            return (
              <Card className="border border-white/10 bg-[#111113] rounded-md overflow-hidden">
                <CardHeader className="border-b border-white/10 pb-4 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-base md:text-lg text-white font-bold tracking-tight">
                        Tournament Progression
                      </CardTitle>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Track your team&apos;s stage, scores, and status across all rounds.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-neutral-300 px-2.5 py-1 rounded-sm bg-[#0a0a0a] border border-white/10 shrink-0">
                      Round <span className="text-red-500 font-semibold">{teamCurrentRound}</span> / {totalRounds}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-red-600 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </CardHeader>

                <CardContent className="p-5 md:p-6">
                  <div className="relative">
                    {roundsList.map((round, index) => {
                      const roundNum = round.roundNumber;
                      const isLast = index === roundsList.length - 1;
                      const statusDoc = dashboardData?.roundStatuses?.find(
                        (s) => s.roundNumber === roundNum,
                      );
                      const isQualified = statusDoc?.status === "qualified";
                      const isEliminated = statusDoc?.status === "eliminated";
                      const isCompleted = statusDoc?.status === "completed";
                      const isEligible = statusDoc?.status === "eligible";
                      const isActive = teamCurrentRound === roundNum && !isQualified && !isEliminated;

                      let nodeClass =
                        "bg-[#0a0a0a] border-white/15 text-neutral-500";
                      let badgeClass =
                        "bg-white/5 border-white/10 text-neutral-400";
                      let rowClass =
                        "bg-[#0d0d0f] border-white/5";
                      let titleClass = "text-neutral-400";
                      let lineClass = "bg-white/10";
                      let statusText = "Locked";
                      let nodeLabel = String(roundNum).padStart(2, "0");

                      if (isQualified) {
                        nodeClass =
                          "bg-green-500/15 border-green-500/50 text-green-400";
                        badgeClass =
                          "bg-green-500/10 border-green-500/30 text-green-400";
                        rowClass = "bg-[#0d0d0f] border-green-500/25";
                        titleClass = "text-white";
                        lineClass = "bg-green-500/40";
                        statusText = "Qualified";
                        nodeLabel = "✓";
                      } else if (isEliminated) {
                        nodeClass =
                          "bg-red-950/60 border-red-500/40 text-red-400";
                        badgeClass =
                          "bg-red-950/60 border-red-500/30 text-red-400";
                        rowClass = "bg-[#0d0d0f] border-red-500/20";
                        titleClass = "text-neutral-300";
                        statusText = "Eliminated";
                        nodeLabel = "✕";
                      } else if (isActive) {
                        nodeClass =
                          "bg-red-600 border-red-500 text-white";
                        badgeClass =
                          "bg-red-500/15 border-red-500/40 text-red-400";
                        rowClass = "bg-[#161011] border-red-500/40";
                        titleClass = "text-white";
                        lineClass = "bg-red-500/30";
                        statusText = "Current";
                      } else if (isCompleted) {
                        nodeClass =
                          "bg-red-500/15 border-red-500/40 text-red-400";
                        badgeClass =
                          "bg-red-500/10 border-red-500/25 text-red-400";
                        rowClass = "bg-[#0d0d0f] border-white/10";
                        titleClass = "text-white";
                        lineClass = "bg-red-500/30";
                        statusText = "Completed";
                        nodeLabel = "✓";
                      } else if (isEligible) {
                        nodeClass =
                          "bg-red-500/10 border-red-500/30 text-red-400";
                        badgeClass =
                          "bg-red-500/10 border-red-500/25 text-red-300";
                        rowClass = "bg-[#0d0d0f] border-white/10";
                        titleClass = "text-neutral-200";
                        statusText = "Eligible";
                      }

                      const startLabel = fmtDate(round.startDate);
                      const endLabel = fmtDate(round.endDate);
                      const dateRange =
                        startLabel && endLabel
                          ? `${startLabel} – ${endLabel}`
                          : startLabel || endLabel;
                      const roundHeading =
                        round.name && round.name.trim() !== ""
                          ? round.name
                          : `Round ${roundNum}`;

                      return (
                        <div
                          key={roundNum}
                          className={`relative flex items-stretch gap-4 ${isLast ? "" : "pb-4"}`}
                        >
                          {/* Vertical rail + node */}
                          <div className="relative flex flex-col items-center shrink-0 w-9">
                            <div
                              className={`relative z-10 w-9 h-9 rounded-sm border flex items-center justify-center font-mono text-xs font-bold ${nodeClass}`}
                            >
                              {nodeLabel}
                            </div>
                            {!isLast && (
                              <div className={`w-px flex-1 mt-2 ${lineClass}`} />
                            )}
                          </div>

                          {/* Step card */}
                          <div
                            className={`flex-1 min-w-0 rounded-sm border px-4 py-3.5 transition-colors ${rowClass}`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                                    Stage {String(roundNum).padStart(2, "0")}
                                  </span>
                                  {round.type && (
                                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-white/5 border border-white/10 text-neutral-400">
                                      {round.type}
                                    </span>
                                  )}
                                </div>
                                <p className={`text-sm md:text-base font-semibold mt-0.5 ${titleClass}`}>
                                  {roundHeading}
                                </p>
                              </div>

                              <span
                                className={`self-start sm:self-center inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[10px] font-semibold uppercase tracking-widest shrink-0 ${badgeClass}`}
                              >
                                {isActive && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                                )}
                                {statusText}
                              </span>
                            </div>

                            {(dateRange ||
                              statusDoc?.score !== undefined ||
                              (statusDoc?.rank !== undefined && statusDoc.rank > 0)) && (
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 pt-2.5 border-t border-white/5 text-xs font-mono">
                                {dateRange && (
                                  <span className="text-neutral-500">
                                    {dateRange}
                                  </span>
                                )}
                                {statusDoc?.score !== undefined && (
                                  <span className="text-neutral-400">
                                    Score:{" "}
                                    <span className="text-white font-semibold">
                                      {statusDoc.score}
                                    </span>
                                  </span>
                                )}
                                {statusDoc?.rank !== undefined && statusDoc.rank > 0 && (
                                  <span className="text-neutral-400">
                                    Rank:{" "}
                                    <span className="text-white font-semibold">
                                      #{statusDoc.rank}
                                    </span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })()}
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
            >
              <Link href={action.href}>
                <Card
                  className={`group hover:border-${action.color}-500/30 transition-all cursor-pointer h-full`}
                >
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <div
                      className={`p-3 rounded-sm bg-${action.color}-500/10 border border-${action.color}-500/20 mb-3`}
                    >
                      <action.icon
                        className={`w-6 h-6 text-${action.color}-400`}
                      />
                    </div>
                    <p className="font-medium text-white group-hover:text-red-400 transition-colors">
                      {action.title}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {action.description}
                    </p>
                    {action.count !== undefined && (
                      <span className="text-xs text-neutral-600 mt-1">
                        {action.count} available
                      </span>
                    )}
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Live Quiz Banner */}
        {/* Only show if in Quiz rounds (1 or 2) and not fully completed */}
        {(event?.currentRound === 1 || event?.currentRound === 2) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-red-500/20 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">
                      {dashboardData?.roundStatuses?.find(
                        (r) =>
                          r.roundNumber === event.currentRound &&
                          (r.status === "completed" ||
                            r.status === "qualified"),
                      )
                        ? "Quiz Completed"
                        : "Join Live Quiz"}
                    </h3>
                    <p className="text-neutral-400 text-sm">
                      {dashboardData?.roundStatuses?.find(
                        (r) =>
                          r.roundNumber === event.currentRound &&
                          (r.status === "completed" ||
                            r.status === "qualified"),
                      )
                        ? "You have already completed this round. Wait for the results."
                        : "Enter a session code to join a real-time quiz"}
                    </p>
                  </div>
                  {!dashboardData?.roundStatuses?.find(
                    (r) =>
                      r.roundNumber === event.currentRound &&
                      (r.status === "completed" || r.status === "qualified"),
                  ) && (
                      <Link href={`/events/${slug}/quizzes`}>
                        <Button variant="premium">
                          <PlayCircle className="w-4 h-4" />
                          Join Now
                        </Button>
                      </Link>
                    )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Recent Activity / Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Getting Started</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-sm bg-white/[0.02]">
                <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 text-sm font-bold">
                  1
                </div>
                <p className="text-neutral-300">
                  Take available quizzes to earn points
                </p>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-sm bg-white/[0.02]">
                <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 text-sm font-bold">
                  2
                </div>
                <p className="text-neutral-300">
                  Request issues and submit PRs to earn more points
                </p>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-sm bg-white/[0.02]">
                <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 text-sm font-bold">
                  3
                </div>
                <p className="text-neutral-300">
                  Submit documentation for final evaluation
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
