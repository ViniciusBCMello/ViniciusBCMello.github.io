# Site do portfólio

Site estático de uma página para o GitHub Pages: HTML, CSS e JavaScript, sem build. A única dependência externa
é o carregamento das fontes (Google Fonts) e dos ícones (Iconify).

## Estrutura da página
1. **Início**: nome, papel, uma frase e o mapa de linhas. Cada área é uma linha colorida e cada projeto é uma
   estação clicável que leva ao projeto. Abaixo, três números de prova.
2. **Sobre**: texto e fatos rápidos (hoje, formação, idiomas).
3. **Habilidades**: um grupo por linha, com o contexto de uso, as ferramentas e os projetos onde aparecem.
4. **Projetos**: lista no trilho, com filtro por linha. Cada projeto tem status, problema, números, stack e
   links para código, relatório e site.
5. **Contato**: e-mail, LinkedIn e GitHub.

## Arquivos
| Arquivo | O que tem |
|---|---|
| `conteudo.js` | **Todo o texto**: perfil, linhas (cor, habilidades) e projetos. É o arquivo do dia a dia. |
| `index.html` | Estrutura da página. |
| `estilo.css` | Cores, tipografia e layout. Os tokens ficam no topo, em `:root`. |
| `app.js` | Monta a página e o mapa a partir de `conteudo.js`. |
| `img/` | Capas geradas na versão anterior. Não estão em uso; servem para uma página de projeto futura. |

## Como adicionar um projeto
Copie um objeto de `PROJETOS` em `conteudo.js` e ajuste:
- `id`: único, sem espaços. Vira o endereço `#p-<id>` e a estação no mapa.
- `linha`: `automacao`, `bi`, `dev` ou `ia`. A ordem dentro de cada linha é a ordem das estações.
- `status`: `producao`, `encerrado`, `andamento` ou `preparando`. Em preparação, a estação fica tracejada.
- `evidencias`: cada número leva um `tipo`:
  - `medido`: tirado de log ou sistema em produção. Aparece com marca-texto amarelo.
  - `estimado`: calculado com premissas declaradas. Aparece com sublinhado tracejado.
  - `codigo`: fato verificável no repositório, como a quantidade de testes.
- `links`: cada um com `tipo` igual a `codigo`, `relatorio` ou `site`. Com `url: null`, o link aparece como "em breve".

O mapa comporta até 6 estações por linha sem apertar.

Para ícones das habilidades, use o nome de um ícone do [Iconify](https://icon-sets.iconify.design/)
(por exemplo, `simple-icons:python` ou `mdi:database-outline`).

## Ver localmente
```powershell
python -m http.server 8765 --directory site
```
Depois, abra http://localhost:8765.

## Publicar no GitHub Pages
Crie o repositório `ViniciusBCMello.github.io`, envie o conteúdo desta pasta para a raiz e ative o Pages
(Settings → Pages → branch `main`, pasta `/`).

## Antes de publicar
- Rode a varredura de nomes e segredos. Nenhum nome de empresa, cliente ou sistema interno pode aparecer.
- Telefone e endereço não entram no site.
- Projetos de clientes só entram com a autorização do cliente.
