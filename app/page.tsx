import { headers } from 'next/headers'
import { supabase, Visit } from '@/lib/supabase'

type StatusItem = {
  label: string
  ok: boolean
  detail?: string
}

async function logVisitAndFetch(): Promise<{
  statuses: StatusItem[]
  visits: Visit[]
}> {
  const statuses: StatusItem[] = []
  let visits: Visit[] = []

  // Check connection + write
  const userAgent = headers().get('user-agent') ?? null
  const { error: writeError } = await supabase
    .from('visits')
    .insert({ user_agent: userAgent })

  statuses.push({ label: 'Supabase connection', ok: !writeError })
  statuses.push({
    label: 'Database write',
    ok: !writeError,
    detail: writeError?.message,
  })

  // Check read
  const { data, error: readError } = await supabase
    .from('visits')
    .select('*')
    .order('visited_at', { ascending: false })
    .limit(10)

  statuses.push({
    label: 'Database read',
    ok: !readError,
    detail: readError?.message,
  })

  if (data) visits = data as Visit[]

  return { statuses, visits }
}

export default async function HomePage() {
  const { statuses, visits } = await logVisitAndFetch()

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-8 font-mono">
      <div className="max-w-2xl mx-auto space-y-10">
        <header>
          <h1 className="text-2xl font-bold tracking-tight">Stack Health Check</h1>
          <p className="text-gray-400 text-sm mt-1">Supabase · Next.js · Vercel</p>
        </header>

        {/* Status dashboard */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-3">Status</h2>
          <ul className="space-y-2">
            {statuses.map((s) => (
              <li
                key={s.label}
                className="flex items-center gap-3 bg-gray-900 rounded-lg px-4 py-3 text-sm"
              >
                <span className="text-lg">{s.ok ? '✅' : '❌'}</span>
                <span className="flex-1 text-gray-200">{s.label}</span>
                {s.detail && (
                  <span className="text-red-400 text-xs truncate max-w-xs" title={s.detail}>
                    {s.detail}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Visitor log */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Last 10 visits
          </h2>
          {visits.length === 0 ? (
            <p className="text-gray-500 text-sm">No visits recorded yet.</p>
          ) : (
            <ul className="space-y-2">
              {visits.map((v) => (
                <li
                  key={v.id}
                  className="bg-gray-900 rounded-lg px-4 py-3 text-xs text-gray-300 space-y-1"
                >
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500 font-semibold">
                      {new Date(v.visited_at).toLocaleString()}
                    </span>
                    <span className="text-gray-600 truncate">{v.id.slice(0, 8)}…</span>
                  </div>
                  <div className="text-gray-500 truncate">{v.user_agent ?? '—'}</div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="text-gray-700 text-xs border-t border-gray-800 pt-6">
          Each page load writes one row to <code>visits</code> and reads back the 10 most recent.
        </footer>
      </div>
    </main>
  )
}
