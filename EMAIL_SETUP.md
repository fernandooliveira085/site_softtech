# Configuração do Sistema de Notificação por Email

## Visão Geral

O site Softtech inclui um sistema completo de notificação por email que:

- **Envia email de confirmação** para o cliente quando sua mensagem é recebida
- **Envia email de notificação** ao proprietário com os detalhes da mensagem
- **Envia notificação in-app** ao proprietário através do painel administrativo
- **Armazena mensagens** no banco de dados para referência futura

## Variáveis de Ambiente Necessárias

Para ativar o envio de emails, configure as seguintes variáveis de ambiente:

```env
# Email do proprietário para receber notificações
OWNER_EMAIL=seu-email@softtech.com.br

# Email de origem para envio de mensagens
EMAIL_FROM=contato@softtech.com.br

# Configurações SMTP
SMTP_HOST=smtp.seu-provedor.com
SMTP_PORT=587
SMTP_USER=seu-usuario@seu-provedor.com
SMTP_PASSWORD=sua-senha-ou-app-password
SMTP_SECURE=false  # true para porta 465, false para 587
```

## Opções de Provedores SMTP

### 1. Gmail (Recomendado para Desenvolvimento)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASSWORD=sua-app-password
SMTP_SECURE=false
```

**Passos:**
1. Ative a autenticação de dois fatores na sua conta Google
2. Gere uma "App Password" em https://myaccount.google.com/apppasswords
3. Use a senha gerada no campo `SMTP_PASSWORD`

### 2. Mailtrap (Recomendado para Testes)

```env
SMTP_HOST=live.smtp.mailtrap.io
SMTP_PORT=587
SMTP_USER=seu-usuario-mailtrap
SMTP_PASSWORD=sua-senha-mailtrap
SMTP_SECURE=false
```

**Passos:**
1. Crie uma conta em https://mailtrap.io
2. Acesse "Email Sending" → "Sending Domain"
3. Configure seu domínio
4. Copie as credenciais SMTP

### 3. SendGrid

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=SG.sua-chave-api
SMTP_SECURE=false
```

**Passos:**
1. Crie uma conta em https://sendgrid.com
2. Gere uma API Key em "Settings" → "API Keys"
3. Use `apikey` como usuário e a chave gerada como senha

### 4. Servidor SMTP Próprio

Se você tiver um servidor SMTP próprio:

```env
SMTP_HOST=seu-servidor.com
SMTP_PORT=587  # ou 465 para SSL
SMTP_USER=seu-usuario
SMTP_PASSWORD=sua-senha
SMTP_SECURE=true  # true para 465, false para 587
```

## Modo Desenvolvimento

Se nenhuma configuração SMTP for fornecida, o sistema funcionará em **modo desenvolvimento**:

- Os emails não serão realmente enviados
- As tentativas de envio serão registradas nos logs
- Útil para testes locais sem configurar um serviço de email

```
[Email] Failed to send customer confirmation: Error: connect ECONNREFUSED 127.0.0.1:1025
```

Esta mensagem é normal em desenvolvimento e não afeta a funcionalidade do formulário.

## Testando a Configuração

### 1. Via Dashboard Manus

Após configurar as variáveis de ambiente:

1. Acesse o painel de Secrets no Management UI
2. Verifique se todas as variáveis foram salvas corretamente
3. Reinicie o servidor de desenvolvimento

### 2. Via Formulário de Contato

1. Acesse a seção "Contato" do site
2. Preencha e envie o formulário
3. Verifique se recebeu os emails de confirmação e notificação

### 3. Testes Automatizados

Execute os testes para validar a integração:

```bash
pnpm test
```

Os testes incluem:
- Envio de email de confirmação ao cliente
- Envio de email de notificação ao proprietário
- Tratamento de erros e caracteres especiais
- Integração completa do fluxo

## Estrutura dos Emails

### Email de Confirmação ao Cliente

- Agradecimento pelo contato
- Confirmação do recebimento da mensagem
- Informações sobre próximos passos
- Link para o site da Softtech

### Email de Notificação ao Proprietário

- Nome e email do cliente
- Telefone (se fornecido)
- Assunto da mensagem
- Conteúdo completo da mensagem
- Instruções para responder

## Troubleshooting

### Erro: "connect ECONNREFUSED"

**Causa:** Servidor SMTP não está acessível

**Solução:**
- Verifique se as credenciais SMTP estão corretas
- Confirme que o firewall permite conexões na porta SMTP
- Teste a conexão usando ferramentas como Telnet

### Erro: "Authentication failed"

**Causa:** Credenciais SMTP inválidas

**Solução:**
- Verifique o usuário e senha
- Para Gmail, certifique-se de usar uma "App Password" e não a senha regular
- Regenere as credenciais no painel do provedor

### Emails não chegam na caixa de entrada

**Causa:** Emails podem estar sendo filtrados como spam

**Solução:**
- Verifique a pasta de spam/lixo
- Configure registros SPF, DKIM e DMARC no seu domínio
- Use um domínio verificado no provedor SMTP

## Segurança

- **Nunca** commit credenciais SMTP no repositório Git
- Use variáveis de ambiente ou arquivos `.env` locais
- Regenere chaves/senhas periodicamente
- Use "App Passwords" em vez de senhas principais (quando disponível)
- Considere usar um serviço transacional dedicado para produção

## Próximos Passos

1. **Configurar SMTP:** Escolha um provedor e configure as variáveis de ambiente
2. **Testar Envio:** Use o formulário de contato para testar
3. **Monitorar:** Verifique os logs para erros de envio
4. **Personalizar:** Edite os templates de email em `server/_core/email.ts`

## Referências

- [Nodemailer Documentation](https://nodemailer.com/)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)
- [Mailtrap Documentation](https://mailtrap.io/blog/nodemailer-gmail/)
- [SendGrid SMTP Documentation](https://docs.sendgrid.com/for-developers/sending-email/integrating-with-the-smtp-api)
