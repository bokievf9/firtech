import { ArrowDown, ArrowLeft, ArrowRight, Check, Hourglass, Lightning } from '@phosphor-icons/react/ssr'
import Link from 'next/link'
import type { Dict } from '@/content'
import { TitleReveal } from '@/components/motion/title-reveal'
import { ChatOpenButton } from '@/components/chat/chat-open-button'
import { HeroIntro } from '@/components/hero-intro'
import { JsonLd } from '@/components/json-ld'
import { PinStep } from '@/components/motion/pin-step'
import { PhoneChat } from '@/components/motion/phone-chat'
import { Wipe } from '@/components/motion/wipe'
import { Reveal } from '@/components/reveal'
import { Badge, Card, GlassCard, Section } from '@/components/ui'
import { SectionHeader } from '@/components/ui/section'
import { SubscriptionCard } from '@/components/products/subscription-card'
import { aiTeamPath, aiTeamsPath } from '@/lib/ai-teams'
import { buttonClass } from '@/lib/cn'
import { dayAgent, dayAgentCopy, dayAgentPath, dayAgentPrice, dayAgentSource, dayAgentUi, isNewDayAgent } from '@/lib/day-agents'
import type { GuaranteeCtx } from '@/lib/guarantee'
import type { Locale } from '@/lib/i18n'
import type { Pricing } from '@/lib/pricing'
import { siteUrl } from '@/lib/site'
import { AgentHandoff, AgentPilot } from './agent-blocks'
import { DayAgentDemo } from './day-agent-demo'

