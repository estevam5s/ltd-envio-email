import { NextRequest, NextResponse } from 'next/server'
import { getLogs, clearLogs } from '../../lib/logger'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const action = searchParams.get('action')

  if (action === 'clear') {
    clearLogs()
    return NextResponse.json({ message: 'Logs limpos com sucesso!' })
  }

  const logs = getLogs()

  return NextResponse.json(
    {
      logs,
      clearUrl: '/api/logs?action=clear',
    },
    {
      status: 200,
    }
  )
}
