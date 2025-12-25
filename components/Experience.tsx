export default function Experience() {
  const experiences = [
    {
      company: "Axia Solution",
      role: "Web Development Intern",
      location: "Msaken, Sousse",
      period: "Summer 2025",
      description: [
        'Developed "Eventy" event management platform from scratch',
        "Implemented secure authentication system and admin dashboard",
        "Improved user experience and fixed critical bugs",
      ],
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <h2 className="section-title">
              Work <span className="gradient-text">Experience</span>
            </h2>
            <p className="section-subtitle mx-auto">
              My professional journey so far
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-color)] transform md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div key={index} className="relative mb-8 last:mb-0">
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-[var(--accent-primary)] transform -translate-x-1/2 md:-translate-x-1/2 z-10 shadow-lg shadow-purple-500/30" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"}`}>
                  <div className="card p-6 md:p-8">
                    {/* Period badge */}
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] mb-4">
                      {exp.period}
                    </span>

                    {/* Company & Role */}
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">
                      {exp.company}
                    </h3>
                    <p className="text-[var(--accent-primary)] font-medium mb-1">
                      {exp.role}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] mb-4 flex items-center gap-1">
                      <svg
                        className="w-4 h-4"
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
                      {exp.location}
                    </p>

                    {/* Description */}
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[var(--text-secondary)]"
                        >
                          <svg
                            className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
