import React from "react";
import { Video, Calendar, Clock, Play } from "lucide-react";
import {
  Button,
  StatusBadge,
  CountdownChip,
  AvatarChip,
  EmptyState,
} from "../components/ui";

const sessions = [
  {
    id: 1,
    title: "Advanced React Patterns",
    mentor: {
      name: "Dr. Sarah Johnson",
      avatar: "",
      role: "Senior React Developer",
    },
    date: new Date(Date.now() + 2 * 60 * 60 * 1000),
    duration: "2h",
    status: "scheduled" as const,
    isLive: false,
    hasRecording: false,
  },
  {
    id: 2,
    title: "System Design Fundamentals",
    mentor: { name: "Prof. Raj Kumar", avatar: "", role: "System Architect" },
    date: new Date(Date.now() + 24 * 60 * 60 * 1000),
    duration: "1.5h",
    status: "scheduled" as const,
    isLive: false,
    hasRecording: false,
  },
  {
    id: 3,
    title: "Database Optimization Techniques",
    mentor: { name: "Prof. Amit Verma", avatar: "", role: "Database Expert" },
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    duration: "2h",
    status: "done" as const,
    isLive: false,
    hasRecording: true,
  },
  {
    id: 4,
    title: "Node.js Best Practices",
    mentor: {
      name: "Dr. Priya Sharma",
      avatar: "",
      role: "Backend Specialist",
    },
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    duration: "2.5h",
    status: "done" as const,
    isLive: false,
    hasRecording: true,
  },
];

const tabs = ["All", "Upcoming", "Live", "Past"];

export function Sessions() {
  const [activeTab, setActiveTab] = React.useState("All");

  const filteredSessions = sessions.filter((session) => {
    if (activeTab === "All") return true;
    if (activeTab === "Upcoming") return session.status === "scheduled";
    if (activeTab === "Live") return session.isLive;
    if (activeTab === "Past") return session.status === "done";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1>Video Sessions</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--gray-200)]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === tab
                ? "text-[var(--teal)]"
                : "text-[var(--text-mid)] hover:text-[var(--text-dark)]"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--teal)]" />
            )}
          </button>
        ))}
      </div>

      {/* Sessions List */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredSessions.map((session) => (
          <div
            key={session.id}
            className={`bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all ${
              session.isLive
                ? "ring-2 ring-[var(--teal)] shadow-[0_0_16px_rgba(0,157,181,0.3)]"
                : ""
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-lg ${session.status === "done" ? "bg-gray-100" : "bg-purple-100"}`}
                >
                  <Video
                    className={`w-6 h-6 ${session.status === "done" ? "text-gray-500" : "text-[var(--purple)]"}`}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-color-dark)] mb-1">
                    {session.title}
                  </h3>
                  <StatusBadge
                    status={session.isLive ? "live" : session.status}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3">
                <AvatarChip
                  name={session.mentor.name}
                  src={session.mentor.avatar}
                  size="md"
                />
                <div>
                  <p className="text-sm font-medium text-[var(--text-dark)]">
                    {session.mentor.name}
                  </p>
                  <p className="text-xs text-[var(--text-mid)]">
                    {session.mentor.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-[var(--text-mid)]">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {session.date.toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {session.duration}
                </div>
              </div>
            </div>

            {session.status === "scheduled" && !session.isLive && (
              <div className="mb-4">
                <CountdownChip targetDate={session.date} />
              </div>
            )}

            <div className="flex gap-3">
              {session.isLive && (
                <Button variant="default" className="flex-1 animate-pulse">
                  <Video className="w-4 h-4 mr-2" />
                  Join Session
                </Button>
              )}
              {session.status === "scheduled" && !session.isLive && (
                <Button variant="secondary" disabled className="flex-1">
                  Scheduled
                </Button>
              )}
              {session.status === "done" && session.hasRecording && (
                <Button variant="secondary" className="flex-1">
                  <Play className="w-4 h-4 mr-2" />
                  Watch Recording
                </Button>
              )}
              {session.status === "done" && !session.hasRecording && (
                <Button variant="ghost" disabled className="flex-1">
                  No Recording
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredSessions.length === 0 && (
        <EmptyState
          showMascot
          title={`No ${activeTab.toLowerCase()} sessions`}
          description="Check back later for upcoming training sessions."
        />
      )}
    </div>
  );
}
