import {
  ArrowRight,
  PlayCircle,
  LineChart,
  Layers,
  Bell,
  ShieldCheck,
  Workflow,
  Sparkles,
  Quote,
  Check,
  ArrowUpRight,
} from 'lucide-react'
import { Nav } from './components/Nav'
import { Dashboard } from './components/Dashboard'
import { ForecastMock, PipelineMock, AlertsMock } from './components/Showcases'
import { DemoForm } from './components/DemoForm'
import { Faq } from './components/Faq'
import { Logo } from './components/Logo'
import { SectionHeading, Eyebrow } from './components/Sections'
import { useReveal, useCountUp } from './hooks'

const trustLogos = ['Northstar', 'Meridian', 'Vantix', 'Cloudpeak', 'Helios', 'Querica']

const features = [
  { icon: Layers, title: 'One unified revenue model', desc: 'Stitch CRM, billing, product usage, and marketing data into a single source of truth your whole GTM team can trust.' },
  { icon: LineChart, title: 'Forecasts you can defend', desc: 'AI-assisted forecasting with full audit trails. Walk into every board meeting knowing exactly how the number was built.' },
  { icon: Bell, title: 'Signals before they cost you', desc: 'Real-time alerts surface slipping deals, at-risk renewals, and expansion signals while you can still act on them.' },
  { icon: Workflow, title: 'Pipeline analytics in context', desc: 'Stage conversion, velocity, and coverage by segment — no spreadsheets, no stale exports, no guesswork.' },
  { icon: ShieldCheck, title: 'Enterprise-grade governance', desc: 'SOC 2 Type II, SSO, SCIM, and role-based access keep finance, ops, and security teams aligned and audit-ready.' },
  { icon: Sparkles, title: 'Insights that reach your team', desc: 'Push clean metrics back into Slack, email, and the CRM — so the people closing deals never have to go looking.' },
]

const showcases = [
  { eyebrow: 'Forecasting', title: 'Stop forecasting in spreadsheets', desc: 'Roll up commit, best case, and worst case across every segment in real time. Northwind models the number for you and shows its work, so finance and sales finally agree on what the quarter looks like.', bullets: ['AI-assisted roll-ups', 'Full audit trail on every change', 'Scenario planning built in'], Mock: ForecastMock },
  { eyebrow: 'Pipeline', title: 'See your pipeline as it really is', desc: 'Conversion, velocity, and coverage by stage and segment — refreshed continuously from your source systems. Spot the leaks in your funnel before they show up in the forecast.', bullets: ['Stage-by-stage conversion', 'Coverage and velocity alerts', 'Segment and rep drill-downs'], Mock: PipelineMock },
  { eyebrow: 'Signals', title: 'Act on revenue risk in real time', desc: 'Northwind watches every deal and account for you, surfacing the moments that matter — a stalled deal, a usage spike, a renewal at risk — straight to the people who can do something about it.', bullets: ['Slipping-deal detection', 'Expansion & churn signals', 'Routed to Slack and CRM'], Mock: AlertsMock },
]

const metrics = [
  { value: 3.2, suffix: 'x', label: 'pipeline visibility', decimals: 1 },
  { value: 41, prefix: '−', suffix: '%', label: 'reporting time', decimals: 0 },
  { value: 28, prefix: '$', suffix: 'M', label: 'tracked ARR', decimals: 0 },
  { value: 94, suffix: '%', label: 'forecast accuracy', decimals: 0 },
]

const pricing = [
  { name: 'Growth', price: '$1,200', cadence: '/mo', tagline: 'For scaling revenue teams getting their first source of truth.', features: ['Up to 15 revenue seats', '3 connected data sources', 'Forecasting & pipeline analytics', 'Email & Slack alerts'], cta: 'Start with Growth', featured: false },
  { name: 'Scale', price: '$3,400', cadence: '/mo', tagline: 'For go-to-market orgs that run on a unified revenue model.', features: ['Up to 50 revenue seats', 'Unlimited data sources', 'AI forecasting & scenario planning', 'SSO, SCIM & role-based access', 'Priority support'], cta: 'Book a demo', featured: true },
  { name: 'Enterprise', price: 'Custom', cadence: '', tagline: 'For complex GTM motions with advanced security needs.', features: ['Unlimited seats', 'Dedicated success manager', 'Custom data models', 'Advanced security review', 'SLA & onboarding'], cta: 'Talk to sales', featured: false },
]

