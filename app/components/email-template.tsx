interface EmailTemplateProps {
  email: string
}

export function EmailTemplate({ email }: EmailTemplateProps) {
  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Bem-vindo ao LTD</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
          <tr>
            <td align="center">
              <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">
                
                <!-- Header -->
                <tr>
                  <td style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1e40af 100%); border-radius: 16px 16px 0 0; padding: 40px 40px 30px; text-align: center;">
                    <div style="width: 64px; height: 64px; background-color: rgba(255,255,255,0.15); border-radius: 16px; margin: 0 auto 20px; line-height: 64px; font-size: 32px;">
                      🚀
                    </div>
                    <h1 style="color: #ffffff; font-size: 26px; font-weight: 700; margin: 0 0 8px; letter-spacing: -0.5px;">
                      Laboratório de Transformação Digital
                    </h1>
                    <p style="color: rgba(255,255,255,0.8); font-size: 14px; margin: 0; font-weight: 400;">
                      Estácio — Inovação & Tecnologia
                    </p>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="background-color: #1e293b; padding: 40px;">
                    <h2 style="color: #f1f5f9; font-size: 22px; font-weight: 600; margin: 0 0 20px;">
                      Bem-vindo à lista de espera! 🎉
                    </h2>
                    <p style="color: #94a3b8; font-size: 16px; line-height: 1.7; margin: 0 0 24px;">
                      Olá! Ficamos muito felizes com seu interesse no <strong style="color: #60a5fa;">Laboratório de Transformação Digital (LTD)</strong>. Sua inscrição foi confirmada com sucesso.
                    </p>
                    
                    <!-- Email confirmation box -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                      <tr>
                        <td style="background-color: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; padding: 16px 20px;">
                          <p style="color: #94a3b8; font-size: 13px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.5px;">Email cadastrado</p>
                          <p style="color: #60a5fa; font-size: 16px; font-weight: 600; margin: 0;">${email}</p>
                        </td>
                      </tr>
                    </table>

                    <!-- Info card -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                      <tr>
                        <td style="background: linear-gradient(135deg, rgba(30, 64, 175, 0.15), rgba(59, 130, 246, 0.08)); border-left: 4px solid #3b82f6; border-radius: 0 12px 12px 0; padding: 20px;">
                          <p style="color: #e2e8f0; font-size: 15px; line-height: 1.7; margin: 0;">
                            O LTD une <strong style="color: #93c5fd;">academia e serviço público</strong> para desenvolver soluções tecnológicas inovadoras em parceria com as <strong style="color: #93c5fd;">Prefeituras de São José e Florianópolis</strong>.
                          </p>
                        </td>
                      </tr>
                    </table>

                    <p style="color: #94a3b8; font-size: 15px; line-height: 1.7; margin: 0 0 24px;">
                      Você será um dos primeiros a saber quando tivermos novidades! Fique atento ao seu email para atualizações exclusivas sobre o laboratório.
                    </p>

                    <!-- Divider -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="border-top: 1px solid rgba(148, 163, 184, 0.15); padding-top: 24px;">
                          <p style="color: #64748b; font-size: 14px; margin: 0;">Atenciosamente,</p>
                          <p style="color: #e2e8f0; font-size: 15px; font-weight: 600; margin: 4px 0 0;">Equipe LTD — Estácio</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #0f172a; border-top: 1px solid rgba(148, 163, 184, 0.1); border-radius: 0 0 16px 16px; padding: 24px 40px; text-align: center;">
                    <p style="color: #475569; font-size: 13px; margin: 0 0 8px;">
                      © ${new Date().getFullYear()} Laboratório de Transformação Digital — Estácio
                    </p>
                    <p style="color: #334155; font-size: 12px; margin: 0;">
                      Você recebeu este email porque se inscreveu na lista de espera do LTD.
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `
}

export function NotificationTemplate({ subscriberEmail, totalCount }: { subscriberEmail: string; totalCount: number }) {
  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Novo Inscrito - LTD</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
          <tr>
            <td align="center">
              <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%;">
                
                <!-- Header -->
                <tr>
                  <td style="background: linear-gradient(135deg, #059669 0%, #10b981 50%, #059669 100%); border-radius: 16px 16px 0 0; padding: 30px 40px; text-align: center;">
                    <h1 style="color: #ffffff; font-size: 22px; font-weight: 700; margin: 0; letter-spacing: -0.3px;">
                      🎯 Novo Inscrito na Lista de Espera
                    </h1>
                  </td>
                </tr>

                <!-- Body -->
                <tr>
                  <td style="background-color: #1e293b; padding: 32px 40px;">
                    
                    <!-- Stats row -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                      <tr>
                        <td width="48%" style="background-color: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; padding: 16px; text-align: center;">
                          <p style="color: #60a5fa; font-size: 28px; font-weight: 700; margin: 0;">${totalCount}</p>
                          <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0; text-transform: uppercase; letter-spacing: 0.5px;">Total inscritos</p>
                        </td>
                        <td width="4%"></td>
                        <td width="48%" style="background-color: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 12px; padding: 16px; text-align: center;">
                          <p style="color: #34d399; font-size: 28px; font-weight: 700; margin: 0;">+1</p>
                          <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0; text-transform: uppercase; letter-spacing: 0.5px;">Novo hoje</p>
                        </td>
                      </tr>
                    </table>

                    <!-- Email info -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background-color: rgba(255,255,255,0.03); border: 1px solid rgba(148, 163, 184, 0.1); border-radius: 12px; padding: 16px 20px;">
                          <p style="color: #94a3b8; font-size: 13px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 0.5px;">Email do novo inscrito</p>
                          <p style="color: #f1f5f9; font-size: 16px; font-weight: 600; margin: 0;">${subscriberEmail}</p>
                          <p style="color: #64748b; font-size: 13px; margin: 8px 0 0;">Registrado em: ${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #0f172a; border-top: 1px solid rgba(148, 163, 184, 0.1); border-radius: 0 0 16px 16px; padding: 20px 40px; text-align: center;">
                    <p style="color: #475569; font-size: 13px; margin: 0;">
                      LTD — Laboratório de Transformação Digital | Estácio
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `
}
