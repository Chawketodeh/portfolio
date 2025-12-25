export default function About() {
  const languages = [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Advanced" },
    { name: "French", level: "Intermediate" },
  ];

  return (
    <section id="about" className="section bg-[var(--bg-secondary)]">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="section-title">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Get to know me better
            </p>
          </div>

          {/* Content */}
          <div className="card p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Main content */}
              <div className="md:col-span-2">
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
                  5th-year Software Engineering student at EPI Digital School, passionate about web and mobile development. I combine creativity with technical expertise to build user-focused applications that solve real problems.
                </p>
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                  I thrive in collaborative environments and enjoy tackling complex challenges. My goal is to create software that makes a positive impact while continuously learning and growing as a developer.
                </p>
              </div>

              {/* Info sidebar */}
              <div className="space-y-6">
                {/* Location */}
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent-primary)] mb-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="font-medium text-[var(--text-primary)]">
                      Location
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)]">Sousse, Tunisia</p>
                </div>

                {/* Education */}
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent-primary)] mb-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                      />
                    </svg>
                    <span className="font-medium text-[var(--text-primary)]">
                      Education
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)]">EPI Digital School</p>
                  <p className="text-sm text-[var(--text-muted)]">Software Engineering</p>
                </div>

                {/* Languages */}
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent-primary)] mb-3">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                      />
                    </svg>
                    <span className="font-medium text-[var(--text-primary)]">
                      Languages
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span key={lang.name} className="tag text-xs">
                        {lang.name}
                        <span className="text-[var(--text-muted)] ml-1">
                          ({lang.level})
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