const articles = [
  { tag: 'Forecasting', title: 'The revenue forecast playbook for go-to-market teams', read: '8 min read' },
  { tag: 'RevOps', title: 'Why your single source of truth keeps breaking (and how to fix it)', read: '6 min read' },
  { tag: 'Metrics', title: 'Pipeline coverage is lying to you — here is what to measure instead', read: '5 min read' },
]

function MetricItem({ m }: { m: (typeof metrics)[number] }) {
  const { value, ref } = useCountUp(m.value)
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-700 text-white sm:text-5xl">
        {m.prefix ?? ''}{value.toFixed(m.decimals)}{m.suffix ?? ''}
      </div>
      <div className="mt-2 text-sm font-500 text-indigo-100/70">{m.label}</div>
    </div>
  )
}

export default function App() {
  useReveal()

  return (
    <div id="top" className="overflow-x-hidden">
      <Nav />

      <section className="relative bg-navy-900 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-accent/20 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>Revenue operations, unified</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-700 leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              The single source of truth for your <span className="text-gradient">go-to-market team</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-indigo-100/80">
              Northwind unifies pipeline, forecasting, and revenue analytics in one platform — so sales, finance, and ops finally work from the same numbers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#demo" className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-accent px-6 py-3.5 text-sm font-700 text-white shadow-glow transition hover:bg-[#4a4aff] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900">
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#product" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-600 text-white transition hover:bg-white/10">
                <PlayCircle className="h-5 w-5" /> See how it works
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-indigo-100/60">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-indigo-accent" /> SOC 2 Type II</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-indigo-accent" /> Live in 2 weeks</span>
            </div>
          </div>
          <div className="reveal" style={{ transitionDelay: '120ms' }}>
            <Dashboard />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-center text-xs font-600 uppercase tracking-widest text-slate-400">Trusted by revenue teams at</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
            {trustLogos.map((name) => (
              <span key={name} className="font-display text-lg font-700 tracking-tight text-slate-400 transition hover:text-navy-900 sm:text-xl">{name}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <Eyebrow>The problem</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-navy-900 sm:text-4xl">Your revenue data lives in ten places. None of them agree.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-500">Sales reports one number, finance another, and the board hears a third. Teams burn days reconciling spreadsheets instead of acting on what the data is telling them — and by the time the report is done, the moment to act has passed.</p>
              <ul className="mt-6 space-y-3">
                {['Forecasts built on stale exports', 'Hours lost to manual reporting', 'No early warning when deals slip'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 text-rose-500"><span className="h-1.5 w-1.5 rounded-full bg-rose-500" /></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl bg-navy-900 p-8 sm:p-10" style={{ transitionDelay: '120ms' }}>
              <Eyebrow>The solution</Eyebrow>
              <h3 className="mt-4 font-display text-2xl font-700 text-white sm:text-3xl">One platform. One number. Everyone aligned.</h3>
              <p className="mt-4 text-indigo-100/80">Northwind connects every revenue source into a unified model, then keeps it live. Sales, finance, and ops work from the same truth — and act on it in real time.</p>
              <div className="mt-7 grid grid-cols-2 gap-4">
                {[{ k: 'Sources unified', v: 'CRM · Billing · Product' }, { k: 'Refresh', v: 'Continuous' }, { k: 'Time to value', v: '< 2 weeks' }, { k: 'Single source', v: 'One model' }].map((c) => (
                  <div key={c.k} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="text-xs font-500 text-indigo-100/60">{c.k}</div>
                    <div className="mt-1 text-sm font-700 text-white">{c.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="scroll-mt-20 bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal">
            <SectionHeading eyebrow="Platform" title="Everything your revenue team needs, unified" subtitle="Built for the people who own the number — from RevOps to the CRO." />
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className="reveal group rounded-2xl bg-white p-7 shadow-card ring-1 ring-navy-900/5 transition hover:-translate-y-1 hover:shadow-card-lg" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-accent/10 text-indigo-accent transition group-hover:bg-indigo-accent group-hover:text-white"><f.icon className="h-6 w-6" /></div>
                <h3 className="mt-5 font-display text-lg font-700 text-navy-900">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 sm:space-y-28">
          {showcases.map((s, i) => {
            const Mock = s.Mock
            const reversed = i % 2 === 1
            return (
              <div key={s.title} className="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={reversed ? 'lg:order-2' : ''}>
                  <Eyebrow>{s.eyebrow}</Eyebrow>
                  <h3 className="mt-4 font-display text-2xl font-700 tracking-tight text-navy-900 sm:text-3xl">{s.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate-500">{s.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-slate-700">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-accent/10 text-indigo-accent"><Check className="h-3.5 w-3.5" /></span>
                        <span className="font-500">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={reversed ? 'lg:order-1' : ''}><Mock /></div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-700 py-16">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-10 text-center text-xs font-600 uppercase tracking-widest text-indigo-100/60">Illustrative results from teams running on Northwind</p>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {metrics.map((m) => (<MetricItem key={m.label} m={m} />))}
          </div>
        </div>
      </section>

      <section id="customers" className="scroll-mt-20 bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal">
            <SectionHeading eyebrow="Case study" title="How Meridian cut reporting time by 41%" subtitle="A 600-person SaaS company replaced a tangle of spreadsheets with one live revenue model." />
          </div>
          <div className="reveal mt-12 overflow-hidden rounded-3xl bg-white shadow-card-lg ring-1 ring-navy-900/5 lg:grid lg:grid-cols-5">
            <div className="bg-navy-900 p-8 sm:p-10 lg:col-span-2">
              <Quote className="h-9 w-9 text-indigo-accent" />
              <blockquote className="mt-5 font-display text-xl font-600 leading-snug text-white sm:text-2xl">"For the first time, sales and finance walk into the forecast meeting agreeing on the number. Northwind gave us one source of truth we actually trust."</blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-accent font-700 text-white">DA</div>
                <div>
                  <div className="text-sm font-700 text-white">Dana Acheson</div>
                  <div className="text-xs text-indigo-100/70">VP RevOps, Meridian</div>
                </div>
              </div>
            </div>
            <div className="p-8 sm:p-10 lg:col-span-3">
              <div className="grid gap-6 sm:grid-cols-3">
                {[{ v: '−41%', l: 'reporting time' }, { v: '3.2x', l: 'pipeline visibility' }, { v: '12d', l: 'to go live' }].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-3xl font-700 text-navy-900">{s.v}</div>
                    <div className="mt-1 text-sm text-slate-500">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 leading-relaxed text-slate-500">Meridian connected Salesforce, their warehouse, and billing in under two weeks. Within a quarter, the RevOps team had retired 40+ manual reports and shifted from assembling data to acting on it.</p>
              <a href="#demo" className="mt-6 inline-flex items-center gap-2 text-sm font-700 text-indigo-accent hover:gap-3 transition-all">Read the case study <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal">
            <SectionHeading eyebrow="Loved by revenue teams" title="Trusted where the number matters most" />
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              { quote: 'We retired more than 40 manual reports in our first quarter. My team finally spends its time on analysis, not assembly.', name: 'Priya Nadkarni', role: 'Director of RevOps, Vantix', initials: 'PN' },
              { quote: 'The forecast finally holds up in front of the board. Every number traces back to a source we can defend.', name: 'Marcus Lindqvist', role: 'CFO, Cloudpeak', initials: 'ML' },
              { quote: 'Northwind flagged three slipping enterprise deals before they would have shown up in the forecast. That alone paid for it.', name: 'Sofia Reyes', role: 'CRO, Helios', initials: 'SR' },
            ].map((t, i) => (
              <figure key={t.name} className="reveal flex flex-col rounded-2xl bg-slate-50 p-7 ring-1 ring-navy-900/5" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="flex gap-1 text-indigo-accent">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-600">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-700 text-white">{t.initials}</div>
                  <div>
                    <div className="text-sm font-700 text-navy-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal">
            <SectionHeading eyebrow="Pricing" title="Plans that scale with your revenue" subtitle="Every plan includes unlimited dashboards, forecasting, and alerts. Illustrative pricing for this demo." />
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricing.map((p) => (
              <div key={p.name} className={`reveal relative flex flex-col rounded-2xl p-7 ring-1 transition ${p.featured ? 'bg-navy-900 text-white ring-navy-900 shadow-card-lg lg:-translate-y-3' : 'bg-white text-navy-900 ring-navy-900/5 shadow-card'}`}>
                {p.featured && (<span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-accent px-3 py-1 text-xs font-700 text-white">Most popular</span>)}
                <div className={`text-sm font-700 ${p.featured ? 'text-indigo-200' : 'text-indigo-accent'}`}>{p.name}</div>
                <div className="mt-3 flex items-end gap-1">
                  <span className="font-display text-4xl font-700">{p.price}</span>
                  <span className={`pb-1 text-sm ${p.featured ? 'text-indigo-100/70' : 'text-slate-400'}`}>{p.cadence}</span>
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${p.featured ? 'text-indigo-100/80' : 'text-slate-500'}`}>{p.tagline}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-indigo-300' : 'text-indigo-accent'}`} />
                      <span className={p.featured ? 'text-indigo-50' : 'text-slate-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#demo" className={`mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-700 transition ${p.featured ? 'bg-indigo-accent text-white hover:bg-[#4a4aff]' : 'bg-navy-900 text-white hover:bg-navy-800'}`}>{p.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl text-left">
              <Eyebrow>Resources</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-700 tracking-tight text-navy-900 sm:text-4xl">Guides for the modern revenue team</h2>
            </div>
            <a href="#resources" className="inline-flex items-center gap-2 text-sm font-700 text-indigo-accent hover:gap-3 transition-all">View all resources <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {articles.map((a, i) => (
              <a key={a.title} href="#resources" className="reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-navy-900/5 transition hover:-translate-y-1 hover:shadow-card-lg" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="relative h-40 overflow-hidden bg-navy-900">
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-indigo-accent/30 blur-2xl" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/10 px-3 py-1 text-xs font-600 text-white ring-1 ring-white/20">{a.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-700 leading-snug text-navy-900 transition group-hover:text-indigo-accent">{a.title}</h3>
                  <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                    <span className="text-slate-400">{a.read}</span>
                    <span className="inline-flex items-center gap-1 font-600 text-indigo-accent">Read <ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="reveal"><SectionHeading eyebrow="FAQ" title="Questions, answered" /></div>
          <div className="reveal mt-12"><Faq /></div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 relative overflow-hidden bg-navy-900 py-20 sm:py-28">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-accent/20 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>Book a demo</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-700 leading-tight tracking-tight text-white sm:text-4xl">See your revenue in one place</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-indigo-100/80">Tell us a little about your team and we'll set up a guided walkthrough with sample data tailored to your go-to-market motion.</p>
            <ul className="mt-7 space-y-3">
              {['A live walkthrough tailored to your stack', 'A guided sandbox to explore yourself', 'No commitment, no pressure'].map((b) => (
                <li key={b} className="flex items-center gap-3 text-indigo-50">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-accent/20 text-indigo-accent"><Check className="h-3.5 w-3.5" /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ transitionDelay: '120ms' }}><DemoForm /></div>
        </div>
      </section>

      <footer className="bg-navy-950 pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Logo className="text-white" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">Revenue operations, unified. The single source of truth for your go-to-market team.</p>
            </div>
            {[
              { h: 'Product', items: ['Forecasting', 'Pipeline analytics', 'Signals & alerts', 'Integrations'] },
              { h: 'Company', items: ['About', 'Customers', 'Careers', 'Contact'] },
              { h: 'Resources', items: ['Blog', 'Guides', 'Case studies', 'Security'] },
            ].map((col) => (
              <div key={col.h}>
                <div className="text-sm font-700 text-white">{col.h}</div>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((it) => (<li key={it}><a href="#top" className="text-sm text-slate-400 transition hover:text-white">{it}</a></li>))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
              <a href="#top" className="hover:text-slate-300">Privacy</a>
              <a href="#top" className="hover:text-slate-300">Terms</a>
              <a href="#top" className="hover:text-slate-300">Security</a>
              <span>© {new Date().getFullYear()} Northwind, Inc.</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-slate-600">Demo build by Tobias Brown · Northwind is an illustrative brand for portfolio purposes.</p>
        </div>
      </footer>
    </div>
  )
}
