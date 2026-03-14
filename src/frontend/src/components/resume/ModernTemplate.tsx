import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
}

export default function ModernTemplate({ data }: Props) {
  const skills = data.skills
    ? data.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "11px",
        lineHeight: 1.5,
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 220,
          flexShrink: 0,
          background: "linear-gradient(180deg, #1e3a8a 0%, #2563eb 100%)",
          padding: "28px 18px",
          minHeight: 1123,
        }}
      >
        {/* Profile photo or initials */}
        {data.profilePhoto ? (
          <img
            src={data.profilePhoto}
            alt="Profile"
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
              margin: "0 auto 16px",
              border: "3px solid rgba(255,255,255,0.5)",
            }}
          />
        ) : (
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              background: "rgba(255,255,255,0.2)",
              border: "3px solid rgba(255,255,255,0.4)",
              fontSize: 22,
              fontWeight: 800,
              color: "white",
            }}
          >
            {data.fullName
              ? data.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
              : "?"}
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Contact
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {data.email && (
              <div
                style={{ display: "flex", alignItems: "flex-start", gap: 7 }}
              >
                <Mail
                  style={{
                    width: 11,
                    height: 11,
                    color: "rgba(255,255,255,0.7)",
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                />
                <span
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    wordBreak: "break-all",
                  }}
                >
                  {data.email}
                </span>
              </div>
            )}
            {data.phone && (
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <Phone
                  style={{
                    width: 11,
                    height: 11,
                    color: "rgba(255,255,255,0.7)",
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "rgba(255,255,255,0.9)" }}>
                  {data.phone}
                </span>
              </div>
            )}
            {data.address && (
              <div
                style={{ display: "flex", alignItems: "flex-start", gap: 7 }}
              >
                <MapPin
                  style={{
                    width: 11,
                    height: 11,
                    color: "rgba(255,255,255,0.7)",
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                />
                <span style={{ color: "rgba(255,255,255,0.9)" }}>
                  {data.address}
                </span>
              </div>
            )}
            {data.linkedin && (
              <div
                style={{ display: "flex", alignItems: "flex-start", gap: 7 }}
              >
                <Linkedin
                  style={{
                    width: 11,
                    height: 11,
                    color: "rgba(255,255,255,0.7)",
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                />
                <span
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    wordBreak: "break-all",
                  }}
                >
                  {data.linkedin}
                </span>
              </div>
            )}
          </div>
        </div>

        {skills.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Skills
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.95)",
                    borderRadius: 4,
                    padding: "2px 7px",
                    fontSize: 10,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.education.filter((e) => e.degree || e.institution).length > 0 && (
          <div>
            <div
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Education
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {data.education
                .filter((e) => e.degree || e.institution)
                .map((edu) => (
                  <div key={edu.id}>
                    <div
                      style={{ fontWeight: 700, color: "white", fontSize: 11 }}
                    >
                      {edu.degree}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.75)" }}>
                      {edu.institution}
                    </div>
                    <div
                      style={{ color: "rgba(255,255,255,0.55)", fontSize: 10 }}
                    >
                      {edu.year}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "28px 24px" }}>
        <div
          style={{
            marginBottom: 20,
            borderBottom: "2px solid #2563eb",
            paddingBottom: 14,
          }}
        >
          <h1
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: "#1e3a8a",
              lineHeight: 1.1,
              marginBottom: 4,
            }}
          >
            {data.fullName || "Your Name"}
          </h1>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2563eb" }}>
            {data.jobTitle || "Job Title"}
          </div>
        </div>

        {data.summary && (
          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#2563eb",
                marginBottom: 6,
              }}
            >
              Professional Summary
            </div>
            <p style={{ color: "#374151", lineHeight: 1.65 }}>{data.summary}</p>
          </div>
        )}

        {data.experience.filter((e) => e.company || e.role).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#2563eb",
                marginBottom: 10,
              }}
            >
              Work Experience
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {data.experience
                .filter((e) => e.company || e.role)
                .map((exp) => (
                  <div key={exp.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: 2,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: "#111827" }}>
                          {exp.role}
                        </div>
                        <div style={{ fontWeight: 600, color: "#2563eb" }}>
                          {exp.company}
                        </div>
                      </div>
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: 10,
                          whiteSpace: "nowrap",
                          marginLeft: 8,
                        }}
                      >
                        {exp.duration}
                      </div>
                    </div>
                    {exp.description && (
                      <p
                        style={{
                          color: "#374151",
                          lineHeight: 1.55,
                          marginTop: 3,
                        }}
                      >
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {data.projects.filter((p) => p.title).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#2563eb",
                marginBottom: 10,
              }}
            >
              Projects
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {data.projects
                .filter((p) => p.title)
                .map((proj) => (
                  <div key={proj.id}>
                    <div style={{ fontWeight: 700, color: "#111827" }}>
                      {proj.title}
                    </div>
                    {proj.description && (
                      <p
                        style={{
                          color: "#374151",
                          lineHeight: 1.55,
                          marginTop: 2,
                        }}
                      >
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {data.certifications.filter((c) => c.name).length > 0 && (
          <div>
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "#2563eb",
                marginBottom: 10,
              }}
            >
              Certifications
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {data.certifications
                .filter((c) => c.name)
                .map((cert) => (
                  <div
                    key={cert.id}
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, color: "#111827" }}>
                        {cert.name}
                      </span>
                      {cert.issuer && (
                        <span style={{ color: "#6b7280" }}>
                          {" "}
                          · {cert.issuer}
                        </span>
                      )}
                    </div>
                    <span style={{ color: "#6b7280", fontSize: 10 }}>
                      {cert.year}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
