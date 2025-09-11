# PsicoBank - Case Técnico

## Requisitos

- Node 20+ e npm 10+ (opcional se usar Docker)
- Docker 24+ e Docker Compose 2+

## Rodando localmente (sem Docker)

1. Instale as dependências:
   ```bash
   npm ci
   ```
2. Inicie o ambiente de desenvolvimento (Vite):

   ```bash
   npm run dev
   ```

   - App em: http://localhost:5173

3. Build & Preview (estático):
   ```bash
   npm run build
   npm run preview
   ```
   - Preview em: http://localhost:4173

## Rodando com Docker

### Desenvolvimento (hot reload)

```bash
docker compose up web
```

- App em: http://localhost:5173

### Preview (build + server estático)

```bash
docker compose up preview --build
```

- Preview em: http://localhost:4173

## Solução de problemas

- Porta em uso: altere o mapeamento em `docker-compose.yml` ou use outra porta no Vite (`npm run dev -- --port 5175`).
- Caso o Quill gere warnings no modo estrito do React durante o desenvolvimento, o projeto está configurado para não usar `StrictMode` em `src/main.tsx`. Se desejar manter `StrictMode`, considere atualizar o editor ou aceitar os warnings no ambiente dev.

## Scripts úteis

- `npm run lint` — executa ESLint
- `npm run build` — build de produção
- `npm run preview` — servidor local estático

---

Qualquer dúvida, ver `src/` e os componentes em `features/psicobank` para referência de implementação e padrões de estilo.
