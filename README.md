# MateQuest — Matemática 8º ano

Apostila interativa + exercícios + simulados. Site estático (HTML, CSS e JS puros), sem build.

## Conteúdo
- Cap. 10 — Equações e Inequações (1º grau, problemas, inequações, sistemas por substituição e adição, 2º grau) — 26 questões
- Cap. 11 — Formas Circulares (elementos, comprimento, π, área, coroa, setor, ângulos, posições) — 26 questões
- Cap. 12 — Proporção (razão, escala, proporção, grandezas, regra de três simples e composta, porcentagem) — 26 questões
- Desafio Final — 50 questões misturadas (inclui estilo ENEM)
- Simulados sorteados (10 questões por capítulo, 20 no geral) com cronômetro e correção

## Estrutura
```
index.html
css/style.css
js/app.js            # telas, rotas, animações, simulados
js/data/cap10.js     # explicações + questões
js/data/cap11.js
js/data/cap12.js
js/data/final.js     # 50 questões do Desafio Final
```

## Rodar localmente
```
python3 -m http.server 8000
# abra http://localhost:8000
```

## Deploy na Vercel
1. Suba a pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Framework Preset: **Other**. Build Command: vazio. Output Directory: vazio (raiz).
4. Deploy. (Ou, pela CLI: `npx vercel` dentro da pasta.)

## Adicionar questões
Em `js/data/capXX.js`, adicione no array `questions`:
```js
{ id: 'c10-27', n: 'Médio', q: 'Enunciado', c: 'resposta certa', w: ['errada 1', 'errada 2', 'errada 3'], e: 'explicação' }
```
A resposta certa sempre vai em `c` — as alternativas são embaralhadas na tela.
Para aparecer dentro de uma aula, coloque o `id` no `quiz` da seção desejada.
Níveis aceitos: `Fácil`, `Médio`, `Difícil`, `Estilo ENEM`.
O progresso do aluno (XP, questões resolvidas, histórico de simulados) fica salvo no navegador (localStorage).
