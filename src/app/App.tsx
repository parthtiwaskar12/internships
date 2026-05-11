import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router';
import { Navbar, Sidebar } from './components/layout';
import {
  Dashboard,
  Profile,
  Courses,
  Assignments,
  Sessions,
  Performance,
  Settings,
  Notifications,
} from './pages';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      {/* Navbar */}
      <Navbar
        onMenuClick={() => setIsSidebarOpen(true)}
        userName="Alex Kumar"
        notificationCount={3}
      />

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          activePath={location.pathname}
          onNavigate={handleNavigate}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          userName="Alex Kumar"
        />

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/projects" element={<Assignments />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/interviews" element={<Performance />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
