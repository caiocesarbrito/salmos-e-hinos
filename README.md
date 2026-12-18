# Salmos e Hinos

Consulta do hinário no celular: por número, título, trecho da letra, autor ou assunto. HTML e JavaScript puros, sem build.

Projeto pessoal. Fonte Atkinson Hyperlegible (licença livre em `fonts/LICENSE.txt`).

## Publicar no GitHub Pages

1. Envie estes arquivos para a raiz de um repositório.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, `main`, `/ (root)`.
3. Abra o endereço no celular uma vez com internet e use **Adicionar à Tela de Início**. Depois disso funciona offline.

## Rodar localmente

```bash
python3 -m http.server 8000
```

Abrir o `index.html` direto pelo arquivo não funciona, porque o navegador bloqueia o `fetch` do JSON.

## Dados

`hinos.json` é uma lista com um hino por linha:

| Campo | Conteúdo |
|---|---|
| `id` | `"186"`, `"coro-3"`, `"amem-4"` (também é o link: `#186`) |
| `num` | número no hinário (651 = coros, 652 = améns) |
| `titulo`, `secao`, `tema` | título e assunto |
| `blocos` | partes em ordem: `k` é o tipo (`estrofe`, `coro`, `parte`, `autor`, `obs`, `nota`, `img`), `l` são as linhas, `n` é o número da estrofe |

Ao mudar qualquer arquivo, aumente a versão de `CACHE` em `sw.js`. É isso que faz aparecer o aviso "Nova versão disponível" para quem já usa o site.

## Créditos e direitos autorais

As letras deste repositório **não são de autoria do mantenedor** e não estão cobertas por nenhuma licença de código aberto. Todos os direitos pertencem aos seus titulares.

- **Hinário:** *Salmos e Hinos com Músicas Sacras*, 5ª edição. © 1975 Igreja Evangélica Fluminense. Todos os direitos reservados. Site do hinário: <https://salmosehinos.com.br/>
- **Organização original:** Sarah Poulton Kalley e Robert Reid Kalley, com ampliação de João Gomes da Rocha, que transferiu os seus direitos de compilador à Igreja Evangélica Fluminense em 1947.
- **Letras:** autores, tradutores e adaptadores indicados em cada hino, como constam no hinário.
- **Fonte:** Atkinson Hyperlegible, © 2020 Braille Institute of America, Inc.

Projeto pessoal, gratuito e não oficial. Não tem vínculo com a Igreja Evangélica Fluminense nem com qualquer outra igreja ou editora, e não foi autorizado nem revisado por elas.

Se você é titular de algum direito e quer corrigir um crédito ou pedir a retirada de um conteúdo, [abra uma issue](https://github.com/caiocesarbrito/salmos-e-hinos/issues).
