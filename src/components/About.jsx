const About = () => {
  return (
    <section id='about'>
      <div className=''>
        <div>
          <h3 className='text-4xl text-whitenew ml-14 font-serif'>About</h3>
        </div>
        <div className='mx-6 md:mx-24 mt-6'>
          <div className='w-24 h-1 bg-yellow'></div>
          <p className='font-normal text-xl text-whitenew mt-4'>
            <span className='text-yellow'>
              I am a Full-Stack Software Engineer with end-to-end ownership across production SaaS platforms, AI &amp; LLM integrations, monorepo systems, and AWS cloud infrastructure.
            </span>{' '}
            I began as a 1-year intern at Bluebook Solutions (Jan 2024 – Jan 2025) building Java/Spring Boot backend APIs and optimizing databases, then spent 1.6 years at 75way Technology (Jan 2025 – Jul 2026) shipping client-facing SaaS and multi-application platforms such as CoderMerlin, GetXpute, and PrepEdge (120+ developers, 80+ interviews). Currently at Abstract Technology (Aug 2026 – Present), I architect production AI &amp; RAG systems, Terraform-managed AWS infrastructure, Sentry observability, Cloudflare security, and n8n workflow automations for products like Kaitel—while working directly with clients from architecture to deployment.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
