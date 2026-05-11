import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Video,
  FolderKanban,
  BarChart3,
  Briefcase,
  Bell,
  User,
  Settings,
  ChevronLeft,
  X,
  Menu as MenuIcon,
} from "lucide-react";
import { AvatarChip } from "../ui/AvatarChip";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "../ui/tooltip";
import { UpToSkillsLogo } from "../ui/UpToSkillsLogo";

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  category?: "learning" | "career" | "account";
  color: string;
}

const navItems: NavItem[] = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/",
    color: "bg-[var(--teal)]",
    category: "learning",
  },
  {
    icon: BookOpen,
    label: "My Courses",
    path: "/courses",
    color: "bg-[var(--orange)]",
    category: "learning",
  },
  {
    icon: FileText,
    label: "Assignments",
    path: "/assignments",
    color: "bg-[var(--teal)]",
    category: "learning",
  },
  {
    icon: Video,
    label: "Sessions",
    path: "/sessions",
    color: "bg-[var(--purple)]",
    category: "learning",
  },
  {
    icon: FolderKanban,
    label: "Projects",
    path: "/projects",
    color: "bg-[var(--green)]",
    category: "learning",
  },
  {
    icon: BarChart3,
    label: "Performance",
    path: "/performance",
    color: "bg-[var(--amber)]",
    category: "career",
  },
  {
    icon: Briefcase,
    label: "Interviews",
    path: "/interviews",
    color: "bg-[var(--navy)]",
    category: "career",
  },
  {
    icon: Bell,
    label: "Notifications",
    path: "/notifications",
    color: "bg-[var(--teal)]",
    category: "account",
  },
  {
    icon: User,
    label: "Profile",
    path: "/profile",
    color: "bg-[var(--orange)]",
    category: "account",
  },
  {
    icon: Settings,
    label: "Settings",
    path: "/settings",
    color: "bg-gray-500",
    category: "account",
  },
];

