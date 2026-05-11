import React from "react";
import {
  Bell,
  FileText,
  Video,
  Briefcase,
  Settings,
  CheckCheck,
} from "lucide-react";
import { Button, StatusBadge } from "../components/ui";

const notifications = [
  {
    id: 1,
    type: "assignment" as const,
    title: "New Assignment: Build a REST API",
    description:
      "Dr. Priya Sharma has assigned a new task in Node.js Backend module",
    timestamp: "5 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "session" as const,
    title: "Session Starting Soon",
    description: "Advanced React Patterns session starts in 2 hours",
    timestamp: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "interview" as const,
    title: "Interview Scheduled",
    description:
      "Your interview with TechCorp has been scheduled for May 8, 2026",
    timestamp: "3 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "system" as const,
    title: "Assignment Graded",
    description:
      "Your JavaScript Fundamentals Quiz has been graded. Score: 95/100",
    timestamp: "Yesterday",
    read: true,
  },
  {
    id: 5,
    type: "session" as const,
    title: "Recording Available",
    description:
      "Database Optimization Techniques session recording is now available",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: 6,
    type: "interview" as const,
    title: "Interview Result",
    description: "Congratulations! You have been selected by InnovateLabs",
    timestamp: "3 days ago",
    read: true,
  },
];

const tabs = [
  { key: "all", label: "All", icon: Bell },
  { key: "sessions", label: "Sessions", icon: Video },
  { key: "assignments", label: "Assignments", icon: FileText },
  { key: "interviews", label: "Interviews", icon: Briefcase },
  { key: "system", label: "System", icon: Settings },
];

function getNotificationIcon(type: string) {
  switch (type) {
    case "assignment":
      return <FileText className="w-5 h-5" />;
    case "session":
      return <Video className="w-5 h-5" />;
    case "interview":
      return <Briefcase className="w-5 h-5" />;
    default:
      return <Bell className="w-5 h-5" />;
  }
}

function getNotificationColor(type: string) {
  switch (type) {
    case "assignment":
      return "text-[var(--teal)]";
    case "session":
      return "text-[var(--purple)]";
    case "interview":
      return "text-[var(--orange)]";
    default:
      return "text-[var(--text-mid)]";
  }
}

export function Notifications() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [notificationList, setNotificationList] = React.useState(notifications);

  const filteredNotifications = notificationList.filter((notification) => {
    if (activeTab === "all") return true;
    return (
      notification.type === activeTab ||
      (activeTab === "system" && notification.type === "system")
    );
  });

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1>Notifications</h1>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllAsRead}>
            <CheckCheck className="w-4 h-4 mr-2" />
            Mark all as read
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--gray-200)] overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap relative ${
                activeTab === tab.key
                  ? "text-[var(--teal)]"
                  : "text-[var(--text-mid)] hover:text-[var(--text-dark)]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--teal)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {/* Group by date */}
        {["Today", "Yesterday", "Earlier"].map((group) => {
          const groupNotifications = filteredNotifications.filter((n) => {
            if (group === "Today")
              return (
                n.timestamp.includes("minutes") || n.timestamp.includes("hour")
              );
            if (group === "Yesterday") return n.timestamp.includes("Yesterday");
            return n.timestamp.includes("days");
          });

          if (groupNotifications.length === 0) return null;

          return (
            <div key={group}>
              <div className="flex items-center justify-center mb-3">
                <span className="px-3 py-1 bg-[var(--gray-200)] text-[var(--text-mid)] text-xs font-medium rounded-[var(--radius-pill)]">
                  {group}
                </span>
              </div>

              {groupNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-md)] p-4 shadow-sm hover:shadow-md transition-shadow ${
                    !notification.read ? "border-l-3 border-[var(--teal)]" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 p-2 rounded-lg ${!notification.read ? "bg-[var(--teal-light)]" : "bg-[var(--bg-light)]"} ${getNotificationColor(notification.type)}`}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-[var(--text-dark)]">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-[var(--teal)] rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-sm text-[var(--text-mid)] mb-2">
                        {notification.description}
                      </p>
                      <span className="text-xs text-[var(--text-mid)]">
                        {notification.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {filteredNotifications.length === 0 && (
        <div className="text-center py-12">
          <Bell className="w-16 h-16 text-[var(--gray-300)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[var(--text-color-dark)] mb-2">
            No notifications
          </h3>
          <p className="text-sm text-[var(--text-mid)]">
            You're all caught up! Check back later for updates.
          </p>
        </div>
      )}
    </div>
  );
}
