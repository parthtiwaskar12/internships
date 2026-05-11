import React from "react";
import { Search, Bell, Menu, Settings, LogOut } from "lucide-react";
import { AvatarChip } from "../ui/AvatarChip";
import { Button } from "../ui/Button";
import { UpToSkillsLogo } from "../ui/UpToSkillsLogo";

interface NavbarProps {
  onMenuClick?: () => void;
  onSearchFocus?: () => void;
  userName?: string;
  userAvatar?: string;
  notificationCount?: number;
}

export function Navbar({
  onMenuClick,
  onSearchFocus,
  userName = "Student",
  userAvatar,
  notificationCount = 0,
}: NavbarProps) {
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-[var(--topbar-gradient)] border-b border-white/10 h-16 backdrop-blur supports-[backdrop-filter]:bg-[var(--topbar-gradient)]">
      <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
        {/* Left: Logo + Menu */}
        <div className="flex items-center gap-4 min-w-[220px]">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-[var(--card)]/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 text-[var(--text-dark)]" />
          </button>

          {/* UpToSkills Logo */}
          <UpToSkillsLogo
            size="sm"
            showText={true}
            variant="dark"
            className="flex items-center gap-2"
          />
        </div>

        {/* Desktop Nav - Removed navigation items as requested */}

        {/* Center: Search */}
        <div className="hidden md:flex flex-1 md:max-w-[40%] lg:max-w-2xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-mid)]" />
            <input
              type="text"
              placeholder="Search opportunities, sessions, mentors..."
              onFocus={onSearchFocus}
              className="w-full pl-10 pr-4 py-2 bg-[var(--card)]/6 border border-white/10 rounded-[var(--radius-pill)] text-sm text-white placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20 transition-all"
            />
          </div>
        </div>

        {/* Mobile Search Toggle */}
        <div className="md:hidden flex-1 flex justify-end">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-[var(--card)]/10 rounded-lg transition-colors"
            aria-label="Open search"
          >
            <Search className="w-5 h-5 text-[var(--text-dark)]" />
          </button>
        </div>

        {/* Mobile Search Overlay */}
        {isSearchOpen && (
          <div className="absolute inset-0 z-50 bg-[var(--dark-bg)] px-4 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-mid)]" />
              <input
                autoFocus
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-[var(--card)]/5 border border-white/10 rounded-[var(--radius-pill)] text-sm text-white placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--teal)]"
              />
            </div>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-sm font-medium text-[var(--teal)]"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button
              variant="outline"
              size="sm"
              className="px-3 py-1 text-xs lg:text-sm lg:px-4 lg:py-2 border-white/15 bg-[var(--card)]/5 text-white hover:bg-[var(--card)]/10 hover:text-white"
            >
              Login
            </Button>
          </div>
          <div className="hidden md:block">
            <Button
              variant="orange"
              size="sm"
              className="px-3 py-1 text-xs lg:text-sm lg:px-4 lg:py-2"
            >
              For Enterprise
            </Button>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-[var(--card)]/10 rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-[var(--text-dark)]" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[var(--orange)] text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {notificationCount > 9 ? "9+" : notificationCount}
                </span>
              )}
            </button>
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 hover:bg-[var(--card)]/10 rounded-lg transition-colors"
            >
              <AvatarChip name={userName} src={userAvatar} size="sm" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-[var(--dark-card)] rounded-[var(--radius-md)] shadow-[var(--shadow-card)] border border-white/10 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <button className="w-full px-4 py-2 text-left text-sm text-[var(--text-dark)] hover:bg-[var(--card)]/10 transition-colors flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[var(--card)]/10 transition-colors flex items-center gap-2 text-[var(--orange)]">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
