const experiences = [
  {
    role: "AI & Full-Stack Engineer at Abstract Technology",
    period: "Aug 2026 – Present",
    points: [
      {
        highlight: "Owned end-to-end SaaS & AI delivery",
        rest: "for production platforms like Kaitel, integrating LLMs, RAG pipelines, Supabase, Next.js, and TypeScript.",
      },
      {
        highlight: "Engineered cloud infrastructure & observability",
        rest: "using AWS, Terraform, AWS Amplify, Sentry error monitoring, Cloudflare bot protection, and n8n workflows.",
      },
      {
        highlight: "Led architecture & client communication",
        rest: "taking products from system design and backend APIs (Python/FastAPI, Node.js) to secure production releases.",
      },
    ],
  },
  {
    role: "Full-Stack Software Engineer at 75way Technology",
    period: "Jan 2025 – Jul 2026 · 1.6 Years",
    points: [
      {
        highlight: "Built multi-app & B2B SaaS platforms",
        rest: "including CoderMerlin (Turborepo + React monorepo, LLM SSE streaming & gamified Flight Path ecosystem) and GetXpute (fintech dispute & document automation).",
      },
      {
        highlight: "Shipped across TypeScript, Next.js, Python & Java",
        rest: "connecting authentication, databases (Supabase, MongoDB, MySQL), AWS Amplify, Sentry, and Cloudflare.",
      },
      {
        highlight: "Independently built & launched PrepEdge",
        rest: "(prepedge.online) with Next.js, Node.js/Express, MongoDB, Razorpay, and AWS—reaching 120+ developers and 80+ interviews.",
      },
    ],
  },
  {
    role: "Software Engineering Intern at Bluebook Solutions",
    period: "Jan 2024 – Jan 2025 · 1 Year",
    points: [
      {
        highlight: "Engineered & scaled backend REST APIs",
        rest: "across multiple live projects using Java, Spring Boot, and MySQL.",
      },
      {
        highlight: "Boosted performance with query optimization",
        rest: "and cleaner server-side logic, delivering noticeable API response-time gains.",
      },
      {
        highlight: "Collaborated on full-stack integration",
        rest: "connecting backend services seamlessly with modern, user-friendly frontend interfaces.",
      },
    ],
  },
];

const Experience = () => {
  return (
    <div id="experience" className="mb-12 bg-background mt-24 px-4 sm:px-8 md:px-32">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-whitenew font-bold">
        Experience
      </h2>
      <div className="space-y-12 mt-8">
        {experiences.map((exp, index) => (
          <div key={index} className="flex flex-col sm:flex-row items-start">
            <div className="hidden sm:flex flex-col justify-center items-center sm:mx-4 md:mx-8">
              <span className="inline-block h-8 w-8 rounded-full bg-yellow"></span>
              <span className="inline-block h-44 w-1 sm:mt-2 bg-whitenew"></span>
            </div>
            <div className="mt-4 sm:mt-0 sm:ml-4 flex-1">
              <h4 className="text-yellow text-center text-2xl md:text-4xl">
                {exp.role}
              </h4>
              <p className="text-whitenew text-center text-sm md:text-base mt-1">
                {exp.period}
              </p>
              <div className="h-1 w-[100%] bg-white mt-2 mb-2"></div>
              <div className="text-whitenew font-normal">
                {exp.points.map((point, idx) => (
                  <div key={idx}>
                    <p>
                      <span className="text-yellow">{point.highlight}</span>{" "}
                      {point.rest}
                    </p>
                    {idx < exp.points.length - 1 && (
                      <div className="h-1 w-[42%] bg-yellow m-2"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
