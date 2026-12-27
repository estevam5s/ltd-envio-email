# 📋 Sistema de Debug de Email

## 🎯 Objetivo

Este sistema foi implementado para debugar problemas no envio de emails. Cada etapa do processo é registrada em detalhes.

## 🚀 Como Usar

### 1. Abra a página de logs
```
http://localhost:3000/logs-view
```

### 2. Vá para o site principal
```
http://localhost:3000
```

### 3. Tente enviar um email no formulário

### 4. Volte para a página de logs
Os logs atualizam automaticamente a cada 3 segundos!

## 📍 Endpoints Disponíveis

### GET `/api/logs`
Retorna todos os logs em JSON

```bash
curl http://localhost:3000/api/logs
```

### GET `/api/logs?action=clear`
Limpa todos os logs

```bash
curl "http://localhost:3000/api/logs?action=clear"
```

### GET `/api/debug-email`
Mostra status de configuração

```bash
curl http://localhost:3000/api/debug-email
```

## 📝 Arquivo de Logs

Os logs são salvos em:
```
./logs/email-debug.log.txt
```

Você pode ver o arquivo diretamente:
```bash
cat logs/email-debug.log.txt
```

## 🔍 O que procurar nos logs

### Sucesso ✅
```
[26/03/2026 14:30:45] ✅ EMAIL ENVIADO COM SUCESSO
  Dados: {
    "messageId": "<123456@gmail.com>",
    "to": "user@example.com"
  }
```

### Erro ❌
```
[26/03/2026 14:30:45] ❌ ERRO AO ENVIAR EMAIL
  Dados: {
    "error": "Invalid credentials",
    "to": "user@example.com"
  }
```

## 🛠️ Fluxo Completo

1. 🔄 INICIANDO PROCESSO DE INSCRIÇÃO NA WAITLIST
2. 📨 Email recebido do formulário
3. ✅ Email validado
4. 🔍 Verificando se email já existe
5. 💾 Tentando armazenar email localmente
6. ✅ Email armazenado com sucesso
7. 📊 Obtendo contagem da waitlist
8. 📧 Gerando template de email de boas-vindas
9. 📤 Chamando sendEmail()
10. 🔐 Testando conexão SMTP
11. ✅ EMAIL ENVIADO COM SUCESSO
12. 📧 Chamando sendNotification()
13. ✅ NOTIFICAÇÃO ENVIADA AO ADMIN COM SUCESSO
14. ✅ INSCRIÇÃO CONCLUÍDA COM SUCESSO

## ⚠️ Possíveis Erros

### "Variáveis de ambiente EMAIL_USER ou EMAIL_PASS não estão configuradas"
**Solução**: Verifique o arquivo `.env.local`

```
EMAIL_USER=seu-email@gmail.com
EMAIL_PASS=sua-app-password
```

### "Invalid credentials"
**Solução**: A senha do email pode estar incorreta. Para Gmail, use [App Password](https://support.google.com/accounts/answer/185833)

### "Connection timeout"
**Solução**: Verifique sua conexão com a internet

## 📊 Monitorando em Tempo Real

### Terminal 1: Rodando o servidor
```bash
npm run dev
```

### Terminal 2: Vendo logs em tempo real
```bash
tail -f logs/email-debug.log.txt
```

### Terminal 3: Enviando teste
```bash
curl -X POST http://localhost:3000/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"testEmail": "seu-email@gmail.com"}'
```

## 🎯 Dicas de Debug

1. **Limpe os logs antes de testar**
   - Clique em "🗑️ Limpar Logs" na página de debug

2. **Procure por ❌ no arquivo**
   ```bash
   grep "❌" logs/email-debug.log.txt
   ```

3. **Veja apenas os erros SMTP**
   ```bash
   grep -A5 "🔐 Testando conexão SMTP" logs/email-debug.log.txt
   ```

4. **Conte quantas tentativas foram feitas**
   ```bash
   grep "EMAIL ENVIADO" logs/email-debug.log.txt | wc -l
   ```

## 🔐 Segurança

⚠️ **IMPORTANTE**: Os logs contêm informações sensíveis como email e podem conter erros de autenticação.

- Não compartilhe o arquivo `logs/email-debug.log.txt` publicamente
- Delete os logs após resolver o problema
- Use `?action=clear` para limpar antes de compartilhar

