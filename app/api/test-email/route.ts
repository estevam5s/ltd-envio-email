import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '../../lib/send-email'
import { EmailTemplate } from '../../components/email-template'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { testEmail } = body

    if (!testEmail) {
      return NextResponse.json(
        { success: false, message: 'Email de teste é obrigatório' },
        { status: 400 }
      )
    }

    console.log(`🧪 Iniciando teste de envio de email para: ${testEmail}`)

    // Testar variáveis de ambiente
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Variáveis de ambiente não estão configuradas (EMAIL_USER ou EMAIL_PASS faltando)' 
        },
        { status: 500 }
      )
    }

    console.log(`✅ Variáveis de ambiente configuradas`)
    console.log(`📨 Email remetente: ${process.env.EMAIL_USER}`)

    // Enviar email de teste
    const result = await sendEmail({
      to: testEmail,
      subject: '🧪 Teste de Email - LTD Lista de Espera',
      html: `
        <!DOCTYPE html>
        <html lang="pt-BR">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Teste de Email</title>
          </head>
          <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
              <tr>
                <td align="center">
                  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">
                    <!-- Header -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1e40af 100%); border-radius: 16px 16px 0 0; padding: 40px 40px 30px; text-align: center;">
                        <h1 style="color: #ffffff; font-size: 26px; font-weight: 700; margin: 0 0 8px; letter-spacing: -0.5px;">
                          🧪 Teste de Email
                        </h1>
                        <p style="color: rgba(255,255,255,0.8); font-size: 14px; margin: 0; font-weight: 400;">
                          Sistema de Lista de Espera - LTD
                        </p>
                      </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                      <td style="background-color: #1e293b; padding: 40px;">
                        <h2 style="color: #f1f5f9; font-size: 22px; font-weight: 600; margin: 0 0 20px;">
                          Email de Teste Enviado com Sucesso! ✅
                        </h2>
                        <p style="color: #94a3b8; font-size: 16px; line-height: 1.7; margin: 0 0 24px;">
                          Se você recebeu este email, isso significa que o sistema de envio de emails do LTD está funcionando corretamente!
                        </p>
                        
                        <!-- Info card -->
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                          <tr>
                            <td style="background: linear-gradient(135deg, rgba(30, 64, 175, 0.15), rgba(59, 130, 246, 0.08)); border-left: 4px solid #3b82f6; border-radius: 0 12px 12px 0; padding: 20px;">
                              <p style="color: #e2e8f0; font-size: 15px; line-height: 1.7; margin: 0;">
                                Este é um <strong style="color: #93c5fd;">email de teste</strong> para validar a configuração do sistema de notificações do LTD. Você não precisa fazer nada, apenas confirmar que recebeu normalmente.
                              </p>
                            </td>
                          </tr>
                        </table>

                        <!-- Status -->
                        <div style="background-color: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.2); border-radius: 12px; padding: 16px 20px; margin-bottom: 24px;">
                          <p style="color: #22c55e; font-size: 16px; font-weight: 600; margin: 0;">✅ Status: Operacional</p>
                          <p style="color: #16a34a; font-size: 14px; margin: 4px 0 0;">O sistema está enviando emails corretamente!</p>
                        </div>

                        <!-- Timestamp -->
                        <p style="color: #64748b; font-size: 13px; margin: 0;">
                          Teste enviado em: ${new Date().toLocaleString('pt-BR')}
                        </p>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #0f172a; border-top: 1px solid rgba(148, 163, 184, 0.1); border-radius: 0 0 16px 16px; padding: 24px 40px; text-align: center;">
                        <p style="color: #475569; font-size: 13px; margin: 0;">
                          © ${new Date().getFullYear()} Laboratório de Transformação Digital — Estácio
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    })

    if (result.success) {
      console.log(`✅ Teste de email enviado com sucesso!`)
      return NextResponse.json(
        { 
          success: true, 
          message: 'Email de teste enviado com sucesso!',
          messageId: result.messageId 
        },
        { status: 200 }
      )
    } else {
      console.error(`❌ Falha ao enviar email de teste:`, result.error)
      return NextResponse.json(
        { 
          success: false, 
          message: 'Erro ao enviar email de teste',
          error: result.error 
        },
        { status: 500 }
      )
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error(`❌ Erro ao processar requisição de teste:`, errorMessage)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Erro ao processar requisição',
        error: errorMessage 
      },
      { status: 500 }
    )
  }
}
