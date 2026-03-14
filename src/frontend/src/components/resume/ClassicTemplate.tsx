import type { ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div
        style={{
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "#2563eb",
          marginBottom: 4,
        }}
      >
        {title}
      </div>
      <div style={{ height: 1, background: "#2563eb", opacity: 0.25 }} />
    </div>
  );
}

export default function ClassicTemplate({ data }: Props) {
  const skills = data.skills
    ? data.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const contactParts = [
    data.email,
    data.phone,
    data.address,
    data.linkedin,
  ].filter(Boolean) as string[];

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 11,
        lineHeight: 1.5,
        padding: "36px 40px",
        minHeight: 1123,
        color: "#1f2937",
      }}
    >
      <div
        style={{
          height: 5,
          background: "linear-gradient(90deg, #1e3a8a, #3b82f6)",
          marginBottom: 24,
          borderRadius: 2,
        }}
      />

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        {/* Profile photo */}
        {data.profilePhoto && (
          <img
            src={data.profilePhoto}
            alt="Profile"
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
              margin: "0 auto 12px",
              border: "3px solid #2563eb",
            }}
          />
        )}
        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: "#1e3a8a",
            letterSpacing: "-0.5px",
            marginBottom: 4,
          }}
        >
          {data.fullName || "Your Name"}
        </h1>
        {data.jobTitle && (
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#2563eb",
              marginBottom: 8,
            }}
          >
            {data.jobTitle}
          </div>
        )}
        {contactParts.length > 0 && (
          <div
            style={{
              fontSize: 10,
              color: "#6b7280",
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "0 12px",
            }}
          >
            {contactParts.map((part) => (
              <span key={part}>{part}</span>
            ))}
          </div>
        )}
      </div>

      {data.summary && (
        <div style={{ marginBottom: 18 }}>
          <SectionHeader title="Professional Summary" />
          <p style={{ lineHeight: 1.65, color: "#374151" }}>{data.summary}</p>
        </div>
      )}

      {data.experience.filter((e) => e.company || e.role).length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <SectionHeader title="Work Experience" />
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
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 12 }}>
                        {exp.role}
                      </div>
                      <div style={{ color: "#2563eb", fontWeight: 600 }}>
                        {exp.company}
                      </div>
                    </div>
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: 10,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {exp.duration}
                    </div>
                  </div>
                  {exp.description && (
                    <p
                      style={{
                        marginTop: 4,
                        color: "#374151",
                        lineHeight: 1.6,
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

      {data.education.filter((e) => e.degree || e.institution).length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <SectionHeader title="Education" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {data.education
              .filter((e) => e.degree || e.institution)
              .map((edu) => (
                <div
                  key={edu.id}
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 12 }}>
                      {edu.degree}
                    </div>
                    <div style={{ color: "#2563eb", fontWeight: 500 }}>
                      {edu.institution}
                    </div>
                  </div>
                  <div style={{ color: "#6b7280", fontSize: 10 }}>
                    {edu.year}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <SectionHeader title="Skills" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 8px" }}>
            {skills.map((skill) => (
              <span
                key={skill}
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  borderRadius: 4,
                  padding: "2px 8px",
                  fontSize: 10,
                  fontWeight: 500,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.projects.filter((p) => p.title).length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <SectionHeader title="Projects" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {data.projects
              .filter((p) => p.title)
              .map((proj) => (
                <div key={proj.id}>
                  <div style={{ fontWeight: 700, fontSize: 12 }}>
                    {proj.title}
                  </div>
                  {proj.description && (
                    <p style={{ marginTop: 2, lineHeight: 1.6 }}>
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
          <SectionHeader title="Certifications" />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {data.certifications
              .filter((c) => c.name)
              .map((cert) => (
                <div
                  key={cert.id}
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <span style={{ fontWeight: 600 }}>{cert.name}</span>
                    {cert.issuer && (
                      <span style={{ color: "#6b7280" }}> · {cert.issuer}</span>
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
  );
}
