import React from "react";
import { Bell, Lock, Eye, Palette, AlertTriangle } from "lucide-react";
import { Button, ConfirmModal } from "../components/ui";

interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? "bg-[var(--teal)]" : "bg-[var(--gray-300)]"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 transition-transform ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function Settings() {
  const [notifications, setNotifications] = React.useState({
    assignments: true,
    sessions: true,
    interviews: true,
    system: false,
  });
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);

  return (
    <div className="max-w-4xl space-y-6">
      <h1>Settings</h1>

      {/* Account Settings */}
      <section className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 mb-6">
          <Eye className="w-5 h-5 text-[var(--teal)]" />
          <h2>Account</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Alex Kumar"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Email
            </label>
            <input
              type="email"
              defaultValue="alex.kumar@college.edu"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Phone
            </label>
            <input
              type="tel"
              defaultValue="+91 98765 43210"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Bio
            </label>
            <textarea
              defaultValue="Passionate full-stack developer with experience in React, Node.js, and cloud technologies."
              rows={3}
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20 resize-none"
            />
          </div>

          <Button variant="primary">Save Changes</Button>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 mb-6">
          <Bell className="w-5 h-5 text-[var(--teal)]" />
          <h2>Notifications</h2>
        </div>

        <div className="space-y-4">
          {[
            {
              key: "assignments",
              label: "Assignment Reminders",
              description:
                "Get notified about pending assignments and deadlines",
            },
            {
              key: "sessions",
              label: "Session Notifications",
              description: "Receive alerts for upcoming and live sessions",
            },
            {
              key: "interviews",
              label: "Interview Updates",
              description:
                "Stay informed about interview schedules and results",
            },
            {
              key: "system",
              label: "System Notifications",
              description: "Platform updates and maintenance alerts",
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between py-3 border-b border-[var(--gray-200)] last:border-0"
            >
              <div>
                <p className="font-medium text-[var(--text-dark)]">
                  {item.label}
                </p>
                <p className="text-sm text-[var(--text-mid)]">
                  {item.description}
                </p>
              </div>
              <Toggle
                enabled={notifications[item.key as keyof typeof notifications]}
                onChange={(enabled) =>
                  setNotifications((prev) => ({ ...prev, [item.key]: enabled }))
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* Security Settings */}
      <section className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 mb-6">
          <Lock className="w-5 h-5 text-[var(--teal)]" />
          <h2>Security</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Current Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              New Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">
              Confirm New Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-[var(--gray-200)] rounded-[var(--radius-md)] focus:outline-none focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20"
            />
          </div>

          <Button variant="primary">Change Password</Button>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] border-2 border-[var(--red)]">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-[var(--red)]" />
          <h2 className="text-[var(--red)]">Danger Zone</h2>
        </div>

        <p className="text-sm text-[var(--text-mid)] mb-4">
          Once you delete your account, there is no going back. Please be
          certain.
        </p>

        <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
          Delete Account
        </Button>
      </section>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Account"
        message="Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted."
        confirmLabel="Delete Account"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          setShowDeleteModal(false);
          alert("Account deletion confirmed (demo)");
        }}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
