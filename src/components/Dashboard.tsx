/**
 * Pure CSS/SVG product dashboard mockup — the hero visual.
 * No external images. Stylized revenue-operations cockpit.
 */
export function Dashboard() {
  const bars = [38, 52, 44, 67, 59, 78, 71, 92]
  const area = '0,78 12,62 25,68 38,46 52,52 66,34 80,40 94,22 100,18'

  return (
    <div className="relative w-full select-none" aria-hidden="true">
      <div className="rounded-2xl bg-white shadow-card-lg ring-1 ring-navy-900/5 overflow-hidden">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <div className="ml-3 flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1 text-[11px] font-500 text-slate-500">
            app.northwind.io / revenue
          </div>
          <div className="ml-auto hidden items-center gap-1.5 sm:flex">
            <span className="h-2 w-2 rounded-full bg-indigo-accent" />
            <span className="text-[11px] font-500 text-slate-400">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-3 p-4">
          {/* sidebar */}
          <div className="col-span-3 hidden flex-col gap-2 sm:flex">
            {['Overview', 'Pipeline', 'Forecast', 'Accounts', 'Reports'].map((item, i) => (
              <div
                key={item}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] font-500 ${
                  i === 1 ? 'bg-indigo-accent/10 text-indigo-accent' : 'text-slate-400'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-sm ${
                    i === 1 ? 'bg-indigo-accent' : 'bg-slate-200'
                  }`}
                />
                {item}
              </div>
            ))}
          </div>

          {/* main */}
          <div className="col-span-12 flex flex-col gap-3 sm:col-span-9">
            {/* KPI cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Pipeline', value: '$4.82M', delta: '+12.4%', up: true },
                { label: 'Win rate', value: '31.6%', delta: '+3.1pt', up: true },
                { label: 'Cycle', value: '28d', delta: '−6d', up: true },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                  <div className="text-[10px] font-500 uppercase tracking-wide text-slate-400">
                    {kpi.label}
                  </div>
                  <div className="mt-1 text-base font-700 text-navy-900 sm:text-lg">{kpi.value}</div>
                  <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-600 text-emerald-600">
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                      <path d="M6 2v8M6 2l3 3M6 2L3 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {kpi.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* charts row */}
            <div className="grid grid-cols-5 gap-3">
              {/* area chart */}
              <div className="col-span-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-600 text-slate-500">Revenue trend</span>
                  <span className="text-[10px] font-500 text-emerald-600">+24% QoQ</span>
                </div>
                <svg viewBox="0 0 100 56" className="h-20 w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5B5BFF" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#5B5BFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points={`${area} 100,56 0,56`} fill="url(#areaFill)" />
                  <polyline
                    points={area}
                    fill="none"
                    stroke="#5B5BFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>

              {/* bar chart */}
              <div className="col-span-2 rounded-xl bg-navy-900 p-3">
                <div className="mb-2 text-[10px] font-600 text-indigo-200/80">Bookings</div>
                <div className="flex h-20 items-end justify-between gap-1">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-indigo-accent/40 to-indigo-accent"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* progress rows */}
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
              <div className="mb-2 text-[10px] font-600 text-slate-500">Rep attainment</div>
              <div className="flex flex-col gap-2">
                {[
                  { name: 'Mid-Market', pct: 86 },
                  { name: 'Enterprise', pct: 64 },
                ].map((row) => (
                  <div key={row.name} className="flex items-center gap-2">
                    <span className="w-20 shrink-0 text-[10px] font-500 text-slate-400">{row.name}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-indigo-accent"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-8 shrink-0 text-right text-[10px] font-600 text-navy-900">
                      {row.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating accent card */}
      <div className="absolute -bottom-5 -left-4 hidden rounded-xl bg-white p-3 shadow-card-lg ring-1 ring-navy-900/5 sm:block animate-float">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 17l6-6 4 4 8-8" />
              <path d="M21 7v5h-5" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] font-500 text-slate-400">Forecast accuracy</div>
            <div className="text-sm font-700 text-navy-900">94.2%</div>
          </div>
        </div>
      </div>
    </div>
  )
}
