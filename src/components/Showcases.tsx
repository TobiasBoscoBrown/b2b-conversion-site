/** Small stylized mock UIs for the alternating product showcase. Pure SVG/CSS. */

export function ForecastMock() {
  const line = '0,60 14,48 28,52 42,36 56,40 70,26 84,30 100,14'
  return (
    <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/5" aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xs font-600 text-slate-400">Q3 Forecast</div>
          <div className="text-xl font-700 text-navy-900">$6.4M committed</div>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-600 text-emerald-600">
          On track
        </span>
      </div>
      <svg viewBox="0 0 100 70" className="h-32 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="fcFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5B5BFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5B5BFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[14, 28, 42, 56].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#eef2f7" strokeWidth="0.5" />
        ))}
        <polygon points={`${line} 100,70 0,70`} fill="url(#fcFill)" />
        <polyline points={line} fill="none" stroke="#5B5BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { l: 'Best case', v: '$7.1M' },
          { l: 'Commit', v: '$6.4M' },
          { l: 'Worst', v: '$5.2M' },
        ].map((c) => (
          <div key={c.l} className="rounded-lg bg-slate-50 py-2">
            <div className="text-[10px] font-500 text-slate-400">{c.l}</div>
            <div className="text-sm font-700 text-navy-900">{c.v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PipelineMock() {
  const stages = [
    { name: 'Discovery', count: 42, w: 100, tone: 'bg-indigo-accent' },
    { name: 'Demo', count: 31, w: 76, tone: 'bg-indigo-accent/80' },
    { name: 'Proposal', count: 19, w: 52, tone: 'bg-indigo-accent/60' },
    { name: 'Negotiation', count: 11, w: 34, tone: 'bg-indigo-accent/45' },
    { name: 'Closed Won', count: 7, w: 22, tone: 'bg-emerald-500' },
  ]
  return (
    <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/5" aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-700 text-navy-900">Pipeline by stage</div>
        <div className="text-xs font-500 text-slate-400">110 open deals</div>
      </div>
      <div className="flex flex-col gap-2.5">
        {stages.map((s) => (
          <div key={s.name} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-xs font-500 text-slate-500">{s.name}</span>
            <div className="flex-1">
              <div
                className={`flex h-7 items-center justify-end rounded-md ${s.tone} px-2 text-[11px] font-700 text-white`}
                style={{ width: `${s.w}%` }}
              >
                {s.count}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AlertsMock() {
  const items = [
    { t: 'Deal slipping', d: 'Acme Corp — no activity 14d', tone: 'rose' },
    { t: 'Forecast risk', d: 'EMEA commit down 8% WoW', tone: 'amber' },
    { t: 'Expansion signal', d: 'Globex usage +40% this month', tone: 'emerald' },
  ] as const
  const toneMap = {
    rose: 'bg-rose-50 text-rose-600',
    amber: 'bg-amber-50 text-amber-600',
    emerald: 'bg-emerald-50 text-emerald-600',
  }
  return (
    <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy-900/5" aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-700 text-navy-900">Signals & alerts</div>
        <span className="rounded-full bg-indigo-accent/10 px-2.5 py-1 text-[11px] font-600 text-indigo-accent">
          Real-time
        </span>
      </div>
      <div className="flex flex-col gap-2.5">
        {items.map((it) => (
          <div key={it.t} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
            <span className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg ${toneMap[it.tone]}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9v4M12 17h.01" />
                <path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" />
              </svg>
            </span>
            <div>
              <div className="text-xs font-700 text-navy-900">{it.t}</div>
              <div className="text-[11px] font-500 text-slate-500">{it.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
