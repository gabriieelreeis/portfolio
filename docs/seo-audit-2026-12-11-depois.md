# Auditoria SEO / GEO / AEO: depois

**Data:** 11/12/2026 · **Modo:** Full Audit (skill `seo-geo-aeo`) · **Alvo:** build local
(`dist/portfolio/browser`), ainda não publicado; os `.html`, o `sitemap.xml` e o `robots.txt`
foram lidos direto dos arquivos. Relatório anterior: [`seo-audit-2026-12-11.md`](seo-audit-2026-12-11.md).

## Antes e depois

| Dimensão | Antes | Depois | Situação |
|---|---|---|---|
| SEO | 4/10 | **9/10** | Forte |
| GEO (IAs) | 3/10 | **8/10** | Forte |
| AEO (respostas) | 2/10 | **8/10** | Forte |
| **Total** | **9/30** | **25/30** | |

| Sinal (HTML sem JavaScript) | Antes | Depois |
|---|---|---|
| Páginas com conteúdo | 0 de 10 | 30 de 30 |
| Palavras na página inicial | 10 | 1.317 (pt), 1.317 (en), 1.351 (es) |
| Páginas de projeto, palavras | 10 | 281 a 571 |
| Idiomas com endereço próprio | 1 | 3 (`/`, `/en/`, `/es/`) |
| H1 por página | 0 | 1 |
| Imagens sem `alt` | não havia imagem no HTML | 0 |
| Título (caracteres) | 24 a 52, curtos nos projetos | 44 a 59, únicos |
| Descrição (caracteres) | 98 a 190 | 138 a 159, únicas |
| `hreflang` com `x-default` | não | sim, recíproco nas 30 páginas |
| Imagem de compartilhamento | 1 para o site todo | 30 (uma por página e idioma, 1200×630) |
| Tipos de JSON-LD | `Person` | `Person`, `WebSite`, `ProfilePage`, `FAQPage`, `WebPage`, `CreativeWork`, `SoftwareApplication`, `BreadcrumbList` |
| URLs no sitemap | 10 | 30, com os idiomas alternativos |
| `llms.txt` | não | sim |

**Nenhum item de prioridade crítica ou alta sobrando.**

## O que mudou

- **Pré-renderização (Angular SSG):** todas as rotas, nos 3 idiomas, viram HTML completo no
  build. A hospedagem continua estática no GitHub Pages. Sem JavaScript o conteúdo aparece e é
  visível (as animações só escondem algo quando há script).
- **Um endereço por idioma.** Quem chega de fora com navegador em inglês ou espanhol continua
  sendo levado ao seu idioma; os robôs não são redirecionados.
- **Títulos e descrições** próprios por página e idioma, com nome e palavras-chave.
- **Seção "Perguntas frequentes"** (6 perguntas), a primeira com o parágrafo citável sobre quem
  é o Gabriel, marcada como `FAQPage`.
- `canonical`, `hreflang`, Open Graph, Twitter Card e JSON-LD por página; sitemap, `robots.txt`
  e `llms.txt` gerados no build.
- O build **falha** se alguma página sair sem H1, `canonical`, JSON-LD ou imagem, ou com título
  repetido.
- Correção de um erro que já estava no ar: o link "Contato" do menu, a partir de um projeto,
  parava no meio da página.

## SEO — 9/10

| Item | O que foi visto | Situação |
|---|---|---|
| Conteúdo no HTML | Completo nas 30 páginas | Bom |
| Title e description | Únicos, dentro da faixa | Bom |
| H1 e hierarquia | Um H1; H2 e H3 em ordem | Bom |
| Canonical, `hreflang`, `lang` | Corretos em todas | Bom |
| Imagens | Todas com `alt` descritivo | Bom |
| Links internos | Menu, cartões de projeto, "próximo projeto" e troca de idioma são links reais | Bom |
| Open Graph / Twitter Card | Por página | Bom |
| Sitemap e `robots.txt` | Válidos | Bom |
| Quantidade de texto | 4 páginas de projeto têm menos de 350 palavras | Atenção (baixa) |
| Domínio | Subdomínio `github.io`, compartilhado | Atenção (média) |

