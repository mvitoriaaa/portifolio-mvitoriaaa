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

## Atualizar o conteúdo

Textos, projetos, experiências e links ficam em um só arquivo: [`src/app/data/portfolio.ts`](src/app/data/portfolio.ts).

Para um projeto aparecer em destaque, coloque a captura de tela (16:9) em `src/assets/projetos/` e preencha o campo `imagem`, com a cor de fundo. Sem imagem, ele entra na lista.

## Estrutura

| Caminho | O que tem |
| --- | --- |
| `src/app/data/` | Conteúdo do site |
| `src/app/components/` | Uma pasta por seção |
| `src/styles.scss` | Cores, fontes e estilos gerais |

Feito com Angular, TypeScript e SCSS. O Vercel publica a branch `main`.
