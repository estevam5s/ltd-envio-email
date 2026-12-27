import fs from 'fs'
import path from 'path'
import { logEmail } from './logger'

const DATA_FILE = path.join(process.cwd(), 'data', 'waitlist.json')

// Fallback em memória para produção
let memoryData: { emails: string[] } = { emails: [] }
let useFileSystem = true

function ensureDataDir() {
  try {
    const dir = path.dirname(DATA_FILE)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
      logEmail('💾 Diretório de dados criado')
    }
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({ emails: [] }, null, 2))
      logEmail('💾 Arquivo de dados criado')
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('⚠️ Não foi possível criar diretório de dados (usando memória)', { error: errorMsg })
    useFileSystem = false
  }
}

function readData(): { emails: string[] } {
  try {
    ensureDataDir()
    
    if (!useFileSystem) {
      logEmail('💾 Lendo dados da memória (filesystem não disponível)')
      return memoryData
    }

    if (!fs.existsSync(DATA_FILE)) {
      logEmail('⚠️ Arquivo de dados não existe, criando novo')
      fs.writeFileSync(DATA_FILE, JSON.stringify({ emails: [] }, null, 2))
      return { emails: [] }
    }

    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const data = JSON.parse(raw)
    
    // Sincronizar com memória
    memoryData = data
    
    return data
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('⚠️ Erro ao ler dados do arquivo, usando memória', { error: errorMsg })
    useFileSystem = false
    return memoryData
  }
}

function writeData(data: { emails: string[] }) {
  try {
    // Sempre atualizar memória
    memoryData = data
    
    if (!useFileSystem) {
      logEmail('💾 Armazenando dados em memória (filesystem não disponível)')
      return
    }

    ensureDataDir()
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
    logEmail('💾 Dados armazenados no arquivo')
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('⚠️ Erro ao escrever dados no arquivo, usando memória', { error: errorMsg })
    useFileSystem = false
    // Já foi atualizado em memória acima
  }
}

export function addEmail(email: string): boolean {
  try {
    const data = readData()
    if (data.emails.includes(email)) {
      return false // already exists
    }
    data.emails.push(email)
    writeData(data)
    logEmail('✅ Email adicionado com sucesso')
    return true
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('❌ Erro ao adicionar email', { email, error: errorMsg })
    throw error
  }
}

export function getCount(): number {
  try {
    const data = readData()
    return data.emails.length
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('⚠️ Erro ao obter contagem', { error: errorMsg })
    return memoryData.emails.length
  }
}

export function emailExists(email: string): boolean {
  try {
    const data = readData()
    return data.emails.includes(email)
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    logEmail('⚠️ Erro ao verificar se email existe', { email, error: errorMsg })
    return memoryData.emails.includes(email)
  }
}