## GEO — 8/10

| Item | O que foi visto | Situação |
|---|---|---|
| Rastreável sem JavaScript | Sim | Bom |
| Entidade clara | "Gabriel Reis" consistente; `Person` com cidade, tecnologias e perfis (`sameAs`) | Bom |
| Parágrafo citável | Quem é, onde, o que faz e com quais tecnologias | Bom |
| Fatos específicos | Problema, solução, desafios e tecnologias de cada projeto | Bom |
| `robots.txt` para robôs de IA | Nada bloqueado | Bom |
| Provas externas | Sem depoimentos, menções ou números de clientes | Atenção (média) |
| Datas | Nem todo projeto tem ano | Atenção (baixa) |

## AEO — 8/10

| Item | O que foi visto | Situação |
|---|---|---|
| Perguntas como subtítulo, com resposta direta | 6, nos 3 idiomas | Bom |
| `FAQPage` | Sim | Bom |
| Frase de definição | "Gabriel Reis é um desenvolvedor full stack freelancer…" | Bom |
| Listas e passos | Processo de trabalho e instalação da extensão no HTML | Bom |
| Dados locais | Belo Horizonte, MG | Bom |
| Resultados em destaque | Dependem de indexação e autoridade, que levam tempo | Atenção (baixa) |

## Velocidade (Lighthouse, celular, build local)

Acessibilidade, boas práticas e SEO: **100 em todas as páginas medidas**, em todas as medições.

| Página | Desempenho com a máquina livre | LCP | LCP antes |
|---|---|---|---|
| `/` | 93, 96, 91 | 1,4 a 1,9 s | 2,2 s |
| `/trabalhos/diario-de-obra` | 97, 100, 100 | 0,8 a 1,7 s | 2,6 s |
| `/trabalhos/yt-essentials` | 96 | 0,8 s | |
| `/trabalhos/mei-facil` | 94 | 1,8 s | |

A nota de desempenho oscila com a carga deste computador (outros programas rodando): em janelas
carregadas ela cai para 63 a 80 **também no site publicado hoje**, medido alternadamente no mesmo
servidor (publicado 63–64 e novo 64–68 na pior janela; publicado 92, 74, 78 e novo 96, 79, 91 em
outra). Depois de publicar, vale conferir no [PageSpeed Insights](https://pagespeed.web.dev).

## Prioridades que restam

| Prioridade | O que fazer | Quem | Esforço |
|---|---|---|---|
| Média (depois de publicar) | Cadastrar no Google Search Console e no Bing Webmaster Tools e enviar o `sitemap.xml` | Reis (conta dele) | Baixo |
| Média | Colocar o endereço do site no LinkedIn, GitHub, Behance e Instagram (no 99Freelas **não**: os termos proíbem) | Reis | Baixo |
| Média | Comprar `gabrielreis.dev.br` (a troca é uma linha em `src/environments/site.json`) | Reis | Baixo |
| Média | Depoimentos de clientes, só se forem reais e autorizados | Reis | Médio |
| Baixa | Mais detalhes nos projetos com pouco texto e o ano de cada um | Reis + dev | Baixo |
| Baixa | Quem chega pela raiz com navegador em inglês ou espanhol passa por um redirecionamento (uma ida a mais ao servidor) | aceito | |

Nada disso garante posição no Google ou no Bing: aumenta as chances de ser encontrado e citado.

## Textos novos para o Reis conferir

- A seção "Perguntas frequentes" (pt, en, es) e os títulos e descrições de busca.
- **Next.js** e **freelancer** passaram a ser citados, porque vieram no pedido; Next.js não
  aparecia no site antes.
