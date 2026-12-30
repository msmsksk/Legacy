# The Legacy of the World

## Rodar
1. `npm install`
2. `cp .env.example .env.local` e preencha
3. Coloque a ROM em `private/rom/legacy.sfc`
4. `npm run dev` e abra http://localhost:3000

## Discord Developer Portal
1. Em https://discord.com/developers/applications, clique em **New Application**.
2. Em **OAuth2**, copie o Client ID e o Client Secret para o `.env.local`.
3. Em **OAuth2 > Redirects**, adicione:
   - `http://localhost:3000/api/auth/callback/discord`
   - `https://seudominio.com/api/auth/callback/discord`
4. Para seu ID: no Discord, ative o Modo Desenvolvedor (Configurações > Avançado) e use "Copiar ID".

### Verificação por cargo (opcional)
1. Na aba **Bot**, gere o token (`DISCORD_BOT_TOKEN`).
2. Convide o bot: **OAuth2 > URL Generator**, escopo `bot`.
3. Copie o ID do servidor (`DISCORD_GUILD_ID`) e do cargo (`ALLOWED_ROLE_ID`).

## Publicação
- Defina as variáveis no painel da hospedagem e use `NEXTAUTH_URL` com o domínio real.
- A ROM está no `.gitignore`. Se o deploy for via Git, use um repositório **privado** e remova as linhas `private/rom/*` do `.gitignore`.
