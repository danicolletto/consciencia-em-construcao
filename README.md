# Consciência em Construção

365 citações filosóficas reais, uma para cada dia do ano, com fonte, reflexão e pergunta.

## Arquivos
- `index.html`: o app (visual e funcionamento)
- `q0.js` a `q6.js`: as citações, separadas por época
- `e1.js` a `e8.js`: as reflexões aprofundadas (Contexto, O que significa, No dia a dia), ligadas a cada citação pelo número da sua posição (0 a 364)

## Publicar no GitHub Pages
1. Envie todos os arquivos (21 ao todo) para a raiz do repositório.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em 1 a 2 minutos o app estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar como app
Com o site aberto no Chrome (pelo link do GitHub Pages), clique no ícone de instalar na barra de endereço, ou em ⋮ → Transmitir, salvar e compartilhar → Instalar página como app. No celular Android: ⋮ → Adicionar à tela inicial. No iPhone (Safari): Compartilhar → Adicionar à Tela de Início.

Se editar as citações, troque `consciencia-v1` por `consciencia-v2` no `sw.js` para os aparelhos baixarem a versão nova.

## Editar ou acrescentar citações
Cada citação é uma linha neste formato, dentro de um dos arquivos `q*.js`:

```
["Autor","Citação","Obra e passagem","temas","Reflexão","Pergunta"],
```

Temas possíveis (separados por espaço): `auto` (autoconhecimento), `crit` (pensamento crítico), `lib` (liberdade), `frat` (fraternidade).
