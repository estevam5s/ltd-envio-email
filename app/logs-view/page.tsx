'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LogsPage() {
  const [logs, setLogs] = useState<string>('Carregando...')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchLogs()
    // Auto-refresh a cada 3 segundos
    const interval = setInterval(fetchLogs, 3000)
    return () => clearInterval(interval)
  }, [])

  const fetchLogs = async () => {
    try {
      const response = await fetch('/api/logs')
      const data = await response.json()
      setLogs(data.logs || 'Nenhum log disponível')
    } catch (error) {
      setLogs(`Erro ao carregar logs: ${error}`)
    }
  }

  const handleClear = async () => {
    if (confirm('Tem certeza que deseja limpar todos os logs?')) {
      setIsLoading(true)
      try {
        const response = await fetch('/api/logs?action=clear')
        const data = await response.json()
        setLogs('Nenhum log disponível')
        alert(data.message || 'Logs limpos!')
      } catch (error) {
        alert(`Erro ao limpar logs: ${error}`)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    await fetchLogs()
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">📋 Email Debug Logs</h1>
          <p className="text-gray-400">Visualizar os logs de envio de email em tempo real (atualiza a cada 3s)</p>
        </div>

        <div className="flex gap-4 mb-8 flex-wrap">
          <button
            onClick={handleClear}
            disabled={isLoading}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
          >
            🗑️ Limpar Logs
          </button>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            {isLoading ? '⏳ Carregando...' : '🔄 Atualizar'}
          </button>
          <Link
            href="/"
            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
          >
            ← Voltar ao Site
          </Link>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <div className="bg-slate-950 rounded p-4 font-mono text-sm text-gray-300 overflow-auto max-h-[600px] whitespace-pre-wrap break-words">
            {logs === 'Carregando...' ? (
              <div className="text-blue-400 animate-pulse">⏳ Carregando logs...</div>
            ) : logs === 'Nenhum log disponível' ? (
              <div className="text-yellow-400">⚠️ Nenhum log disponível ainda. Tente enviar um email no site!</div>
            ) : logs.startsWith('Erro') ? (
              <div className="text-red-400">{logs}</div>
            ) : (
              logs
            )}
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-900/20 border border-blue-700/50 rounded-lg">
          <h2 className="text-lg font-semibold text-blue-300 mb-2">💡 Como usar:</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-300">
            <li>Acesse o formulário de inscrição no <Link href="/" className="text-blue-400 hover:underline">site principal</Link></li>
            <li>Tente enviar um email</li>
            <li>Volte para esta página (os logs atualizam automaticamente a cada 3 segundos)</li>
            <li>Veja cada passo do processo de envio detalhado aqui</li>
          </ol>
        </div>

        <div className="mt-8 p-4 bg-green-900/20 border border-green-700/50 rounded-lg">
          <h2 className="text-lg font-semibold text-green-300 mb-2">🔍 Significado das mensagens:</h2>
          <ul className="space-y-2 text-gray-300 text-sm font-mono">
            <li>✅ <span className="text-green-400">EMAIL ENVIADO COM SUCESSO</span></li>
            <li>❌ <span className="text-red-400">ERRO AO ENVIAR</span></li>
            <li>📧 <span className="text-blue-400">INICIANDO PROCESSO / Mensagens de email</span></li>
            <li>🔍 <span className="text-cyan-400">Verificação / Validação</span></li>
            <li>💾 <span className="text-yellow-400">Armazenamento de dados</span></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
