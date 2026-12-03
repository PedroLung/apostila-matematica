/* Capítulo 10 — Equações e Inequações
 * Formato das questões:
 *  id: identificador único | n: nível | q: enunciado (aceita HTML)
 *  c: alternativa correta  | w: alternativas erradas | e: explicação (aceita HTML)
 * As alternativas são embaralhadas automaticamente na tela.
 */
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'cap10',
  num: 10,
  title: 'Equações e Inequações',
  icon: '⚖️',
  color: '#5B4BDB',
  description: 'Equações do 1º grau, problemas, inequações, sistemas (substituição e adição) e equações do 2º grau.',

  lessons: [
    {
      title: 'Equação do 1º grau',
      sections: [
        {
          html: `
<h2>O que é uma equação?</h2>
<p>Uma <b>equação</b> é uma igualdade (tem o sinal <b>=</b>) em que existe um valor desconhecido. Esse valor se chama <b>incógnita</b> e costuma ser representado por uma letra, quase sempre <b>x</b>.</p>
<p>Pense numa <b>balança de dois pratos equilibrada</b>: o lado esquerdo "pesa" o mesmo que o lado direito. Se você colocar ou tirar a <b>mesma coisa dos dois lados</b>, ela continua equilibrada. Resolver uma equação é descobrir o valor de x que mantém a balança equilibrada.</p>
<div class="formula">x + 3 = 10 &nbsp;→&nbsp; x = 7 <small>(porque 7 + 3 = 10)</small></div>
<h3>Equação do 1º grau</h3>
<p>É a equação em que o x aparece com expoente 1 (não tem x², x³...). Ela pode ser escrita no formato <b>ax + b = c</b>, com a ≠ 0.</p>
<h3>Como resolver: operações inversas</h3>
<p>Nosso objetivo é <b>deixar o x sozinho</b> de um lado. Para "tirar" um número de perto do x, fazemos a operação inversa nos dois lados:</p>
<table class="tbl"><thead><tr><th>Se o número está...</th><th>...ele passa para o outro lado</th></tr></thead>
<tbody><tr><td>somando (+)</td><td>subtraindo (−)</td></tr><tr><td>subtraindo (−)</td><td>somando (+)</td></tr><tr><td>multiplicando (×)</td><td>dividindo (÷)</td></tr><tr><td>dividindo (÷)</td><td>multiplicando (×)</td></tr></tbody></table>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><b>2x + 7 = 19</b></p>
<ol><li>O 7 está somando → passa subtraindo: 2x = 19 − 7 → <b>2x = 12</b></li>
<li>O 2 está multiplicando o x → passa dividindo: x = 12 ÷ 2 → <b>x = 6</b></li></ol>
<p>✅ Conferindo: 2 · 6 + 7 = 12 + 7 = 19. Certo!</p></div>
<div class="box box-tip"><div class="box-title">Dica de ouro</div><p>Sempre confira a resposta substituindo o valor de x na equação original. Se os dois lados derem o mesmo número, você acertou.</p></div>`,
          quiz: ['c10-01']
        },
        {
          html: `
<h2>Equações com parênteses, x dos dois lados e frações</h2>
<h3>1) Parênteses: use a distributiva</h3>
<p>Multiplique o número de fora por <b>cada</b> termo de dentro: 3(x − 2) = 3x − 6.</p>
<h3>2) x dos dois lados</h3>
<p>Junte todos os termos com x de um lado e os números do outro (lembrando de trocar o sinal ao "passar").</p>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><b>4(x + 1) = 2x + 10</b></p>
<ol><li>Distributiva: 4x + 4 = 2x + 10</li>
<li>x para a esquerda, números para a direita: 4x − 2x = 10 − 4</li>
<li>2x = 6 → <b>x = 3</b></li></ol></div>
<h3>3) Frações: tire o MMC</h3>
<p>Quando há denominadores, multiplique tudo pelo <b>MMC</b> deles para "sumir" com as frações.</p>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><b>x/2 + x/4 = 9</b></p>
<ol><li>MMC(2, 4) = 4. Multiplicando tudo por 4: 2x + x = 36</li>
<li>3x = 36 → <b>x = 12</b></li></ol></div>
<div class="box box-warn"><div class="box-title">Atenção ao sinal de menos!</div><p>−2(x − 3) = −2x <b>+</b> 6. Menos vezes menos dá mais.</p></div>`,
          quiz: ['c10-02', 'c10-03', 'c10-04', 'c10-05']
        }
      ]
    },
    {
      title: 'Resolvendo problemas com equações',
      sections: [
        {
          html: `
<h2>Traduzindo o português para a matemática</h2>
<p>Muitos problemas viram equações. O segredo é <b>traduzir</b> as frases:</p>
<table class="tbl"><thead><tr><th>Frase</th><th>Matemática</th></tr></thead><tbody>
<tr><td>um número</td><td>x</td></tr>
<tr><td>o dobro de um número</td><td>2x</td></tr>
<tr><td>o triplo de um número</td><td>3x</td></tr>
<tr><td>a metade de um número</td><td>x/2</td></tr>
<tr><td>a terça parte de um número</td><td>x/3</td></tr>
<tr><td>um número aumentado de 5</td><td>x + 5</td></tr>
<tr><td>a diferença entre um número e 4</td><td>x − 4</td></tr>
<tr><td>três números consecutivos</td><td>x, x + 1, x + 2</td></tr></tbody></table>
<h3>Passo a passo</h3>
<ol class="steps"><li><b>Leia</b> o problema com calma (duas vezes, se precisar).</li>
<li><b>Escolha</b> quem vai ser o x (geralmente o que a pergunta pede).</li>
<li><b>Monte</b> a equação.</li>
<li><b>Resolva</b>.</li>
<li><b>Confira</b> e responda exatamente o que foi perguntado.</li></ol>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><i>"A idade de Lia somada ao dobro da idade dela dá 42 anos. Qual a idade de Lia?"</i></p>
<p>Idade de Lia = x → x + 2x = 42 → 3x = 42 → <b>x = 14 anos</b>.</p></div>`,
          quiz: ['c10-06', 'c10-07', 'c10-08', 'c10-09']
        }
      ]
    },
    {
      title: 'Inequações do 1º grau',
      sections: [
        {
          html: `
<h2>O que é uma inequação?</h2>
<p>É parecida com a equação, mas em vez do <b>=</b> usamos sinais de <b>desigualdade</b>:</p>
<table class="tbl"><tbody>
<tr><td><b>&gt;</b></td><td>maior que</td></tr>
<tr><td><b>&lt;</b></td><td>menor que</td></tr>
<tr><td><b>≥</b></td><td>maior ou igual a</td></tr>
<tr><td><b>≤</b></td><td>menor ou igual a</td></tr></tbody></table>
<p>A resposta de uma inequação não é um único número, e sim um <b>conjunto de números</b>. Exemplo: x &gt; 3 significa "qualquer número maior que 3".</p>
<h3>Como resolver</h3>
<p>Igualzinho à equação, com <b>uma regra especial</b>:</p>
<div class="box box-warn"><div class="box-title">Regra de ouro das inequações</div>
<p>Se você <b>multiplicar ou dividir os dois lados por um número negativo</b>, o sinal da desigualdade <b>vira</b> (&gt; vira &lt;, ≤ vira ≥).</p></div>
<div class="box box-ex"><div class="box-title">Exemplo 1</div>
<p><b>3x − 1 ≤ 11</b> → 3x ≤ 12 → <b>x ≤ 4</b></p></div>
<div class="box box-ex"><div class="box-title">Exemplo 2 (com número negativo)</div>
<p><b>−2x &gt; 8</b> → dividindo por −2, o sinal vira → <b>x &lt; −4</b></p>
<p>✅ Conferindo com x = −5: −2 · (−5) = 10, e 10 &gt; 8. Certo!</p></div>
<div class="box box-tip"><div class="box-title">Problemas do dia a dia</div><p>Palavras como "no máximo", "no mínimo", "pelo menos", "mais barato que" indicam inequações. Se a resposta precisa ser um número inteiro (pessoas, ônibus...), arredonde com bom senso!</p></div>`,
          quiz: ['c10-10', 'c10-11', 'c10-12', 'c10-13', 'c10-26']
        }
      ]
    },
    {
      title: 'Sistemas de equações (x e y)',
      sections: [
        {
          html: `
<h2>O que é um sistema de equações?</h2>
<p>É quando temos <b>duas incógnitas</b> (x e y) e <b>duas equações</b> que precisam ser verdadeiras <b>ao mesmo tempo</b>. A solução é um <b>par</b> de valores (x, y).</p>
<div class="formula">{ x + y = 10 &nbsp;&nbsp; e &nbsp;&nbsp; x − y = 4 } &nbsp;→&nbsp; x = 7 e y = 3</div>
<h2>Método da substituição</h2>
<ol class="steps"><li><b>Isole</b> uma letra em uma das equações (escolha a mais fácil).</li>
<li><b>Substitua</b> essa expressão na outra equação.</li>
<li><b>Resolva</b> a equação que sobrou (agora só tem uma letra).</li>
<li><b>Volte</b> e descubra o valor da outra letra.</li></ol>
<div class="box box-ex"><div class="box-title">Exemplo 1</div>
<p>{ y = x + 2 &nbsp; e &nbsp; 2x + y = 11 }</p>
<ol><li>O y já está isolado: y = x + 2</li>
<li>Substituindo na 2ª: 2x + (x + 2) = 11</li>
<li>3x + 2 = 11 → 3x = 9 → <b>x = 3</b></li>
<li>y = 3 + 2 → <b>y = 5</b></li></ol></div>
<div class="box box-ex"><div class="box-title">Exemplo 2</div>
<p>{ x + 2y = 8 &nbsp; e &nbsp; 3x − y = 3 }</p>
<ol><li>Isolando x na 1ª: x = 8 − 2y</li>
<li>Substituindo na 2ª: 3(8 − 2y) − y = 3</li>
<li>24 − 6y − y = 3 → −7y = −21 → <b>y = 3</b></li>
<li>x = 8 − 2 · 3 → <b>x = 2</b></li></ol></div>`,
          quiz: ['c10-14', 'c10-15', 'c10-16']
        },
        {
          html: `
<h2>Método da adição</h2>
<p>Quando uma das letras aparece com <b>números opostos</b> nas duas equações (como +y e −y), basta <b>somar as equações</b> e essa letra some!</p>
<div class="box box-ex"><div class="box-title">Exemplo 1</div>
<p>{ x + y = 9 &nbsp; e &nbsp; x − y = 3 }</p>
<p>Somando: (x + x) + (y − y) = 9 + 3 → 2x = 12 → <b>x = 6</b>. Depois: 6 + y = 9 → <b>y = 3</b>.</p></div>
<p>Se não houver opostos, <b>multiplique uma equação</b> por um número que crie os opostos.</p>
<div class="box box-ex"><div class="box-title">Exemplo 2</div>
<p>{ 2x + y = 7 &nbsp; e &nbsp; x + y = 5 }</p>
<p>Multiplicando a 2ª por −1: −x − y = −5. Somando com a 1ª: x = 2. Então 2 + y = 5 → <b>y = 3</b>.</p></div>
<h3>Problemas com sistemas</h3>
<p>Use quando o problema fala de <b>duas coisas desconhecidas</b> (carros e motos, inteiras e meias, galinhas e coelhos...). Monte uma equação para a <b>quantidade</b> e outra para o <b>valor</b> (rodas, preço, patas...).</p>
<div class="box box-tip"><div class="box-title">Qual método usar?</div><p>Letra já isolada ou fácil de isolar → <b>substituição</b>. Letras com números opostos ou iguais → <b>adição</b>. Os dois métodos sempre dão a mesma resposta!</p></div>`,
          quiz: ['c10-17', 'c10-18']
        }
      ]
    },
    {
      title: 'Equação do 2º grau',
      sections: [
        {
          html: `
<h2>O que é uma equação do 2º grau?</h2>
<p>É a equação em que o maior expoente do x é <b>2</b>. Formato geral:</p>
<div class="formula">ax² + bx + c = 0 &nbsp;<small>(com a ≠ 0)</small></div>
<p>Os números <b>a</b>, <b>b</b> e <b>c</b> são os <b>coeficientes</b>. Exemplo: em 2x² − 3x + 1 = 0, temos a = 2, b = −3 e c = 1. Uma equação do 2º grau pode ter <b>até duas</b> soluções (chamadas <b>raízes</b>).</p>
<h3>Equações incompletas</h3>
<p><b>Caso 1 — sem o b (b = 0):</b> isole o x² e tire a raiz quadrada. <b>Não esqueça do ±</b>!</p>
<div class="box box-ex"><div class="box-title">Exemplo</div><p><b>2x² − 50 = 0</b> → 2x² = 50 → x² = 25 → x = ±5 → <b>x = 5 ou x = −5</b></p></div>
<p><b>Caso 2 — sem o c (c = 0):</b> coloque o x em evidência. Se um produto dá zero, um dos fatores é zero.</p>
<div class="box box-ex"><div class="box-title">Exemplo</div><p><b>x² − 4x = 0</b> → x(x − 4) = 0 → <b>x = 0 ou x = 4</b></p></div>
<div class="box box-warn"><div class="box-title">Erro comum</div><p>Em x² = 25, a resposta não é só 5! (−5)² também dá 25.</p></div>`,
          quiz: ['c10-19', 'c10-20']
        },
        {
          html: `
<h2>Fórmula de Bhaskara (equação completa)</h2>
<p>Para resolver qualquer equação ax² + bx + c = 0, siga dois passos:</p>
<div class="formula">1º) Δ = b² − 4·a·c</div>
<div class="formula">2º) x = (−b ± √Δ) / 2a</div>
<p>O <b>Δ (delta)</b>, chamado discriminante, diz quantas raízes existem:</p>
<table class="tbl"><tbody>
<tr><td>Δ &gt; 0</td><td>duas raízes reais diferentes</td></tr>
<tr><td>Δ = 0</td><td>duas raízes iguais (uma só raiz, "raiz dupla")</td></tr>
<tr><td>Δ &lt; 0</td><td>nenhuma raiz real</td></tr></tbody></table>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><b>x² − 6x + 8 = 0</b> → a = 1, b = −6, c = 8</p>
<ol><li>Δ = (−6)² − 4·1·8 = 36 − 32 = 4</li>
<li>x = (6 ± √4) / 2 = (6 ± 2) / 2</li>
<li>x' = 8/2 = <b>4</b> &nbsp;e&nbsp; x'' = 4/2 = <b>2</b></li></ol></div>
<div class="box box-tip"><div class="box-title">Atalho: soma e produto</div><p>Soma das raízes = <b>−b/a</b> e produto das raízes = <b>c/a</b>. No exemplo: soma = 6 e produto = 8 → os números são 2 e 4. Ótimo para conferir!</p></div>`,
          quiz: ['c10-21', 'c10-22', 'c10-23', 'c10-24', 'c10-25']
        }
      ]
    }
  ],

  questions: [
    { id: 'c10-01', n: 'Fácil', q: `Resolva a equação: <b>3x + 5 = 20</b>`, c: 'x = 5', w: ['x = 15', 'x = 25/3', 'x = 7'],
      e: `3x = 20 − 5 → 3x = 15 → x = 15 ÷ 3 = <b>5</b>.<br>Conferindo: 3·5 + 5 = 20 ✅` },
    { id: 'c10-02', n: 'Fácil', q: `Resolva: <b>2(x − 3) = x + 4</b>`, c: 'x = 10', w: ['x = 7', 'x = 1', 'x = −2'],
      e: `Distributiva: 2x − 6 = x + 4 → 2x − x = 4 + 6 → <b>x = 10</b>.` },
    { id: 'c10-03', n: 'Fácil', q: `Resolva: <b>5x − 7 = 2x + 11</b>`, c: 'x = 6', w: ['x = 4', 'x = 3', 'x = 18/7'],
      e: `5x − 2x = 11 + 7 → 3x = 18 → <b>x = 6</b>.` },
    { id: 'c10-04', n: 'Fácil', q: `Resolva: <b>x/3 + 2 = 6</b>`, c: 'x = 12', w: ['x = 4', 'x = 24', 'x = 6'],
      e: `x/3 = 6 − 2 → x/3 = 4 → x = 4 · 3 = <b>12</b>.` },
    { id: 'c10-05', n: 'Médio', q: `Resolva: <b>(x + 1)/2 = (x − 2)/3</b>`, c: 'x = −7', w: ['x = 7', 'x = −1', 'x = 5'],
      e: `Multiplicando em cruz: 3(x + 1) = 2(x − 2) → 3x + 3 = 2x − 4 → x = −4 − 3 = <b>−7</b>.<br>Conferindo: (−6)/2 = −3 e (−9)/3 = −3 ✅` },
    { id: 'c10-06', n: 'Fácil', q: `O triplo de um número somado a 8 é igual a 35. Que número é esse?`, c: '9', w: ['27', '11', '43/3'],
      e: `3x + 8 = 35 → 3x = 27 → <b>x = 9</b>.` },
    { id: 'c10-07', n: 'Médio', q: `Um pai tem o triplo da idade do filho. Juntos, eles têm 48 anos. Qual é a idade do filho?`, c: '12 anos', w: ['16 anos', '36 anos', '24 anos'],
      e: `Filho = x, pai = 3x → x + 3x = 48 → 4x = 48 → <b>x = 12</b>. (O pai tem 36.)` },
    { id: 'c10-08', n: 'Médio', q: `O comprimento de um retângulo é o dobro da largura, e o perímetro é 54 cm. Qual é o comprimento?`, c: '18 cm', w: ['9 cm', '27 cm', '12 cm'],
      e: `Largura = x, comprimento = 2x. Perímetro = 2·(2x + x) = 6x = 54 → x = 9. Comprimento = 2·9 = <b>18 cm</b>.` },
    { id: 'c10-09', n: 'Médio', q: `A soma de três números inteiros consecutivos é 72. Qual é o maior deles?`, c: '25', w: ['24', '23', '26'],
      e: `x + (x + 1) + (x + 2) = 72 → 3x + 3 = 72 → 3x = 69 → x = 23. Os números são 23, 24 e 25. O maior é <b>25</b>.` },
    { id: 'c10-10', n: 'Fácil', q: `Qual é a solução da inequação <b>2x − 4 &gt; 6</b>?`, c: 'x > 5', w: ['x < 5', 'x > 1', 'x ≥ 5'],
      e: `2x &gt; 6 + 4 → 2x &gt; 10 → <b>x &gt; 5</b>. Como o sinal é "&gt;" (e não "≥"), o 5 não faz parte da resposta.` },
    { id: 'c10-11', n: 'Médio', q: `Resolva a inequação <b>−3x + 2 ≤ 11</b>.`, c: 'x ≥ −3', w: ['x ≤ −3', 'x ≥ 3', 'x ≤ 3'],
      e: `−3x ≤ 9. Dividindo por −3 (negativo!), o sinal <b>vira</b>: <b>x ≥ −3</b>.` },
    { id: 'c10-12', n: 'Médio', q: `Qual é o <b>menor número inteiro</b> que satisfaz 4x − 1 &gt; 2x + 6?`, c: '4', w: ['3', '5', '7'],
      e: `4x − 2x &gt; 6 + 1 → 2x &gt; 7 → x &gt; 3,5. O menor inteiro maior que 3,5 é <b>4</b>.` },
    { id: 'c10-13', n: 'Estilo ENEM', q: `Uma operadora oferece dois planos de celular:<br>• Plano A: R$ 20,00 fixos + R$ 0,40 por minuto;<br>• Plano B: R$ 36,00 fixos + R$ 0,20 por minuto.<br>Para quantos minutos mensais o Plano A é mais barato que o B?`,
      c: 'Para menos de 80 minutos', w: ['Para mais de 80 minutos', 'Para menos de 40 minutos', 'Os dois planos sempre custam o mesmo'],
      e: `A mais barato: 20 + 0,40x &lt; 36 + 0,20x → 0,20x &lt; 16 → x &lt; 80. Então o Plano A compensa para <b>menos de 80 minutos</b>.` },
    { id: 'c10-14', n: 'Fácil', q: `Resolva o sistema: <b>x + y = 10</b> e <b>x − y = 4</b>`, c: 'x = 7 e y = 3', w: ['x = 6 e y = 4', 'x = 3 e y = 7', 'x = 8 e y = 2'],
      e: `Pela adição: 2x = 14 → x = 7. Então 7 + y = 10 → y = 3. Resposta: <b>x = 7 e y = 3</b>.` },
    { id: 'c10-15', n: 'Fácil', q: `Resolva por substituição: <b>y = 2x</b> e <b>x + y = 15</b>`, c: 'x = 5 e y = 10', w: ['x = 10 e y = 5', 'x = 3 e y = 12', 'x = 7,5 e y = 7,5'],
      e: `Substituindo y = 2x: x + 2x = 15 → 3x = 15 → x = 5. Então y = 2·5 = 10. Resposta: <b>x = 5 e y = 10</b>.` },
    { id: 'c10-16', n: 'Médio', q: `Resolva: <b>2x + 3y = 12</b> e <b>x − y = 1</b>`, c: 'x = 3 e y = 2', w: ['x = 2 e y = 3', 'x = 4 e y = 3', 'x = 1 e y = 0'],
      e: `Da 2ª: x = 1 + y. Substituindo: 2(1 + y) + 3y = 12 → 2 + 5y = 12 → y = 2. Então x = 1 + 2 = 3. Resposta: <b>x = 3 e y = 2</b>.` },
    { id: 'c10-17', n: 'Médio', q: `Em um estacionamento há carros e motos, num total de 20 veículos e 56 rodas. Quantas motos há?`, c: '12', w: ['8', '10', '14'],
      e: `c + m = 20 e 4c + 2m = 56. Da 1ª: m = 20 − c. Substituindo: 4c + 40 − 2c = 56 → 2c = 16 → c = 8. Logo m = <b>12 motos</b>.` },
    { id: 'c10-18', n: 'Estilo ENEM', q: `Numa lanchonete, 2 sanduíches e 1 suco custam R$ 19,00, e 1 sanduíche e 2 sucos custam R$ 14,00. Quanto custa um sanduíche?`, c: 'R$ 8,00', w: ['R$ 3,00', 'R$ 5,00', 'R$ 6,50'],
      e: `2s + j = 19 e s + 2j = 14. Somando: 3s + 3j = 33 → s + j = 11. Subtraindo a 2ª da 1ª: s − j = 5. Somando essas duas: 2s = 16 → <b>s = 8</b> (e o suco custa 3).` },
    { id: 'c10-19', n: 'Fácil', q: `Quais são as raízes de <b>x² − 49 = 0</b>?`, c: 'x = 7 ou x = −7', w: ['Apenas x = 7', 'x = 49', 'x = 24,5'],
      e: `x² = 49 → x = ±√49 → <b>x = 7 ou x = −7</b>. Lembre: (−7)² também é 49!` },
    { id: 'c10-20', n: 'Fácil', q: `Quais são as raízes de <b>x² − 5x = 0</b>?`, c: 'x = 0 ou x = 5', w: ['Apenas x = 5', 'x = −5 ou x = 5', 'x = 0 ou x = −5'],
      e: `Fator comum: x(x − 5) = 0. Então x = 0 ou x − 5 = 0 → <b>x = 0 ou x = 5</b>.` },
    { id: 'c10-21', n: 'Médio', q: `Resolva usando Bhaskara: <b>x² − 5x + 6 = 0</b>`, c: 'x = 2 ou x = 3', w: ['x = −2 ou x = −3', 'x = 1 ou x = 6', 'x = −1 ou x = 6'],
      e: `a = 1, b = −5, c = 6. Δ = 25 − 24 = 1. x = (5 ± 1)/2 → <b>x = 3 ou x = 2</b>. (Soma 5 e produto 6 ✅)` },
    { id: 'c10-22', n: 'Médio', q: `Sobre a equação <b>x² + 2x + 5 = 0</b>, podemos afirmar que:`, c: 'Não tem raízes reais', w: ['Tem duas raízes reais diferentes', 'Tem duas raízes reais iguais', 'Tem uma raiz igual a −1'],
      e: `Δ = 2² − 4·1·5 = 4 − 20 = −16. Como Δ &lt; 0, a equação <b>não tem raízes reais</b>.` },
    { id: 'c10-23', n: 'Médio', q: `Resolva: <b>2x² − 8x + 8 = 0</b>`, c: 'Apenas x = 2 (raiz dupla)', w: ['x = 2 ou x = −2', 'x = 4', 'x = 0 ou x = 4'],
      e: `Δ = 64 − 4·2·8 = 64 − 64 = 0 → raiz dupla. x = 8/(2·2) = <b>2</b>.` },
    { id: 'c10-24', n: 'Estilo ENEM', q: `Um terreno retangular tem lados medindo x metros e (x + 3) metros, e área de 40 m². Quanto vale x?`, c: '5', w: ['8', '−8', '10'],
      e: `x(x + 3) = 40 → x² + 3x − 40 = 0. Δ = 9 + 160 = 169, √Δ = 13. x = (−3 ± 13)/2 → x = 5 ou x = −8. Medida não pode ser negativa: <b>x = 5</b>.` },
    { id: 'c10-25', n: 'Difícil', q: `Qual equação tem raízes cuja <b>soma é 7</b> e cujo <b>produto é 10</b>?`, c: 'x² − 7x + 10 = 0', w: ['x² + 7x + 10 = 0', 'x² − 10x + 7 = 0', 'x² + 7x − 10 = 0'],
      e: `Com a = 1: soma = −b e produto = c. Soma 7 → b = −7; produto 10 → c = 10. Equação: <b>x² − 7x + 10 = 0</b> (raízes 2 e 5).` },
    { id: 'c10-26', n: 'Estilo ENEM', q: `Uma escola vai levar 250 alunos a uma excursão em ônibus de 40 lugares. Qual é o número <b>mínimo</b> de ônibus necessário?`, c: '7', w: ['6', '8', '5'],
      e: `40n ≥ 250 → n ≥ 6,25. Não dá para alugar "um quarto de ônibus"! O menor inteiro que serve é <b>7</b>.` }
  ]
});
