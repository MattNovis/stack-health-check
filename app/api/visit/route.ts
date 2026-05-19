import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') ?? null

  const { error } = await supabase
    .from('visits')
    .insert({ user_agent: userAgent })

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
