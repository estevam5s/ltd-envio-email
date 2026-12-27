import nodemailer from 'nodemailer'
import { NotificationTemplate } from '../components/email-template'
import { logEmail } from './logger'

function getTransporter() {
  logEmail('🔧 Inicializando transporter SMTP')
  
  // Verificar se as variáveis de ambiente estão configuradas
  if (!process.env.EMAIL_USER) {
    const error = 'EMAIL_USER não está configurada em variáveis de ambiente'
    logEmail('❌ ERRO: ' + error)
    throw new Error(error)
  }
  
  if (!process.env.EMAIL_PASS) {
    const error = 'EMAIL_PASS não está configurada em variáveis de ambiente'
    logEmail('❌ ERRO: ' + error)
    throw new Error(error)
  }

  logEmail('✅ Variáveis de ambiente encontradas', {
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS_LENGTH: process.env.EMAIL_PASS?.length,
  })

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

interface SendEmailOptions {
  to: string
  subject: string
  html: string
}

interface EmailResult {
  success: boolean
  messageId?: string
  error?: string
  errorCode?: string
  details?: string
}

export async function sendEmail({ to, subject, html }: SendEmailOptions): Promise<EmailResult> {
  try {
    logEmail(`📧 INICIANDO ENVIO DE EMAIL`, { to, subject })
    
    let transporter: nodemailer.Transporter
    
    try {
      transporter = getTransporter()
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error)
      logEmail(`❌ ERRO AO CRIAR TRANSPORTER`, { error: errorMsg })
      return { 
        success: false, 
        error: errorMsg,
        errorCode: 'TRANSPORTER_ERROR',
        details: 'Falha ao configurar o transportador de email'
      }
    }
    
    // Testar conexão
    try {
      logEmail(`🔐 Testando conexão SMTP...`)
      await transporter.verify()
      logEmail(`✅ Conexão SMTP verificada com sucesso`)
    } catch (verifyError) {
      const errorMsg = verifyError instanceof Error ? verifyError.message : String(verifyError)
      logEmail(`❌ ERRO AO VERIFICAR CONEXÃO SMTP`, { 
        error: errorMsg,
        code: (verifyError as any)?.code
      })
      return { 
        success: false, 
        error: errorMsg,
        errorCode: 'SMTP_VERIFY_ERROR',
        details: 'Não foi possível verificar a conexão SMTP. Verifique as credenciais de email.'
      }
    }

    try {
      logEmail(`📤 Enviando email para ${to}...`)
      const info = await transporter.sendMail({
        from: `"LTD - Laboratório de Transformação Digital" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
      })

      logEmail(`✅ EMAIL ENVIADO COM SUCESSO`, { 
        messageId: info.messageId,
        response: info.response,
        to
      })
      
      return { success: true, messageId: info.messageId }
    } catch (sendError) {
      const errorMsg = sendError instanceof Error ? sendError.message : String(sendError)
      const errorCode = (sendError as any)?.code
      
      logEmail(`❌ ERRO AO ENVIAR EMAIL`, {
        to,
        error: errorMsg,
        code: errorCode,
        response: (sendError as any)?.response,
      })
      
      let details = 'Erro ao enviar o email'
      if (errorCode === 'EAUTH') {
        details = 'Erro de autenticação. Verifique EMAIL_USER e EMAIL_PASS'
      } else if (errorCode === 'ECONNREFUSED') {
        details = 'Conexão recusada pelo servidor de email'
      } else if (errorMsg.includes('Invalid login')) {
        details = 'Credenciais de email inválidas'
      }
      
      return { 
        success: false, 
        error: errorMsg,
        errorCode,
        details
      }
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    const errorStack = error instanceof Error ? error.stack : ''
    
    logEmail(`❌ ERRO NÃO TRATADO AO ENVIAR EMAIL`, {
      error: errorMessage,
      stack: errorStack,
      errorType: error?.constructor?.name,
    })
    
    return { 
      success: false, 
      error: errorMessage,
      errorCode: 'UNKNOWN_ERROR',
      details: 'Erro desconhecido ao enviar o email'
    }
  }
}

export async function sendNotification(subscriberEmail: string, totalCount: number) {
  try {
    logEmail(`📧 ENVIANDO NOTIFICAÇÃO AO ADMIN`, {
      subscriberEmail,
      totalCount,
      adminEmail: process.env.EMAIL_USER,
    })
    
    let transporter: nodemailer.Transporter
    
    try {
      transporter = getTransporter()
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error)
      logEmail(`❌ ERRO AO CRIAR TRANSPORTER PARA NOTIFICAÇÃO`, { error: errorMsg })
      return { success: false, error: errorMsg }
    }
    
    try {
      logEmail(`🔐 Verificando conexão para notificação...`)
      await transporter.verify()
    } catch (verifyError) {
      const errorMsg = verifyError instanceof Error ? verifyError.message : String(verifyError)
      logEmail(`⚠️ Aviso ao verificar conexão para notificação:`, { error: errorMsg })
      // Continuar mesmo assim
    }
    
    try {
      logEmail(`📤 Enviando notificação...`)
      const info = await transporter.sendMail({
        from: `"LTD - Laboratório de Transformação Digital" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER!,
        subject: `🚀 Novo inscrito na lista de espera do LTD! (Total: ${totalCount})`,
        html: NotificationTemplate({ subscriberEmail, totalCount }),
      })

      logEmail(`✅ NOTIFICAÇÃO ENVIADA AO ADMIN COM SUCESSO`, {
        messageId: info.messageId,
        subscriberEmail,
        totalCount,
      })
      
      return { success: true, messageId: info.messageId }
    } catch (sendError) {
      const errorMsg = sendError instanceof Error ? sendError.message : String(sendError)
      
      logEmail(`⚠️ ERRO AO ENVIAR NOTIFICAÇÃO (não bloqueia inscrição)`, {
        subscriberEmail,
        totalCount,
        error: errorMsg,
      })
      
      return { success: false, error: errorMsg }
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    
    logEmail(`⚠️ ERRO NÃO TRATADO AO ENVIAR NOTIFICAÇÃO`, {
      error: errorMsg,
      errorType: error?.constructor?.name,
    })
    
    return { success: false, error: errorMsg }
  }
}
