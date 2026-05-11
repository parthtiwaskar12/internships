import React from "react";
import { FileText, Clock, User } from "lucide-react";
import {
  Button,
  StatusBadge,
  CountdownChip,
  AvatarChip,
  EmptyState,
} from "../components/ui";

const assignments = [
  {
    id: 1,
    title: "Build a REST API with Express",
    module: "Node.js Backend",
    mentor: { name: "Dr. Priya Sharma", avatar: "" },
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: "pending" as const,
    type: "Assignment",
  },
  {
    id: 2,
    title: "React Hooks Assessment",
    module: "React Fundamentals",
    mentor: { name: "Dr. Sarah Johnson", avatar: "" },
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: "pending" as const,
    type: "Quiz",
  },
  {
    id: 3,
    title: "E-commerce Frontend Project",
    module: "React Advanced",
    mentor: { name: "Prof. Raj Kumar", avatar: "" },
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    status: "pending" as const,
    type: "Project",
  },
  {
    id: 4,
    title: "Database Schema Design",
    module: "Database Design",
    mentor: { name: "Prof. Amit Verma", avatar: "" },
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: "overdue" as const,
    type: "Assignment",
  },
  {
    id: 5,
    title: "JavaScript Fundamentals Quiz",
    module: "Advanced JavaScript",
    mentor: { name: "Prof. Raj Kumar", avatar: "" },
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: "submitted" as const,
    type: "Quiz",
  },
];

const tabs = ["All", "Pending", "Submitted", "Graded"];

export function Assignments() {
  const [activeTab, setActiveTab] = React.useState("All");

  const filteredAssignments = assignments.filter((assignment) => {
    if (activeTab === "All") return true;
    if (activeTab === "Pending")
      return assignment.status === "pending" || assignment.status === "overdue";
    if (activeTab === "Submitted") return assignment.status === "submitted";
    if (activeTab === "Graded") return assignment.status === "graded";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1>Assignments & Assessments</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--gray-200)]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium transition-colors relative ${
              activeTab === tab
                ? "text-[var(--cyan)]"
                : "text-[var(--text-mid)] hover:text-[var(--text-dark)]"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--cyan)]" />
            )}
          </button>
        ))}
      </div>

      {/* Assignment List */}
      <div className="grid lg:grid-cols-2 gap-4">
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            className={`bg-[var(--card)] rounded-[var(--radius-md)] p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-shadow border border-[var(--border)] ${
              assignment.status === "overdue"
                ? "border-l-3 border-l-[var(--red)]"
                : ""
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={assignment.status} />
                  <span className="text-xs font-medium text-[var(--text-mid)]">
                    {assignment.type}
                  </span>
                </div>
                <h3 className="font-semibold text-[var(--card-foreground)] mb-1">
                  {assignment.title}
                </h3>
                <p className="text-sm text-[var(--cyan)]">
                  {assignment.module}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <AvatarChip
                name={assignment.mentor.name}
                src={assignment.mentor.avatar}
                size="sm"
              />
              <span className="text-xs text-[var(--text-mid)]">
                {assignment.mentor.name}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <CountdownChip targetDate={assignment.dueDate} />
              <Button
                variant={
                  assignment.status === "submitted" ? "secondary" : "primary"
                }
                size="sm"
                disabled={assignment.status === "submitted"}
              >
                {assignment.status === "submitted"
                  ? "Submitted"
                  : assignment.status === "graded"
                    ? "View Grade"
                    : "Start"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <EmptyState
          showMascot
          title={`No ${activeTab.toLowerCase()} assignments`}
          description="Check back later for new assignments and assessments."
        />
      )}
    </div>
  );
}