interface SidebarProps {
  activePath?: string;
  onNavigate?: (path: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  userName?: string;
  userAvatar?: string;
}

export function Sidebar({
  activePath = "/",
  onNavigate,
  isOpen = false,
  onClose,
  userName = "Student",
  userAvatar,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const handleNavigate = (path: string) => {
    onNavigate?.(path);
    onClose?.();
  };

  const renderNavItems = (category?: string) => {
    const items = category
      ? navItems.filter((item) => item.category === category)
      : navItems;

    return items.map((item) => {
      const Icon = item.icon;
      const isActive = activePath === item.path;
      const showLabel =
        !isCollapsed &&
        (isOpen ||
          !window.matchMedia("(min-width: 768px) and (max-width: 1023px)")
            .matches);

      const content = (
        <button
          key={item.path}
          onClick={() => handleNavigate(item.path)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
            isActive
              ? "bg-[var(--card)]/10 text-white border border-white/10 shadow-[var(--shadow-card)]"
              : "text-white/90 hover:bg-[var(--card)]/10 hover:text-white"
          }`}
        >
          <div className="relative shrink-0">
            <div
              className={`p-2 rounded-xl ${item.color} flex items-center justify-center shrink-0 shadow-sm`}
            >
              <Icon className="w-4 h-4 text-white" />
            </div>
            {isActive && (
              <span className="absolute -left-4 top-1/2 -translate-y-1/2 h-8 w-1 rounded-full bg-[var(--teal)]" />
            )}
          </div>
          {!isCollapsed && (
            <span
              className={`font-medium text-sm transition-opacity duration-300 ${
                isOpen ? "inline" : "hidden lg:inline"
              }`}
            >
              {item.label}
            </span>
          )}
        </button>
      );

      // Show tooltip only when collapsed (tablet or manual collapse)
      const isActuallyCollapsed =
        isCollapsed ||
        (!isOpen &&
          window.matchMedia("(min-width: 768px) and (max-width: 1023px)")
            .matches);

      if (isActuallyCollapsed) {
        return (
          <Tooltip key={item.path}>
            <TooltipTrigger asChild>{content}</TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
        );
      }

      return content;
    });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen bg-[var(--sidebar-gradient)] border-r border-white/10 z-50 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-60 md:w-16 lg:w-60"
        } ${
          isOpen ? "translate-x-0 w-60" : "-translate-x-full md:translate-x-0"
        } flex flex-col`}
      >
        {/* Close button (mobile only) */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 text-white hover:bg-[var(--card)]/10 p-2 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Navigation */}
        <TooltipProvider>
          <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
            {/* Menu Pill (matches screenshot) */}
            <div className="px-2">
              <div className="inline-flex items-center gap-2 bg-[var(--card)]/6 border border-white/10 rounded-xl px-3 py-2">
                <MenuIcon className="w-4 h-4 text-white/80" />
                {!isCollapsed && (
                  <span
                    className={`${isOpen ? "inline" : "hidden lg:inline"} text-xs font-semibold text-white/85`}
                  >
                    Menu
                  </span>
                )}
              </div>
            </div>

            {/* Logo Section */}
            {!isCollapsed && (
              <div
                className={`px-4 mb-4 ${isOpen ? "block" : "hidden lg:block"}`}
              >
                <UpToSkillsLogo
                  size="sm"
                  showText={true}
                  variant="white"
                  className="flex items-center gap-2"
                />
              </div>
            )}

            {/* Learning Section */}
            <div>
              {!isCollapsed && (
                <h3
                  className={`text-[var(--text-mid)] text-xs font-semibold uppercase tracking-wider px-4 mb-3 ${
                    isOpen ? "block" : "hidden lg:block"
                  }`}
                >
                  Learning
                </h3>
              )}
              <div className="space-y-1">{renderNavItems("learning")}</div>
            </div>

            {/* Career Section */}
            <div>
              {!isCollapsed && (
                <h3
                  className={`text-[var(--text-mid)] text-xs font-semibold uppercase tracking-wider px-4 mb-3 ${
                    isOpen ? "block" : "hidden lg:block"
                  }`}
                >
                  Career
                </h3>
              )}
              <div className="space-y-1">{renderNavItems("career")}</div>
            </div>

            {/* Account Section */}
            <div>
              {!isCollapsed && (
                <h3
                  className={`text-[var(--text-mid)] text-xs font-semibold uppercase tracking-wider px-4 mb-3 ${
                    isOpen ? "block" : "hidden lg:block"
                  }`}
                >
                  Account
                </h3>
              )}
              <div className="space-y-1">{renderNavItems("account")}</div>
            </div>

            {/* Mascot (optional) */}
            {!isCollapsed && (
              <div
                className={`px-4 py-6 ${isOpen ? "block" : "hidden lg:block"}`}
              >
                <div className="bg-[var(--card)]/5 rounded-lg p-4 text-center">
                  <span className="text-4xl block mb-2">🦉</span>
                  <p className="text-xs text-white/70">
                    Need help? Ask UptoSkills!
                  </p>
                </div>
              </div>
            )}
          </div>
        </TooltipProvider>

        {/* User Profile & Collapse Toggle */}
        <div className="border-t border-white/10 p-4 space-y-3">
          {!isCollapsed && (
            <div
              className={`flex items-center gap-3 ${isOpen ? "flex" : "hidden lg:flex"}`}
            >
              <AvatarChip name={userName} src={userAvatar} size="sm" showRing />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">
                  {userName}
                </p>
                <p className="text-white/60 text-xs">Student</p>
              </div>
            </div>
          )}

          {/* Collapse Toggle (desktop only) */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-full items-center justify-center gap-2 px-3 py-2 text-white/60 hover:text-white hover:bg-[var(--card)]/10 rounded-lg transition-colors"
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform ${isCollapsed ? "rotate-180" : ""}`}
            />
            <span className="text-xs font-medium">Collapse</span>
          </button>
        </div>
      </aside>
    </>
  );
}
