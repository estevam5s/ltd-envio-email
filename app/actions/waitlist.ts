'use server'

import { z } from 'zod'
import { sendEmail, sendNotification } from '../lib/send-email'
import { EmailTemplate } from '../components/email-template'
import { addEmail, getCount, emailExists } from '../lib/storage'
import { logEmail } from '../lib/logger'

const schema = z.object({
  email: z.string().email('Endereço de email inválido'),
})

export async function joinWaitlist(prevState: any, formData: FormData) {
  try {
    logEmail('🔄 INICIANDO PROCESSO DE INSCRIÇÃO NA WAITLIST')
    
    const email = formData.get('email')
    
    logEmail('📨 Email recebido do formulário', { email })
    
    if (!email) {
      logEmail('❌ Email vazio recebido')
      return { success: false, message: 'Email é obrigatório' }
    }
    
    const result = schema.safeParse({ email })
    
    if (!result.success) {
      logEmail('❌ Email inválido', { errors: result.error.errors })
      return { success: false, message: result.error.errors[0].message }
    }

    const emailStr = email.toString().toLowerCase().trim()
    logEmail('✅ Email validado', { emailStr })

    // Check if email already exists
    try {
      logEmail('🔍 Verificando se email já existe na lista...')
      if (emailExists(emailStr)) {
        logEmail('⚠️ Email já existe na lista de espera', { emailStr })
        return { success: false, message: 'Este email já está na lista de espera!' }
      }
      logEmail('✅ Email é novo', { emailStr })
    } catch (checkError) {
      logEmail('❌ Erro ao verificar email existente', { 
        error: checkError instanceof Error ? checkError.message : String(checkError),
        emailStr 
      })
      return { success: false, message: 'Erro ao verificar email. Tente novamente.' }
    }

    // Store email locally
    try {
      logEmail('💾 Tentando armazenar email localmente...')
      addEmail(emailStr)
      logEmail('✅ Email armazenado com sucesso', { emailStr })
    } catch (storageError) {
      logEmail('❌ Erro ao armazenar email', { 
        error: storageError instanceof Error ? storageError.message : String(storageError),
        emailStr 
      })
      return { success: false, message: 'Erro ao armazenar email. Tente novamente.' }
    }

    // Get count early
    let count = 0
    try {
      logEmail('📊 Obtendo contagem da waitlist...')
      count = await getWaitlistCount()
      logEmail('✅ Contagem obtida', { count })
    } catch (countError) {
      logEmail('⚠️ Erro ao obter contagem (continuando mesmo assim)', { 
        error: countError instanceof Error ? countError.message : String(countError)
      })
      count = 0
    }

    // Send welcome email to the subscriber (non-blocking)
    try {
      logEmail('📧 Gerando template de email de boas-vindas...')
      const emailHtml = EmailTemplate({ email: emailStr })
      logEmail('✅ Template gerado')
      
      logEmail('📤 Chamando sendEmail()...')
      const emailResult = await sendEmail({
        to: emailStr,
        subject: 'Bem-vindo ao LTD - Laboratório de Transformação Digital!',
        html: emailHtml,
      })

      if (emailResult.success) {
        logEmail('✅ Email de boas-vindas enviado com sucesso', { 
          emailStr,
          messageId: emailResult.messageId 
        })
      } else {
        logEmail('❌ Erro ao enviar email de boas-vindas', { 
          emailStr,
          error: emailResult.error 
        })
      }
    } catch (emailError) {
      logEmail('❌ EXCEÇÃO ao enviar email de boas-vindas', { 
        emailStr,
        error: emailError instanceof Error ? emailError.message : String(emailError),
        stack: emailError instanceof Error ? emailError.stack : '',
      })
    }

    // Send notification to admin (non-blocking)
    try {
      logEmail('📧 Chamando sendNotification()...')
      const notifResult = await sendNotification(emailStr, count)
      if (notifResult.success) {
        logEmail('✅ Notificação enviada ao admin', { 
          emailStr,
          count,
          messageId: notifResult.messageId 
        })
      } else {
        logEmail('⚠️ Notificação não enviada (mas continuando)', { 
          emailStr,
          count,
          error: notifResult.error 
        })
      }
    } catch (notificationError) {
      logEmail('❌ EXCEÇÃO ao enviar notificação ao admin', { 
        emailStr,
        count,
        error: notificationError instanceof Error ? notificationError.message : String(notificationError),
        stack: notificationError instanceof Error ? notificationError.stack : '',
      })
    }

    // Always return success if we got this far (email is stored)
    logEmail('✅ INSCRIÇÃO CONCLUÍDA COM SUCESSO', { emailStr, count })
    
    return { 
      success: true, 
      message: 'Você foi adicionado à lista de espera! Verifique seu email para confirmação.',
      count
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error)
    const errorStack = error instanceof Error ? error.stack : ''
    
    logEmail('❌ ERRO GERAL EM joinWaitlist', { 
      error: errorMsg,
      stack: errorStack,
      errorType: error?.constructor?.name,
    })
    
    return { 
      success: false, 
      message: 'Ocorreu um erro inesperado. Tente novamente.' 
    }
  }
}

export async function getWaitlistCount() {
  try {
    const count = getCount()
    return count
  } catch (error) {
    logEmail('⚠️ Erro ao obter contagem', { 
      error: error instanceof Error ? error.message : String(error)
    })
    return 0
  }
}
