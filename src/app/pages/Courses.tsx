import React from "react";
import { Play, Lock, CheckCircle, Clock, User } from "lucide-react";
import {
  Button,
  StatusBadge,
  ProgressBar,
  AvatarChip,
  EmptyState,
} from "../components/ui";

const modules = [
  {
    id: 1,
    title: "React Fundamentals",
    description:
      "Master the basics of React including components, props, state, and hooks",
    thumbnail: "",
    mentor: { name: "Dr. Sarah Johnson", avatar: "" },
    progress: 100,
    status: "completed" as const,
    duration: "6h 30m",
    lessons: 12,
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description:
      "Deep dive into closures, prototypes, async programming, and ES6+ features",
    thumbnail: "",
    mentor: { name: "Prof. Raj Kumar", avatar: "" },
    progress: 65,
    status: "in-progress" as const,
    duration: "8h 15m",
    lessons: 15,
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    description:
      "Build scalable backend applications with Express, MongoDB, and REST APIs",
    thumbnail: "",
    mentor: { name: "Dr. Priya Sharma", avatar: "" },
    progress: 0,
    status: "not-started" as const,
    duration: "10h",
    lessons: 18,
  },
  {
    id: 4,
    title: "Database Design & SQL",
    description:
      "Learn database modeling, normalization, and advanced SQL queries",
    thumbnail: "",
    mentor: { name: "Prof. Amit Verma", avatar: "" },
    progress: 0,
    status: "locked" as const,
    duration: "7h 45m",
    lessons: 14,
  },
];

export function Courses() {
  return (
    <div className="min-h-screen bg-[var(--page-gradient)] space-y-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[var(--cyan)]/5 to-transparent animate-pulse"></div>
      <div className="relative z-10 flex items-center justify-between">
        <h1 className="text-[var(--text-color-dark)]">My Training Modules</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <div
            key={module.id}
            className={`bg-[var(--card)]/80 backdrop-blur-md border border-[var(--border)]/50 rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] overflow-hidden hover:shadow-[var(--shadow-hover)] hover:scale-[1.02] transition-all duration-300 ${
              module.status === "locked" ? "opacity-60" : ""
            }`}
          >
            {/* Thumbnail */}
            <div className="relative aspect-video bg-gradient-to-br from-[var(--cyan)] via-purple-600 to-[var(--navy)] flex items-center justify-center overflow-hidden group">
              {module.status === "completed" && (
                <div className="absolute inset-0 bg-[var(--green)]/80 flex items-center justify-center">
                  <CheckCircle
                    className="w-16 h-16 text-white"
                    strokeWidth={2}
                  />
                </div>
              )}
              {module.status === "locked" && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <Lock className="w-12 h-12 text-white" />
                </div>
              )}
              {module.status !== "completed" && module.status !== "locked" && (
                <Play className="w-12 h-12 text-white/80 group-hover:text-white transition-colors duration-300 drop-shadow-[var(--shadow-glow)]" />
              )}
            </div>

            <div className="p-5 space-y-4">
              {/* Title & Status */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-[var(--text-color-dark)] leading-snug">
                    {module.title}
                  </h3>
                  <StatusBadge
                    status={
                      module.status === "completed"
                        ? "done"
                        : module.status === "in-progress"
                          ? "pending"
                          : module.status === "locked"
                            ? "cancelled"
                            : "scheduled"
                    }
                  />
                </div>
                <p className="text-sm text-[var(--text-color-dark)] line-clamp-2">
                  {module.description}
                </p>
              </div>

              {/* Mentor */}
              <div className="flex items-center gap-2">
                <AvatarChip
                  name={module.mentor.name}
                  src={module.mentor.avatar}
                  size="sm"
                />
                <span className="text-xs text-[var(--text-color-dark)]">
                  {module.mentor.name}
                </span>
              </div>

              {/* Progress */}
              {module.status !== "locked" && (
                <ProgressBar
                  value={module.progress}
                  showPercentage={false}
                  color={module.progress === 100 ? "green" : "teal"}
                />
              )}

              {/* Meta Info */}
              <div className="flex items-center justify-between text-xs text-[var(--text-color-dark)]">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {module.duration}
                </div>
                <div>{module.lessons} lessons</div>
              </div>

              {/* Action Button */}
              <Button
                variant={
                  module.status === "completed"
                    ? "secondary"
                    : module.status === "in-progress"
                      ? "primary"
                      : "primary"
                }
                className="w-full hover:scale-[1.02] transition-transform duration-200"
                disabled={module.status === "locked"}
              >
                {module.status === "completed"
                  ? "Review"
                  : module.status === "in-progress"
                    ? "Continue"
                    : module.status === "locked"
                      ? "Locked"
                      : "Start"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
