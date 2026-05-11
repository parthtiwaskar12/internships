import React from "react";
import { Trophy, TrendingUp, Award, Target } from "lucide-react";
import {
  ScoreRing,
  ProgressBar,
  AvatarChip,
  StatusBadge,
} from "../components/ui";

const performanceData = {
  overallScore: 85,
  moduleScores: [
    { module: "React Fundamentals", maxScore: 100, obtained: 88, grade: "A" },
    { module: "JavaScript Advanced", maxScore: 100, obtained: 95, grade: "A+" },
    { module: "Node.js Backend", maxScore: 100, obtained: 72, grade: "B" },
    { module: "Database Design", maxScore: 100, obtained: 65, grade: "C" },
  ],
  quizAccuracy: 87,
  attendance: 88,
  rank: {
    college: 12,
    drive: 45,
    xp: 1250,
  },
  topPeers: [
    { name: "Rahul Sharma", xp: 1380 },
    { name: "Sneha Patel", xp: 1320 },
    { name: "Arjun Mehta", xp: 1290 },
  ],
};

const interviews = [
  {
    id: 1,
    company: "TechCorp",
    role: "Frontend Developer",
    interviewer: "John Doe",
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    mode: "Online",
    status: "scheduled" as const,
  },
  {
    id: 2,
    company: "InnovateLabs",
    role: "Full Stack Developer",
    interviewer: "Jane Smith",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    mode: "Online",
    status: "selected" as const,
  },
  {
    id: 3,
    company: "DataSystems",
    role: "Backend Engineer",
    interviewer: "Mike Johnson",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    mode: "Offline",
    status: "not-selected" as const,
  },
];

function getGradeColor(grade: string) {
  if (grade === "A+" || grade === "A") return "text-[var(--green)]";
  if (grade === "B") return "text-[var(--teal)]";
  if (grade === "C") return "text-[var(--amber)]";
  return "text-[var(--red)]";
}

export function Performance() {
  return (
    <div className="space-y-6">
      <h1 className="text-[var(--text-color-dark)]">
        Performance & Interviews
      </h1>

      {/* Performance Overview Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] text-center">
          <ScoreRing score={performanceData.overallScore} size="md" />
          <p className="text-sm font-medium text-[var(--text-mid)] mt-3">
            Overall Score
          </p>
        </div>

        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] text-center">
          <ScoreRing
            score={performanceData.quizAccuracy}
            size="md"
            colorScheme="green"
          />
          <p className="text-sm font-medium text-[var(--text-mid)] mt-3">
            Quiz Accuracy
          </p>
        </div>

        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] text-center">
          <ScoreRing
            score={performanceData.attendance}
            size="md"
            colorScheme="amber"
          />
          <p className="text-sm font-medium text-[var(--text-mid)] mt-3">
            Attendance
          </p>
        </div>

        <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-[var(--orange)]" />
            <h3 className="font-semibold text-[var(--text-color-dark)]">
              Leaderboard Rank
            </h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-2xl font-bold text-[var(--teal)]">
                #{performanceData.rank.college}
              </p>
              <p className="text-xs text-[var(--text-mid)]">College Rank</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-[var(--text-color-dark)]">
                #{performanceData.rank.drive}
              </p>
              <p className="text-xs text-[var(--text-mid)]">Drive Rank</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <Award className="w-4 h-4 text-[var(--orange)]" />
              <span className="font-medium">{performanceData.rank.xp} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Module-wise Scores */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <h2 className="mb-6 text-[var(--text-color-dark)]">
          Module-wise Performance
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--gray-200)]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--text-color-dark)]">
                  Module
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-[var(--text-color-dark)]">
                  Max Score
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-[var(--text-color-dark)]">
                  Obtained
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-[var(--text-color-dark)]">
                  Grade
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[var(--text-color-dark)]">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody>
              {performanceData.moduleScores.map((score, index) => (
                <tr
                  key={index}
                  className="border-b border-[var(--gray-200)] hover:bg-[var(--bg-light)]"
                >
                  <td className="py-4 px-4 font-medium text-[var(--text-color-dark)]">
                    {score.module}
                  </td>
                  <td className="py-4 px-4 text-center text-[var(--text-color-dark)]">
                    {score.maxScore}
                  </td>
                  <td className="py-4 px-4 text-center font-semibold text-[var(--text-color-dark)]">
                    {score.obtained}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`font-bold text-lg ${getGradeColor(score.grade)}`}
                    >
                      {score.grade}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="w-32">
                      <ProgressBar
                        value={score.obtained}
                        max={score.maxScore}
                        showPercentage={false}
                        color={
                          score.obtained >= 75
                            ? "green"
                            : score.obtained >= 50
                              ? "teal"
                              : "amber"
                        }
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interviews */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <h2 className="mb-6 text-[var(--text-color-dark)]">My Interviews</h2>
        <div className="space-y-6">
          {interviews.map((interview) => (
            <div
              key={interview.id}
              className="bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="w-12 h-12 bg-[var(--navy)] rounded-lg flex items-center justify-center mb-2">
                    <span className="text-white font-bold text-lg">
                      {interview.company[0]}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[var(--text-color-dark)]">
                    {interview.company}
                  </h3>
                  <p className="text-sm text-[var(--text-mid)]">
                    {interview.role}
                  </p>
                </div>
                <StatusBadge status={interview.status} />
              </div>

              <div className="space-y-2 text-sm text-[var(--text-mid)]">
                <p>Interviewer: {interview.interviewer}</p>
                <p>Date: {interview.date.toLocaleDateString()}</p>
                <p>Mode: {interview.mode}</p>
              </div>

              {interview.status === "selected" && (
                <div className="mt-4 text-center text-5xl">🎉</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
