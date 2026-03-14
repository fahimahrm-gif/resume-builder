import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import {
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  LogOut,
  Plus,
  Trash2,
  Upload,
  User,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import ClassicTemplate from "../components/resume/ClassicTemplate";
import ModernTemplate from "../components/resume/ModernTemplate";
import type {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  ResumeData,
  ResumeTemplate,
} from "../types/resume";

function uid() {
  return Math.random().toString(36).slice(2);
}

const defaultData: ResumeData = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  address: "",
  linkedin: "",
  summary: "",
  education: [{ id: uid(), degree: "", institution: "", year: "" }],
  experience: [
    { id: uid(), company: "", role: "", duration: "", description: "" },
  ],
  skills: "",
  projects: [{ id: uid(), title: "", description: "" }],
  certifications: [{ id: uid(), name: "", issuer: "", year: "" }],
  profilePhoto: undefined,
};

type SectionKey =
  | "personal"
  | "summary"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "certifications";

function ImageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      role="img"
      aria-label="Image"
    >
      <title>Image</title>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

export default function BuilderPage() {
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [data, setData] = useState<ResumeData>(defaultData);
  const [template, setTemplate] = useState<ResumeTemplate>("modern");
  const [exporting, setExporting] = useState(false);
  const [previewZoom, setPreviewZoom] = useState(0.55);
  const [collapsed, setCollapsed] = useState<Record<SectionKey, boolean>>({
    personal: false,
    summary: false,
    education: false,
    experience: false,
    skills: false,
    projects: true,
    certifications: true,
  });

  const toggleSection = (key: SectionKey) =>
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));

  const update = useCallback(
    <K extends keyof ResumeData>(field: K, value: ResumeData[K]) => {
      setData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  // Profile photo handler
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Photo must be under 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      update("profilePhoto", ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    update("profilePhoto", undefined);
    if (photoInputRef.current) photoInputRef.current.value = "";
  };

  const addEducation = () =>
    update("education", [
      ...data.education,
      { id: uid(), degree: "", institution: "", year: "" },
    ]);
  const removeEducation = (id: string) =>
    update(
      "education",
      data.education.filter((e) => e.id !== id),
    );
  const updateEducation = (
    id: string,
    field: keyof EducationEntry,
    value: string,
  ) =>
    update(
      "education",
      data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );

  const addExperience = () =>
    update("experience", [
      ...data.experience,
      { id: uid(), company: "", role: "", duration: "", description: "" },
    ]);
  const removeExperience = (id: string) =>
    update(
      "experience",
      data.experience.filter((e) => e.id !== id),
    );
  const updateExperience = (
    id: string,
    field: keyof ExperienceEntry,
    value: string,
  ) =>
    update(
      "experience",
      data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );

  const addProject = () =>
    update("projects", [
      ...data.projects,
      { id: uid(), title: "", description: "" },
    ]);
  const removeProject = (id: string) =>
    update(
      "projects",
      data.projects.filter((p) => p.id !== id),
    );
  const updateProject = (
    id: string,
    field: keyof ProjectEntry,
    value: string,
  ) =>
    update(
      "projects",
      data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );

  const addCertification = () =>
    update("certifications", [
      ...data.certifications,
      { id: uid(), name: "", issuer: "", year: "" },
    ]);
  const removeCertification = (id: string) =>
    update(
      "certifications",
      data.certifications.filter((c) => c.id !== id),
    );
  const updateCertification = (
    id: string,
    field: keyof CertificationEntry,
    value: string,
  ) =>
    update(
      "certifications",
      data.certifications.map((c) =>
        c.id === id ? { ...c, [field]: value } : c,
      ),
    );

  const captureCanvas = async () => {
    if (!previewRef.current) throw new Error("No preview element");
    return html2canvas(previewRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      width: 794,
      height: 1123,
      logging: false,
    });
  };

  const handleDownloadPDF = async () => {
    setExporting(true);
    try {
      const canvas = await captureCanvas();
      const imgData = canvas.toDataURL("image/jpeg", 0.98);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297);
      pdf.save(`${data.fullName || "resume"}.pdf`);
      toast.success("PDF downloaded!");
    } catch (err) {
      console.error(err);
      toast.error("PDF export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadPNG = async () => {
    setExporting(true);
    try {
      const canvas = await captureCanvas();
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${data.fullName || "resume"}.png`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success("PNG downloaded!");
      }, "image/png");
    } catch (err) {
      console.error(err);
      toast.error("PNG export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate({ to: "/" });
  };

  function SectionToggle({
    label,
    sectionKey,
  }: { label: string; sectionKey: SectionKey }) {
    return (
      <button
        type="button"
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full py-1 text-left"
      >
        <span className="font-semibold text-sm text-foreground">{label}</span>
        {collapsed[sectionKey] ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        )}
      </button>
    );
  }

  return (
    <div className="page-bg min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate({ to: "/dashboard" })}
            className="flex items-center gap-2 text-white hover:text-blue-200 transition-colors flex-shrink-0"
          >
            <FileText className="w-5 h-5" />
            <span className="font-display font-bold hidden sm:block text-sm">
              Resume Builder
            </span>
          </button>

          <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1">
            {(["modern", "classic"] as ResumeTemplate[]).map((t) => (
              <button
                key={t}
                type="button"
                data-ocid="builder.tab"
                onClick={() => setTemplate(t)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                  template === t
                    ? "bg-white text-blue-900 shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              size="sm"
              data-ocid="builder.save_button"
              onClick={handleDownloadPDF}
              disabled={exporting}
              className="bg-white text-blue-900 hover:bg-blue-50 font-semibold gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:block">PDF</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              data-ocid="builder.secondary_button"
              onClick={handleDownloadPNG}
              disabled={exporting}
              className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white gap-1.5"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:block">PNG</span>
            </Button>
            <button
              type="button"
              onClick={handleLogout}
              className="text-white/70 hover:text-white transition-colors p-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Form panel */}
        <div
          className="w-full lg:w-96 xl:w-[420px] flex-shrink-0 bg-white/95 backdrop-blur-sm overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 57px)" }}
        >
          <div className="p-4 space-y-2">
            {/* Personal Info */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle
                label="Personal Information"
                sectionKey="personal"
              />
              {!collapsed.personal && (
                <div className="space-y-3 mt-3">
                  {/* Profile Photo Upload */}
                  <div className="space-y-2">
                    <Label className="text-xs">Profile Photo</Label>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-border flex items-center justify-center bg-muted overflow-hidden flex-shrink-0">
                        {data.profilePhoto ? (
                          <img
                            src={data.profilePhoto}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5 flex-1">
                        <input
                          ref={photoInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          data-ocid="builder.upload_button"
                          onChange={handlePhotoChange}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="gap-2 w-full"
                          onClick={() => photoInputRef.current?.click()}
                        >
                          <Upload className="w-3.5 h-3.5" />
                          {data.profilePhoto ? "Change Photo" : "Upload Photo"}
                        </Button>
                        {data.profilePhoto && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-600 hover:bg-red-50 w-full"
                            onClick={removePhoto}
                          >
                            Remove
                          </Button>
                        )}
                        <p className="text-xs text-muted-foreground">
                          JPG, PNG up to 5 MB
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Full Name</Label>
                      <Input
                        placeholder="John Smith"
                        value={data.fullName}
                        onChange={(e) => update("fullName", e.target.value)}
                        data-ocid="builder.input"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Job Title</Label>
                      <Input
                        placeholder="Software Engineer"
                        value={data.jobTitle}
                        onChange={(e) => update("jobTitle", e.target.value)}
                        data-ocid="builder.input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Email</Label>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        value={data.email}
                        onChange={(e) => update("email", e.target.value)}
                        data-ocid="builder.input"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Phone</Label>
                      <Input
                        placeholder="+1 555 0100"
                        value={data.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        data-ocid="builder.input"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Address</Label>
                    <Input
                      placeholder="City, State, Country"
                      value={data.address}
                      onChange={(e) => update("address", e.target.value)}
                      data-ocid="builder.input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">LinkedIn URL</Label>
                    <Input
                      placeholder="linkedin.com/in/yourname"
                      value={data.linkedin}
                      onChange={(e) => update("linkedin", e.target.value)}
                      data-ocid="builder.input"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle
                label="Professional Summary"
                sectionKey="summary"
              />
              {!collapsed.summary && (
                <div className="mt-3">
                  <Textarea
                    rows={4}
                    placeholder="Write a compelling summary about your professional background..."
                    value={data.summary}
                    onChange={(e) => update("summary", e.target.value)}
                    data-ocid="builder.textarea"
                    className="resize-none"
                  />
                </div>
              )}
            </div>

            {/* Education */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle label="Education" sectionKey="education" />
              {!collapsed.education && (
                <div className="mt-3 space-y-3">
                  {data.education.map((edu, idx) => (
                    <div key={edu.id} className="space-y-2">
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Education {idx + 1}
                        </span>
                        {data.education.length > 1 && (
                          <button
                            type="button"
                            data-ocid="builder.delete_button"
                            onClick={() => removeEducation(edu.id)}
                            className="text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <Input
                        placeholder="Degree (e.g., B.Sc. Computer Science)"
                        value={edu.degree}
                        onChange={(e) =>
                          updateEducation(edu.id, "degree", e.target.value)
                        }
                        data-ocid="builder.input"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Institution"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(
                              edu.id,
                              "institution",
                              e.target.value,
                            )
                          }
                          data-ocid="builder.input"
                        />
                        <Input
                          placeholder="Year"
                          value={edu.year}
                          onChange={(e) =>
                            updateEducation(edu.id, "year", e.target.value)
                          }
                          data-ocid="builder.input"
                        />
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="builder.button"
                    onClick={addEducation}
                    className="w-full gap-2 border-dashed"
                  >
                    <Plus className="w-4 h-4" /> Add Education
                  </Button>
                </div>
              )}
            </div>

            {/* Work Experience */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle label="Work Experience" sectionKey="experience" />
              {!collapsed.experience && (
                <div className="mt-3 space-y-3">
                  {data.experience.map((exp, idx) => (
                    <div key={exp.id} className="space-y-2">
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Experience {idx + 1}
                        </span>
                        {data.experience.length > 1 && (
                          <button
                            type="button"
                            data-ocid="builder.delete_button"
                            onClick={() => removeExperience(exp.id)}
                            className="text-red-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) =>
                            updateExperience(exp.id, "company", e.target.value)
                          }
                          data-ocid="builder.input"
                        />
                        <Input
                          placeholder="Role / Position"
                          value={exp.role}
                          onChange={(e) =>
                            updateExperience(exp.id, "role", e.target.value)
                          }
                          data-ocid="builder.input"
                        />
                      </div>
                      <Input
                        placeholder="Duration (e.g., Jan 2022 – Present)"
                        value={exp.duration}
                        onChange={(e) =>
                          updateExperience(exp.id, "duration", e.target.value)
                        }
                        data-ocid="builder.input"
                      />
                      <Textarea
                        rows={3}
                        placeholder="Describe your responsibilities and achievements..."
                        value={exp.description}
                        onChange={(e) =>
                          updateExperience(
                            exp.id,
                            "description",
                            e.target.value,
                          )
                        }
                        data-ocid="builder.textarea"
                        className="resize-none"
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="builder.button"
                    onClick={addExperience}
                    className="w-full gap-2 border-dashed"
                  >
                    <Plus className="w-4 h-4" /> Add Experience
                  </Button>
                </div>
              )}
            </div>

            {/* Skills */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle label="Skills" sectionKey="skills" />
              {!collapsed.skills && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-muted-foreground">
                    Enter skills separated by commas
                  </p>
                  <Textarea
                    rows={3}
                    placeholder="React, TypeScript, Node.js, Python, SQL, Figma..."
                    value={data.skills}
                    onChange={(e) => update("skills", e.target.value)}
                    data-ocid="builder.textarea"
                    className="resize-none"
                  />
                </div>
              )}
            </div>

            {/* Projects */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle label="Projects" sectionKey="projects" />
              {!collapsed.projects && (
                <div className="mt-3 space-y-3">
                  {data.projects.map((proj, idx) => (
                    <div key={proj.id} className="space-y-2">
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Project {idx + 1}
                        </span>
                        {data.projects.length > 1 && (
                          <button
                            type="button"
                            data-ocid="builder.delete_button"
                            onClick={() => removeProject(proj.id)}
                            className="text-red-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <Input
                        placeholder="Project title"
                        value={proj.title}
                        onChange={(e) =>
                          updateProject(proj.id, "title", e.target.value)
                        }
                        data-ocid="builder.input"
                      />
                      <Textarea
                        rows={2}
                        placeholder="Brief description..."
                        value={proj.description}
                        onChange={(e) =>
                          updateProject(proj.id, "description", e.target.value)
                        }
                        data-ocid="builder.textarea"
                        className="resize-none"
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="builder.button"
                    onClick={addProject}
                    className="w-full gap-2 border-dashed"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </Button>
                </div>
              )}
            </div>

            {/* Certifications */}
            <div className="border border-border rounded-xl p-4">
              <SectionToggle
                label="Certifications"
                sectionKey="certifications"
              />
              {!collapsed.certifications && (
                <div className="mt-3 space-y-3">
                  {data.certifications.map((cert, idx) => (
                    <div key={cert.id} className="space-y-2">
                      {idx > 0 && <Separator />}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Certification {idx + 1}
                        </span>
                        {data.certifications.length > 1 && (
                          <button
                            type="button"
                            data-ocid="builder.delete_button"
                            onClick={() => removeCertification(cert.id)}
                            className="text-red-400 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <Input
                        placeholder="Certification name"
                        value={cert.name}
                        onChange={(e) =>
                          updateCertification(cert.id, "name", e.target.value)
                        }
                        data-ocid="builder.input"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Issuer"
                          value={cert.issuer}
                          onChange={(e) =>
                            updateCertification(
                              cert.id,
                              "issuer",
                              e.target.value,
                            )
                          }
                          data-ocid="builder.input"
                        />
                        <Input
                          placeholder="Year"
                          value={cert.year}
                          onChange={(e) =>
                            updateCertification(cert.id, "year", e.target.value)
                          }
                          data-ocid="builder.input"
                        />
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="builder.button"
                    onClick={addCertification}
                    className="w-full gap-2 border-dashed"
                  >
                    <Plus className="w-4 h-4" /> Add Certification
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Preview panel */}
        <div className="flex-1 flex flex-col items-center overflow-auto p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 w-full max-w-4xl justify-between">
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-sm font-medium">
                Live Preview
              </span>
              <span className="bg-green-400/20 text-green-300 text-xs px-2 py-0.5 rounded-full font-medium">
                Live
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.max(0.3, z - 0.05))}
                className="text-white/70 hover:text-white transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-white/70 text-xs w-12 text-center">
                {Math.round(previewZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setPreviewZoom((z) => Math.min(1.2, z + 0.05))}
                className="text-white/70 hover:text-white transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            style={{
              transform: `scale(${previewZoom})`,
              transformOrigin: "top center",
              width: 794,
              minHeight: 1123,
              marginBottom: `${1123 * previewZoom - 1123 + 32}px`,
            }}
          >
            <motion.div
              key={template}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              <div
                id="resume-preview"
                ref={previewRef}
                style={{
                  width: 794,
                  minHeight: 1123,
                  background: "white",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                }}
              >
                {template === "modern" ? (
                  <ModernTemplate data={data} />
                ) : (
                  <ClassicTemplate data={data} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
