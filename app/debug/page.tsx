'use client'

import { useState } from 'react'

export default function DebugPage() {
  const [testEmail, setTestEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [debugInfo, setDebugInfo] = useState<any>(null)

  const loadDebugInfo = async () => {
    try {
      const response = await fetch('/api/debug-email')
      const data = await response.json()
      setDebugInfo(data)
    } catch (error) {
      setDebugInfo({ error: String(error) })
    }
  }

  const handleTestEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch('/api/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testEmail }),
      })

      const data = await response.json()
      setResult(data)
    } catch (error) {
      setResult({
        success: false,
        message: 'Erro ao enviar teste',
        error: String(error),
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🔧 Debug - Envio de Email</h1>
          <p className="text-gray-400">Página para testar e diagnosticar problemas de email</p>
        </div>

        {/* Status de Configuração */}
        <div className="mb-8">
          <button
            onClick={loadDebugInfo}
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold rounded-lg"
          >
            📋 Carregar Status de Configuração
          </button>

          {debugInfo && (
            <div className="mt-4 bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Status da Configuração:</h2>

              {/* Email Configuration */}
              <div className="mb-6 p-4 bg-slate-700 rounded">
                <h3 className="font-bold text-white mb-2">📧 Configuração de Email:</h3>
                <ul className="space-y-1 text-gray-300 font-mono text-sm">
                  <li>
                    EMAIL_USER:{' '}
                    <span
                      className={
                        debugInfo.envStatus?.EMAIL_USER === '✅ Configurado'
                          ? 'text-green-400'
                          : 'text-red-400'
                      }
                    >
                      {debugInfo.envStatus?.EMAIL_USER}
                    </span>
                  </li>
                  <li>
                    EMAIL_PASS:{' '}
                    <span
                      className={
                        debugInfo.envStatus?.EMAIL_PASS === '✅ Configurado'
                          ? 'text-green-400'
                          : 'text-red-400'
                      }
                    >
                      {debugInfo.envStatus?.EMAIL_PASS}
                    </span>
                  </li>
                  <li>
                    NODE_ENV:{' '}
                    <span className="text-blue-400">{debugInfo.envStatus?.NODE_ENV}</span>
                  </li>
                </ul>
              </div>

              {/* SMTP Status */}
              <div className="mb-6 p-4 bg-slate-700 rounded">
                <h3 className="font-bold text-white mb-2">🔐 Status SMTP:</h3>
                <p
                  className={
                    debugInfo.smtpStatus?.includes('✅')
                      ? 'text-green-400'
                      : debugInfo.smtpStatus?.includes('❌')
                      ? 'text-red-400'
                      : 'text-yellow-400'
                  }
                >
                  {debugInfo.smtpStatus}
                </p>
              </div>

              {/* Data File Status */}
              <div className="mb-6 p-4 bg-slate-700 rounded">
                <h3 className="font-bold text-white mb-2">💾 Arquivo de Dados:</h3>
                <p className="text-gray-300 mb-2">{debugInfo.dataFileStatus}</p>
                {debugInfo.dataContent?.emails && (
                  <p className="text-sm text-gray-400">
                    Total de emails na lista: <span className="text-blue-400">{debugInfo.dataContent.emails.length}</span>
                  </p>
                )}
              </div>

              {/* System Info */}
              <div className="p-4 bg-slate-700 rounded">
                <h3 className="font-bold text-white mb-2">🖥️ Sistema:</h3>
                <ul className="space-y-1 text-gray-300 text-sm">
                  <li>Platform: {debugInfo.systemInfo?.platform}</li>
                  <li>Node Version: {debugInfo.systemInfo?.nodeVersion}</li>
                  <li>Timestamp: {debugInfo.systemInfo?.timestamp}</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Teste de Email */}
        <div className="mb-8 bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">📧 Teste de Envio</h2>

          <form onSubmit={handleTestEmail} className="space-y-4">
            <div>
              <label className="block text-gray-300 font-semibold mb-2">Email de Teste:</label>
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="seu-email@example.com"
                required
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !testEmail}
              className="w-full px-6 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {isLoading ? '⏳ Enviando...' : '✉️ Enviar Email de Teste'}
            </button>
          </form>

          {result && (
            <div
              className={`mt-6 p-4 rounded-lg border ${
                result.success
                  ? 'bg-green-900/20 border-green-700/50'
                  : 'bg-red-900/20 border-red-700/50'
              }`}
            >
              <h3
                className={`font-bold mb-2 ${
                  result.success ? 'text-green-300' : 'text-red-300'
                }`}
              >
                {result.success ? '✅ SUCESSO' : '❌ ERRO'}
              </h3>

              <div className="space-y-2 text-sm">
                <p className="text-gray-300">
                  <span className="font-semibold">Mensagem:</span> {result.message}
                </p>

                {result.details && (
                  <p className="text-gray-400">
                    <span className="font-semibold">Detalhes:</span> {result.details}
                  </p>
                )}

                {result.error && (
                  <p className="text-gray-400">
                    <span className="font-semibold">Erro:</span> {result.error}
                  </p>
                )}

                {result.errorCode && (
                  <p className="text-gray-400">
                    <span className="font-semibold">Código:</span> {result.errorCode}
                  </p>
                )}

                {result.messageId && (
                  <p className="text-gray-400 font-mono text-xs">
                    <span className="font-semibold">ID:</span> {result.messageId}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Links úteis */}
        <div className="grid grid-cols-2 gap-4">
          <a
            href="/logs-view"
            className="p-4 bg-blue-900/20 border border-blue-700/50 rounded-lg text-blue-300 hover:bg-blue-900/30 transition-colors"
          >
            📋 Ver Logs
          </a>
          <a
            href="/"
            className="p-4 bg-green-900/20 border border-green-700/50 rounded-lg text-green-300 hover:bg-green-900/30 transition-colors"
          >
            ← Voltar ao Site
          </a>
        </div>

        {/* Instruções */}
        <div className="mt-8 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
          <h3 className="text-lg font-bold text-yellow-300 mb-2">⚠️ Diagnóstico:</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              1. Clique em <strong>"📋 Carregar Status de Configuração"</strong> para verificar o ambiente
            </li>
            <li>
              2. Se EMAIL_USER ou EMAIL_PASS não estão configurados, você precisa adicioná-los às variáveis de
              ambiente da sua plataforma de deploy (Vercel, Heroku, etc)
            </li>
            <li>
              3. Se SMTP Status mostra erro, verifique as credenciais de email (use App Password do Gmail)
            </li>
            <li>
              4. Use o formulário de teste para enviar um email de teste e veja o resultado
            </li>
            <li>
              5. Verifique a página de <strong>Logs</strong> para ver detalhes completos do que aconteceu
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