// The page of one agent of the day (`/[locale]/ai-team/agent/[id]` for an id of `dayAgents`). Everything visible comes
// from the record in src/content/agent-days.ts, the price from the live pricing. Motion: whole-section entrances
// (Reveal), the pinned three pain cards with the before/after wipe, the day as a phone chat.
export function DayAgentPage({ id, locale, dict, pricing, guarantee }: { id: string; locale: Locale; dict: Dict; pricing: Pricing; guarantee: GuaranteeCtx }) {
  const agent = dayAgent(id)
  const c = dayAgentCopy(id, locale)
  const ui = dayAgentUi[locale]
  const price = dayAgentPrice(id, pricing)
  const deptTitle = dict.aiTeams.items[agent.dept].title
  const isNew = isNewDayAgent(agent)

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: c.name,
    description: c.metaDescription,
    url: `${siteUrl}/${locale}${dayAgentPath(id)}`,
    provider: { '@type': 'ProfessionalService', name: 'Fir Tech', url: `${siteUrl}/${locale}` },
    offers: { '@type': 'Offer', priceCurrency: 'USD', price: price.setup },
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <div data-day-agent={id}>
      <JsonLd data={service} />
      <JsonLd data={faq} />

      <section className="mx-auto grid site-container items-end gap-12 pt-32 pb-16 md:pt-40 lg:grid-cols-12">
        <HeroIntro className="lg:col-span-7">
          <Link href={`/${locale}${aiTeamsPath}#agents`} className="inline-flex items-center gap-2 text-callout text-muted transition-colors hover:text-fg">
            <ArrowLeft size={14} aria-hidden="true" />
            {ui.back}
          </Link>
          <p className="mt-6 flex flex-wrap items-center gap-3 text-callout text-muted">
            <Link href={`/${locale}${aiTeamPath(agent.dept)}`} className="font-medium text-accent-text hover:underline">
              {deptTitle}
            </Link>
            {isNew && <Badge data-new-badge>{ui.newBadge}</Badge>}
          </p>
          <p className="mt-5 text-callout font-medium">{c.name}</p>
          <TitleReveal as="h1" className="mt-3 max-w-[22ch] font-display text-title text-balance">{c.headline}</TitleReveal>
          <p className="mt-6 max-w-[52ch] text-lead text-muted">{c.promise}</p>
          <p data-agent-result className="mt-4 max-w-[60ch] text-callout text-muted">
            <span className="font-medium text-accent-text">{ui.resultLabel}:</span> {c.result}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ChatOpenButton source={dayAgentSource(id)} fallbackHref={`/${locale}#contact`} className={buttonClass('primary', 'lg')}>
              {ui.ctaChat}
              <ArrowRight size={18} aria-hidden="true" />
            </ChatOpenButton>
            <Link href={`/${locale}#contact`} data-cta={`agent_${id}_write`} className={buttonClass('secondary', 'lg')}>
              {ui.ctaWrite}
            </Link>
          </div>
        </HeroIntro>
        <Reveal className="lg:col-span-5" delay={0.2}>
          <div data-day-price>
            <SubscriptionCard copy={dict.subscription} title={ui.priceTitle} {...price} />
          </div>
        </Reveal>
      </section>

      <Section className="pt-0" data-day-section="pains">
        <SectionHeader title={ui.painsTitle} />
        <PinStep as="ol" large className="mt-12" stageClassName="grid gap-gutter lg:grid-cols-3">
          {c.pains.map((item, i) => (
            <li key={item.pain}>
              <Wipe as="article" data-pain={i} className="flex h-full flex-col overflow-hidden rounded-card border border-hairline border-line bg-surface">
                <div className="p-card pb-5">
                  <p className="text-caption font-medium text-faint">{ui.painNow}</p>
                  <h3 className="mt-2 text-title-3 font-semibold text-muted">{item.pain}</h3>
                </div>
                <div className="scene-wipe relative flex flex-1 flex-col border-t border-t-hairline border-accent-text/25 bg-[linear-gradient(170deg,var(--color-pine),transparent_85%)] p-card pt-6">
                  <span aria-hidden="true" className="absolute -top-4 left-[var(--spacing-card)] grid size-8 place-items-center rounded-full border border-hairline border-accent-text/30 bg-elevated text-accent-text">
                    <ArrowDown size={15} weight="bold" />
                  </span>
                  <p className="text-caption font-medium text-accent-text">{ui.painAfter}</p>
                  <p className="mt-2 text-body text-fg">{item.fix}</p>
                </div>
              </Wipe>
            </li>
          ))}
        </PinStep>
      </Section>

      <Section className="pt-0" id="demo" data-day-section="demo">
        <SectionHeader title={c.demo.title} lead={c.demo.lead} />
        <Reveal className="mt-10 max-w-3xl">
          <DayAgentDemo demo={c.demo} badge={ui.demoBadge} />
        </Reveal>
      </Section>

      <Section className="pt-0" data-day-section="does">
        <div className="grid gap-gutter lg:grid-cols-12">
          <Reveal className="lg:col-span-7 3xl:col-span-6">
            <Card className="h-full">
              <h2 className="text-title-3 font-semibold">{ui.doesTitle}</h2>
              <ul className="mt-4 grid gap-3">
                {c.does.map((line) => (
                  <li key={line} className="flex gap-3 text-body">
                    <Check size={18} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-accent-text" />
                    {line}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 3xl:col-span-6">
            <Card tone="accent" className="h-full">
              <h2 className="text-title-3 font-semibold">{ui.trustTitle}</h2>
              <dl className="mt-5 grid gap-5">
                <div className="flex gap-3">
                  <Lightning size={20} weight="duotone" aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                  <div>
                    <dt className="text-footnote text-muted">{ui.aloneLabel}</dt>
                    <dd className="mt-1 text-body">{c.alone}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Hourglass size={20} weight="duotone" aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                  <div>
                    <dt className="text-footnote text-muted">{ui.waitsLabel}</dt>
                    <dd className="mt-1 text-body">{c.waits}</dd>
                  </div>
                </div>
              </dl>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0" data-day-section="niches">
        <SectionHeader title={ui.nicheTitle} />
        <Reveal className="mt-10">
          <ul className="grid gap-gutter sm:grid-cols-2 lg:grid-cols-3">
            {c.niches.map((n) => (
              <li key={n.id}>
                <Card className="h-full" data-niche={n.id}>
                  <h3 className="text-headline font-semibold">{n.name}</h3>
                  <p className="mt-2 text-callout text-muted">{n.line}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section className="pt-0" data-day-section="day">
        <SectionHeader title={ui.dayTitle} />
        <PhoneChat as="ol" className="mt-10 grid max-w-3xl gap-3">
          {c.day.map((d) => (
            <li key={d.time} className="grid gap-1 rounded-tile border border-hairline border-line bg-surface px-4 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <span className="text-callout font-medium text-accent-text">{d.time}</span>
              <span className="text-callout text-muted">{d.text}</span>
            </li>
          ))}
        </PhoneChat>
      </Section>

      <Section className="pt-0">
        <Reveal>
          <AgentPilot id={id} guarantee={guarantee} />
        </Reveal>
      </Section>

      <Section className="pt-0">
        <Reveal>
          <AgentHandoff dict={dict} />
        </Reveal>
      </Section>

      <Section className="grid gap-10 pt-0 lg:grid-cols-12" data-day-section="needs">
        <Reveal className="lg:col-span-6">
          <h2 className="text-headline font-semibold">{ui.needsTitle}</h2>
          <ul className="mt-3 grid gap-2">
            {c.needs.map((line) => (
              <li key={line} className="flex gap-2 text-callout text-muted">
                <Check size={14} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-accent-text" />
                {line}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <h2 className="text-headline font-semibold">{ui.integrationsTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {c.integrations.map((name) => (
              <li key={name} className="rounded-full border border-hairline border-line-strong px-4 py-2 text-callout">
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section className="pt-0" data-day-section="faq">
        <SectionHeader title={ui.faqTitle} />
        <Reveal className="mt-8 max-w-3xl">
          <div className="grid gap-3">
            {c.faq.map((f) => (
              <details key={f.q} className="group rounded-tile border border-hairline border-line bg-surface px-5 py-4">
                <summary className="cursor-pointer list-none text-body font-medium marker:hidden">{f.q}</summary>
                <p className="mt-3 text-callout text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section className="pb-24 pt-0">
        <Reveal>
          <GlassCard thickness="thick" className="flex flex-col gap-6 rounded-panel p-sheet md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-title-2 font-semibold">{ui.finalTitle}</h2>
              <p className="mt-2 max-w-[52ch] text-callout text-muted">{ui.finalText}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ChatOpenButton source={`aiteam_${id}`.slice(0, 40)} fallbackHref={`/${locale}#contact`} className={buttonClass('primary', 'md')}>
                {ui.ctaChat}
              </ChatOpenButton>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </div>
  )
}
