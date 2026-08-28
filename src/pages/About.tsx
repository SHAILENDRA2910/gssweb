import { ArrowRight, BadgeCheck, Check, Compass, Eye, Linkedin, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTABand from '../components/CTABand'
import PageHero from '../components/PageHero'
import { StatBand } from '../components/Counter'
import { Section, SectionHeading } from '../components/blocks'
import { Reveal, buttonClasses } from '../components/ui'
import { TEAM, VALUES } from '../data/site'
import { cn, usePageMeta } from '../lib/utils'

const WHY_POINTS = [
  {
    title: 'End-to-end project management',
    description: 'One senior, accountable team owns your project from discovery to launch and beyond — no hand-offs, no vendor ping-pong.',
  },
  {
    title: 'Customized technology solutions',
    description: 'We shape the technology around your processes and people, never force your business into a generic template.',
  },
  {
    title: 'Continuous innovation & growth',
    description: 'Post-launch, we keep improving — monthly reviews, fresh ideas and a roadmap that compounds your advantage.',
  },
]

const PRINCIPLES = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'Deliver enterprise software, ERP systems, AI solutions, cloud applications, websites, mobile applications and digital marketing that help businesses automate operations and scale.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be the most trusted technology partner for growing businesses — the team companies call when technology has to work, scale and pay for itself.',
  },
  {
    icon: Compass,
    title: 'Our Approach',
    text: 'Business first, technology second. Every recommendation begins with your P&L, your people and your customers — then we pick the simplest solution that wins.',
  },
]

export default function About() {
  usePageMeta(
    'About Us',
    'Gold Squirrel Studio is a software engineering and digital transformation company from Pimpri-Chinchwad, India — building ERP, AI, cloud and digital products since 2016.',
  )

  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About us"
        title={
          <>
            Your trusted <span className="text-gold-600">technology partner</span>
          </>
        }
        description="We empower businesses with innovative technology solutions designed to streamline operations, improve efficiency, and drive sustainable growth — reliable, scalable and future-ready."
      />

      {/* Story */}
      <Section className="!pt-4">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="img-zoom overflow-hidden rounded-[1.8rem] border border-ink-100 shadow-lift">
              <img
                src="/images/about-studio.webp"
                alt="Inside the Gold Squirrel Studio workspace — engineers and designers collaborating around a dashboard"
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-7 left-6 rounded-2xl border border-ink-100 bg-white px-5 py-4 shadow-lift"
            >
              <p className="font-display text-2xl font-bold text-ink-900">
                Since <span className="text-gold-600">2016</span>
              </p>
              <p className="text-[13px] text-ink-500">A great history, a longer future</p>
            </div>
          </Reveal>
          <div className="flex flex-col items-start gap-6">
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Engineers and designers who think like operators"
              description="At Gold Squirrel Studio, we are committed to delivering excellence through collaboration, innovation and customer-centric solutions. Our team works closely with clients to design and develop high-quality digital products that drive growth, enhance user experiences and create lasting value."
            />
            <Reveal delay={0.1}>
              <ul className="space-y-3.5">
                {WHY_POINTS.map((p) => (
                  <li key={p.title} className="flex items-start gap-3.5">
                    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink-900">{p.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{p.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeading
          eyebrow="Our team"
          title="Meet the founders"
          description="Driven by passion and expertise, our leadership stays hands-on in every engagement — you will know the people building your product."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1} className="h-full">
              <article className="card-hover group relative h-full overflow-hidden rounded-3xl border border-ink-100 bg-white p-8 text-center shadow-soft hover:border-gold-300/70 hover:shadow-lift">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 left-1/2 size-40 -translate-x-1/2 rounded-full bg-gold-100/80 blur-2xl"
                />
                <div className="relative">
                  <span className="gold-ring mx-auto block size-24 overflow-hidden rounded-full border-2 border-white shadow-lift">
                    <img
                      src={member.image}
                      alt={`Portrait of ${member.name}, ${member.role} of Gold Squirrel Studio`}
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink-900">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-gold-700">{member.role}</p>
                  <span className="mt-3 inline-block rounded-full bg-ink-50 px-3 py-1 text-[12px] font-semibold text-ink-600">
                    {member.focus}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-ink-500">{member.bio}</p>
                  <a
                    href="https://www.linkedin.com/company/goldsquirrelstudio"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-700 transition-colors hover:text-gold-600"
                  >
                    <Linkedin className="size-4" aria-hidden="true" />
                    Connect on LinkedIn
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-12 text-center">
          <Link to="/contact" className={cn(buttonClasses('primary'), 'group')}>
            Book an appointment with our experts
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* Numbers */}
      <Section alt className="!py-16">
        <SectionHeading
          eyebrow="By the numbers"
          title="Small team, outsized outcomes"
          description="We spread around the world, and our clients stay — because results compound."
        />
        <div className="mt-12">
          <StatBand />
        </div>
      </Section>

      {/* Mission / Vision / Approach */}
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  'card-hover h-full rounded-2xl border p-7',
                  i === 0
                    ? 'border-gold-300/80 bg-gradient-to-b from-gold-50 to-white shadow-lift'
                    : 'border-ink-100 bg-white shadow-soft hover:border-gold-300/70 hover:shadow-lift',
                )}
              >
                <span
                  className={cn(
                    'mb-5 inline-grid size-12 place-items-center rounded-2xl',
                    i === 0
                      ? 'bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold'
                      : 'bg-gold-50 text-gold-600',
                  )}
                >
                  <p.icon className="size-[22px]" aria-hidden="true" />
                </span>
                <h2 className="font-display text-xl font-bold tracking-tight text-ink-900">{p.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Values */}
        <SectionHeading
          className="mt-20"
          eyebrow="What we stand for"
          title="The values behind every delivery"
          description="Four commitments that turn first projects into decade-long partnerships."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07} className="h-full">
              <div className="card-hover group h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-soft hover:border-gold-300/70 hover:shadow-lift">
                <span className="mb-5 inline-grid size-12 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-500 text-ink-950 shadow-gold transition-transform duration-400 group-hover:-rotate-6 group-hover:scale-105">
                  <v.icon className="size-[22px]" aria-hidden="true" />
                </span>
                <h3 className="font-display text-[17px] font-bold tracking-tight text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Why preferred — dark */}
      <section className="relative overflow-hidden bg-ink-950 py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 size-96 rounded-full bg-gold-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              dark
              align="left"
              eyebrow="Why choose us"
              title="Why our company is highly preferred"
              description="We turn complex business challenges into smart digital solutions that help organizations innovate faster, work smarter and achieve measurable results."
            />
            <div className="space-y-4">
              {WHY_POINTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur transition-colors hover:border-gold-400/40">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-400/15 text-gold-300">
                      <BadgeCheck className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-white">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-300">{p.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <CTABand />
        </div>
      </section>
    </>
  )
}
