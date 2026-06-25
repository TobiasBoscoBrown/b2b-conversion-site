import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'How long does it take to get up and running?',
    a: 'Most teams are live in under two weeks. Northwind ships with native connectors for Salesforce, HubSpot, Snowflake, and the warehouse you already use, so there is no data engineering project required to see value.',
  },
  {
    q: 'Does Northwind replace our CRM?',
    a: 'No — it sits on top of it. We unify your CRM, billing, product usage, and marketing data into one revenue model, then push clean insights back into the tools your team already lives in.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Pricing scales with the number of revenue seats and connected data sources. Every plan includes unlimited dashboards, forecasting, and alerts. Talk to us for a quote tailored to your go-to-market motion.',
  },
  {
    q: 'Is our data secure?',
    a: 'Yes. Northwind is SOC 2 Type II compliant, encrypts data in transit and at rest, and supports SSO, SCIM provisioning, and granular role-based access. Your data is never used to train shared models.',
  },
  {
    q: 'Can we try it before committing?',
    a: 'Absolutely. Book a demo and we will spin up a guided sandbox with sample data so your team can explore forecasting, pipeline analytics, and alerts before you connect a single source.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl bg-white shadow-card ring-1 ring-navy-900/5">
      {faqs.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-accent/40"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-600 text-navy-900 sm:text-lg">{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-indigo-accent transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className="grid overflow-hidden px-6 transition-all duration-300 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
                paddingBottom: isOpen ? '1.25rem' : '0',
              }}
            >
              <div className="overflow-hidden">
                <p className="text-[15px] leading-relaxed text-slate-500">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
