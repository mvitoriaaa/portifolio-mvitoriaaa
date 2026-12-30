# Portfólio de Maria Aparecida

Site pessoal com meus projetos, experiência e contato.

**No ar:** [portifolio-arkill.vercel.app](https://portifolio-arkill.vercel.app)

## Rodar localmente

Precisa do Node.js 22 ou mais recente.

```bash
npm install
npm start
```

Abra `http://localhost:4200`. Para gerar a versão de produção, use `npm run build`.

### API de contato

O formulário de contato usa uma API em Spring Boot, na pasta `backend/`. Precisa do Java 21 e do Maven.

```bash
cd backend
mvn spring-boot:run
```

Rode `mvn test` para os testes. Sem configuração, as mensagens ficam em um banco em memória e se apagam ao parar a API.

| Variável | Uso |
| --- | --- |
| `DATABASE_URL`, `DATABASE_USER`, `DATABASE_PASSWORD` | Banco PostgreSQL (`jdbc:postgresql://...`) |
| `ORIGENS_PERMITIDAS` | Endereço do site que pode enviar mensagens |
| `CHAVE_ADMIN` | Chave para ler as mensagens em `GET /api/mensagens`, no cabeçalho `X-Chave-Admin` |
| `LIMITE_POR_HORA` | Máximo de mensagens por hora (padrão: 20) |

O Vercel publica só o site. Depois de hospedar a API em outro serviço, coloque o endereço dela em [`src/app/data/api.ts`](src/app/data/api.ts); até lá, o formulário não aparece no site publicado.

## Atualizar o conteúdo

Textos, projetos, experiências e links ficam em um só arquivo: [`src/app/data/portfolio.ts`](src/app/data/portfolio.ts).

Para um projeto aparecer em destaque, coloque a captura de tela (16:9) em `src/assets/projetos/` e preencha o campo `imagem`, com a cor de fundo. Sem imagem, ele entra na lista.

## Estrutura

| Caminho | O que tem |
| --- | --- |
| `src/app/data/` | Conteúdo do site |
| `src/app/components/` | Uma pasta por seção |
| `backend/` | API de contato em Spring Boot |
| `src/styles.scss` | Cores, fontes e estilos gerais |

Feito com Angular, TypeScript, SCSS e Spring Boot. O Vercel publica a branch `main`.
