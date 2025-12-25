export default function Certifications() {
  const certifications = [
    {
      name: "Introduction Web",
      issuer: "GoMyCode",
      icon: "🌐",
    },
    {
      name: "CCNA 1",
      issuer: "Cisco",
      icon: "🔗",
    },
    {
      name: "CCNA 2",
      issuer: "Cisco",
      icon: "🔗",
    },
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services",
      icon: "☁️",
    },
  ];

  return (
    <section id="certifications" className="section bg-[var(--bg-secondary)]">
      <div className="container-custom">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="section-title">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Professional credentials and achievements
          </p>
        </div>

        {/* Certifications grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="card p-6 text-center group"
            >
              {/* Icon */}
              <div className="text-4xl mb-4">{cert.icon}</div>

              {/* Name */}
              <h3 className="font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent-primary)] transition-colors">
                {cert.name}
              </h3>

              {/* Issuer */}
              <p className="text-sm text-[var(--text-muted)]">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
