# 🚀 Guia de Deploy em Produção

## ⚠️ Problema Comum: Email Não Funciona em Produção

Se o email funciona localmente mas não em produção, é provavelmente porque as **variáveis de ambiente não foram configuradas** na plataforma de deploy.

## 🔧 Configurar Variáveis de Ambiente

### Variáveis Necessárias:

```
EMAIL_USER=seu-email@gmail.com
EMAIL_PASS=sua-app-password
```

### Como Obter Email_PASS do Gmail:

1. Ative a verificação em 2 etapas: https://support.google.com/accounts/answer/185839
2. Gere uma senha de app: https://support.google.com/accounts/answer/185833
3. A senha de app tem 16 caracteres com espaços
4. Use essa senha em `EMAIL_PASS`

**IMPORTANTE**: Não use sua senha normal do Gmail!

---

## 📋 Plataformas de Deploy

### Vercel

1. Acesse: https://vercel.com/dashboard
2. Selecione seu projeto
3. Vá para **Settings** → **Environment Variables**
4. Adicione as variáveis:
   - Nome: `EMAIL_USER` → Valor: `seu-email@gmail.com`
   - Nome: `EMAIL_PASS` → Valor: `sua-app-password`
5. Clique em **Save**
6. **Re-deploy** seu projeto para aplicar as mudanças

```bash
# Ou via CLI:
vercel env add EMAIL_USER
vercel env add EMAIL_PASS
```

### Heroku

```bash
# Via terminal:
heroku config:set EMAIL_USER=seu-email@gmail.com
heroku config:set EMAIL_PASS=sua-app-password

# Ou via Dashboard:
# 1. Acesse: https://dashboard.heroku.com
# 2. Selecione seu app
# 3. Settings → Config Vars
# 4. Adicione as variáveis
```

### Railway

1. Acesse seu projeto no Railway
2. Vá para **Variables**
3. Adicione:
   - `EMAIL_USER` = seu-email@gmail.com
   - `EMAIL_PASS` = sua-app-password
4. Deploy

### Render

1. Acesse seu serviço no Render
2. **Environment** → **Environment Variables**
3. Adicione as variáveis
4. Der redeploy

### AWS Amplify

1. Console do Amplify
2. App → **Environment variables**
3. Adicione as variáveis
4. Redeploy

---

## 🧪 Testar em Produção

Após configurar as variáveis:

1. **Re-deploy/Redeploy** seu aplicativo
2. Acesse: `https://seu-dominio.com/debug`
3. Clique em **"📋 Carregar Status de Configuração"**
4. Verifique se as variáveis estão marcadas como ✅

Se não estiverem, as variáveis não foram salvas/aplicadas corretamente.

### Se o Status SMTP falhar:

- ❌ Verifique EMAIL_USER e EMAIL_PASS
- ❌ Confirme que você gerou uma App Password (não a senha normal)
- ❌ Certifique-se de que a verificação 2FA está ativada no Gmail

---

## 📝 Logs em Produção

Os logs são armazenados em memória (não em arquivo), então:

1. Acesse: `https://seu-dominio.com/logs-view`
2. Os logs atualizam automaticamente a cada 3 segundos
3. Tente enviar um email no formulário
4. Volte às logs para ver o erro específico

---

## 🐛 Debugging

### Página de Debug

Acesse: `https://seu-dominio.com/debug`

Esta página oferece:
- ✅ Status de configuração
- 🧪 Teste de email manual
- 📊 Informações do sistema
- 📋 Link para visualizar logs

### Erros Comuns

| Erro | Solução |
|------|---------|
| `EMAIL_USER/EMAIL_PASS não configuradas` | Configure as variáveis de ambiente |
| `Invalid login` | Verifique se está usando App Password do Gmail |
| `Connection timeout` | Problema de rede ou firewall |
| `EAUTH` | Credenciais inválidas |

---

## ✅ Checklist de Deploy

- [ ] Gmail App Password configurado
- [ ] `EMAIL_USER` configurada na plataforma
- [ ] `EMAIL_PASS` configurada na plataforma
- [ ] Projeto re-deployado após configurar variáveis
- [ ] Testado em `/debug` - status ✅
- [ ] Email de teste enviado com sucesso
- [ ] Formulário principal funciona

---

## 🔐 Segurança

- ❌ Nunca commite `.env.local` no Git
- ✅ Use sempre a página `/debug` para diagnosticar
- ✅ Limpe os logs periodicamente em produção
- ✅ Monitore a página de logs para erros

---

## 📞 Suporte

Se continuar com problemas:

1. Verifique os logs em `/logs-view`
2. Use a página `/debug` para testar manualmente
3. Procure a mensagem de erro específica e seu código

