import { FaExternalLinkAlt } from "react-icons/fa";

const selectedProjects = [
  {
    number: "01",
    name: "Kaitel",
    subtitle: "AI-powered financial advisory platform",
    badges: ["Featured", "Production SaaS"],
    url: "https://kaitel.ai",
    urlLabel: "kaitel.ai",
    summary:
      "Owned end-to-end development and AWS cloud infrastructure for an AI financial advisory SaaS featuring intelligent document processing and LLM workflows.",
    contributions: [
      "Built the full-stack Next.js & TypeScript application with Supabase auth and data services.",
      "Integrated LLM-powered advisory workflows and automated document processing.",
      "Provisioned AWS infrastructure via Terraform and deployed with AWS Amplify.",
      "Configured Sentry error monitoring and Cloudflare bot protection / CAPTCHA.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "AWS",
      "Terraform",
      "Amplify",
      "Sentry",
      "Cloudflare",
      "LLM",
    ],
    highlight:
      "End-to-end ownership from AI architecture to Terraform-managed AWS production.",
  },
  {
    number: "02",
    name: "CoderMerlin",
    subtitle: "Gamified student learning & competition platform",
    badges: ["Monorepo", "Client Project"],
    url: "https://www.codermerlin.academy/narp/auth",
    urlLabel: "codermerlin.academy",
    summary:
      "Architected a multi-app educational ecosystem in a Turborepo monorepo uniting student curriculum, real-time LLM SSE streaming, and the Flight Path competition.",
    contributions: [
      "Designed a Turborepo monorepo connecting multiple React subprojects and shared packages.",
      "Integrated real-time LLM streaming via Server-Sent Events (SSE).",
      "Built gamified curriculum workflows and Flight Path competition features.",
    ],
    stack: [
      "Turborepo",
      "React",
      "LLM SSE",
      "Monorepo",
      "Gamification",
    ],
    highlight:
      "Multi-application Turborepo ecosystem with real-time LLM SSE streaming.",
  },
  {
    number: "03",
    name: "GetXpute",
    subtitle: "Credit repair & dispute management B2B SaaS",
    badges: ["B2B SaaS", "Fintech"],
    url: "https://getxpute.ai",
    urlLabel: "getxpute.ai",
    summary:
      "Built a centralized fintech SaaS for managing client accounts, credit dispute workflows, and automated document generation.",
    contributions: [
      "Developed full-stack dispute processing and document-automation workflows.",
      "Integrated Supabase backend services, auth, and client/business portals.",
      "Deployed on AWS Amplify with Sentry monitoring and Cloudflare bot protection.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "AWS Amplify",
      "Sentry",
      "Cloudflare",
    ],
    highlight:
      "Multi-step fintech SaaS combining client portals, dispute logic & document automation.",
  },
  {
    number: "04",
    name: "PrepEdge",
    subtitle: "AI technical interview preparation SaaS",
    badges: ["Founder-built", "SaaS"],
    url: "https://prepedge.online",
    urlLabel: "prepedge.online",
    summary:
      "Independently built and launched an AI interview prep SaaS offering tailored mock interviews, resume analysis, and skill-gap feedback.",
    contributions: [
      "Built Next.js + TypeScript frontend and Node.js / Express backend APIs.",
      "Implemented AI mock interviews, resume review, and MongoDB retrieval workflows.",
      "Integrated Razorpay subscriptions and deployed production infrastructure on AWS.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "LLM",
      "Razorpay",
      "AWS",
    ],
    traction: "120+ developers · 80+ interviews completed.",
    highlight:
      "Zero-to-one solo SaaS build covering AI workflows, payments, and AWS deployment.",
  },
];

const Work = () => {
  return (
    <section id="portfolio" className="mx-6 md:mx-32 my-16">
      <div className="text-center mb-10">
        <h3 className="text-whitenew text-3xl md:text-5xl font-semibold">
          Selected Projects
        </h3>
        <div className="w-24 h-1 bg-yellow mx-auto mt-3"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {selectedProjects.map((project) => (
          <article
            key={project.name}
            className="bg-shadowBg rounded-xl p-6 flex flex-col justify-between border border-whitenew/10 hover:border-yellow transition"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {project.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md bg-background px-2.5 py-1 text-xs font-semibold text-yellow"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-yellow px-3 py-1 text-xs font-semibold text-yellow hover:bg-yellow hover:text-background transition"
                >
                  <span>{project.urlLabel}</span>
                  <FaExternalLinkAlt size={11} />
                </a>
              </div>

              <h4 className="mt-4 text-2xl font-bold text-whitenew">
                <span className="text-yellow mr-2">{project.number}.</span>
                {project.name}
              </h4>
              <p className="text-sm font-medium text-yellow/90 mt-0.5">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm text-whitenew/90 leading-relaxed">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-whitenew/90 list-disc list-inside">
                {project.contributions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-whitenew/15 space-y-3">
              {project.traction && (
                <p className="text-xs font-medium text-whitenew">
                  <span className="font-semibold text-yellow">Traction:</span>{" "}
                  {project.traction}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-background px-2 py-0.5 text-xs font-medium text-whitenew"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="rounded-lg bg-background px-3 py-2 border-l-4 border-yellow text-xs text-whitenew">
                <span className="font-semibold text-yellow">Highlight:</span>{" "}
                {project.highlight}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Work;
