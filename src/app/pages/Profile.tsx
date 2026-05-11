import React from "react";
import {
  Camera,
  Download,
  Trash2,
  Upload,
  FileText,
  Award,
} from "lucide-react";
import { AvatarChip, Button, ProgressBar, SkillTag } from "../components/ui";

const profileData = {
  name: "Alex Kumar",
  college: "Indian Institute of Technology, Mumbai",
  department: "Computer Science & Engineering",
  drive: "TechCorp Recruitment Drive 2026",
  xp: 1250,
  skills: [
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Express",
    "PostgreSQL",
  ],
  completeness: 85,
};

const documents = [
  {
    id: 1,
    name: "Resume_AlexKumar.pdf",
    type: "PDF",
    size: "245 KB",
    uploadedAt: "2026-04-15",
  },
  {
    id: 2,
    name: "Portfolio.pdf",
    type: "PDF",
    size: "1.2 MB",
    uploadedAt: "2026-04-10",
  },
];

export function Profile() {
  const [isEditing, setIsEditing] = React.useState(false);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <section className="bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 md:p-8 shadow-[var(--shadow-card)] border border-[var(--border)]/50 backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative group">
            <AvatarChip name={profileData.name} size="xl" showRing />
            <button className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="flex-1">
            <h1>{profileData.name}</h1>
            <p className="text-[var(--text-mid)] mb-2">{profileData.college}</p>
            <p className="text-sm text-[var(--text-mid)] mb-3">
              {profileData.department}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 px-3 py-1.5 rounded-[var(--radius-pill)] border border-[var(--gray-200)]">
                <div className="w-5 h-5 bg-[var(--navy)] rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </div>
                <span className="text-sm font-medium">{profileData.drive}</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--orange)] text-white rounded-[var(--radius-pill)] text-sm font-medium">
                <Zap className="w-4 h-4" />
                {profileData.xp} XP
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {profileData.skills.map((skill, index) => (
                <SkillTag key={index} label={skill} color="teal" />
              ))}
            </div>

            <div className="max-w-md">
              <ProgressBar
                value={profileData.completeness}
                label="Profile Completeness"
                color="teal"
              />
            </div>
          </div>

          <div>
            <Button
              variant={isEditing ? "secondary" : "default"}
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>
        </div>

        {profileData.completeness < 100 && (
          <div className="mt-6 p-4 bg-gradient-to-r from-[var(--amber)]/20 via-[var(--orange)]/15 to-[var(--amber)]/20 border-l-4 border-[var(--amber)] rounded-[var(--radius-md)] backdrop-blur-sm shadow-[var(--shadow-glow)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[var(--amber)]/20 rounded-full">
                <Award className="w-5 h-5 text-[var(--amber)]" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-color-dark)] font-semibold">
                  Complete your profile to improve visibility to recruiters
                </p>
                <p className="text-xs text-[var(--text-mid)] mt-1">
                  {100 - profileData.completeness}% more to complete
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Documents & Resume */}
      <section className="bg-gradient-to-br from-[var(--purple)]/10 via-[var(--cyan)]/5 to-[var(--navy)]/20 rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-card)] border border-[var(--border)]/50 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--teal)]/20 rounded-lg">
              <FileText className="w-5 h-5 text-[var(--teal)]" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-color-dark)]">
              Documents & Resume
            </h2>
          </div>
        </div>

        {/* Upload Zone */}
        <div className="mb-6 p-8 border-2 border-dashed border-[var(--cyan)]/50 rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--cyan)]/10 via-[var(--purple)]/5 to-[var(--navy)]/20 hover:from-[var(--cyan)]/15 hover:via-[var(--purple)]/10 hover:to-[var(--navy)]/25 transition-all duration-300 cursor-pointer hover:shadow-[var(--shadow-hover)] hover:scale-[1.02] backdrop-blur-sm">
          <div className="text-center">
            <div className="p-3 bg-[var(--cyan)]/20 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Upload className="w-8 h-8 text-[var(--cyan)]" />
            </div>
            <p className="text-sm font-semibold text-[var(--text-color-dark)] mb-1">
              Drag & drop or click to upload
            </p>
            <p className="text-xs text-[var(--text-mid)]">
              PDF, DOC, DOCX up to 10MB
            </p>
          </div>
        </div>

        {/* Uploaded Documents */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="p-4 border border-[var(--border)]/50 bg-gradient-to-br from-[var(--cyan)]/5 via-[var(--purple)]/3 to-[var(--navy)]/10 rounded-[var(--radius-md)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-[1.02] backdrop-blur-sm"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-br from-[var(--red)]/20 to-[var(--orange)]/20 rounded-lg flex-shrink-0 border border-[var(--red)]/20">
                  <FileText className="w-5 h-5 text-[var(--red)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[var(--text-color-dark)] truncate">
                    {doc.name}
                  </h4>
                  <p className="text-xs text-[var(--text-mid)] mt-1">
                    {doc.size} • {doc.uploadedAt}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-[var(--cyan)]/10"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[var(--red)] hover:bg-[var(--red)]/10"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Example */}
        <div className="mt-6 p-6 border-2 border-[var(--amber)]/50 rounded-[var(--radius-md)] bg-gradient-to-br from-[var(--amber)]/10 via-[var(--orange)]/5 to-[var(--gold)]/10 shadow-[var(--shadow-glow)] backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-[var(--amber)]/20 to-[var(--gold)]/20 rounded-full flex-shrink-0">
              <Award className="w-8 h-8 text-[var(--amber)]" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-[var(--text-color-dark)] mb-1 text-lg">
                React Fundamentals Certificate
              </h4>
              <p className="text-sm text-[var(--text-mid)] mb-3">
                Completed on April 20, 2026 • Verification: #PRGTI-2026-4532
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="bg-gradient-to-r from-[var(--amber)] to-[var(--gold)] border-[var(--amber)] hover:from-[var(--gold)] hover:to-[var(--amber)] transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Certificate
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Zap(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
    </svg>
  );
}
