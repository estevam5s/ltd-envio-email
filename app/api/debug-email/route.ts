import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const envStatus = {
    EMAIL_USER: process.env.EMAIL_USER ? '✅ Configurado' : '❌ Não configurado',
    EMAIL_PASS: process.env.EMAIL_PASS ? '✅ Configurado' : '❌ Não configurado',
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  }

  const systemInfo = {
    timestamp: new Date().toISOString(),
    platform: process.platform,
    nodeVersion: process.version,
  }

  try {
    // Tentar configurar transporter do nodemailer
    const nodemailer = require('nodemailer')

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    let smtpStatus = '❌ Não testado'
    try {
      await transporter.verify()
      smtpStatus = '✅ Conexão SMTP OK'
    } catch (smtpError) {
      smtpStatus = `❌ Erro SMTP: ${smtpError instanceof Error ? smtpError.message : String(smtpError)}`
    }

    // Verificar arquivos de dados
    const fs = require('fs')
    const path = require('path')
    const dataFile = path.join(process.cwd(), 'data', 'waitlist.json')
    
    let dataFileStatus = '❌ Arquivo não encontrado'
    let dataContent = null
    try {
      if (fs.existsSync(dataFile)) {
        dataFileStatus = '✅ Arquivo existe'
        dataContent = JSON.parse(fs.readFileSync(dataFile, 'utf-8'))
      }
    } catch (fileError) {
      dataFileStatus = `❌ Erro ao ler arquivo: ${fileError instanceof Error ? fileError.message : String(fileError)}`
    }

    return NextResponse.json(
      {
        status: 'Debug Info',
        envStatus,
        systemInfo,
        smtpStatus,
        dataFileStatus,
        dataContent,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: 'Error',
        error: error instanceof Error ? error.message : String(error),
        envStatus,
        systemInfo,
      },
      { status: 500 }
    )
  }
}
