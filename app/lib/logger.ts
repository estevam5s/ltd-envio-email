import fs from 'fs'
import path from 'path'

const LOG_DIR = path.join(process.cwd(), 'logs')
const LOG_FILE = path.join(LOG_DIR, 'email-debug.log.txt')

// Fallback em memória para produção
let memoryLogs: string[] = []
const MAX_MEMORY_LOGS = 1000

function ensureLogDir() {
  try {
    if (!fs.existsSync(LOG_DIR)) {
      fs.mkdirSync(LOG_DIR, { recursive: true })
    }
  } catch (error) {
    console.warn('⚠️ Não foi possível criar pasta de logs:', error)
    return false
  }
  return true
}

export function logEmail(message: string, data?: any) {
  try {
    const timestamp = new Date().toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo'
    })
    
    let logEntry = `[${timestamp}] ${message}`
    
    if (data) {
      logEntry += `\n  Dados: ${JSON.stringify(data, null, 2)}`
    }
    
    logEntry += '\n' + '='.repeat(80) + '\n'
    
    // Tentar salvar em arquivo
    try {
      if (ensureLogDir()) {
        fs.appendFileSync(LOG_FILE, logEntry, 'utf-8')
      }
    } catch (fileError) {
      console.warn('⚠️ Erro ao escrever em arquivo de log:', fileError)
    }
    
    // Sempre armazenar em memória como fallback
    memoryLogs.push(logEntry)
    if (memoryLogs.length > MAX_MEMORY_LOGS) {
      memoryLogs = memoryLogs.slice(-MAX_MEMORY_LOGS)
    }
    
    // Também imprimir no console
    console.log(message, data || '')
  } catch (error) {
    console.error('Erro geral ao escrever log:', error)
  }
}

export function clearLogs() {
  try {
    memoryLogs = []
    
    if (ensureLogDir() && fs.existsSync(LOG_FILE)) {
      fs.unlinkSync(LOG_FILE)
    }
  } catch (error) {
    console.error('Erro ao limpar logs:', error)
  }
}

export function getLogs() {
  try {
    // Tentar ler do arquivo primeiro
    if (fs.existsSync(LOG_FILE)) {
      return fs.readFileSync(LOG_FILE, 'utf-8')
    }
  } catch (error) {
    console.warn('⚠️ Erro ao ler arquivo de logs, usando logs em memória:', error)
  }
  
  // Fallback para logs em memória
  if (memoryLogs.length === 0) {
    return 'Nenhum log disponível'
  }
  
  return memoryLogs.join('')
}

