/* Capítulo 11 — Formas Circulares (circunferência e círculo) */
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'cap11',
  num: 11,
  title: 'Formas Circulares',
  icon: '⭕',
  color: '#0E9F9E',
  description: 'Circunferência e círculo: elementos, comprimento, área, coroa, setor, ângulos e posições relativas.',

  lessons: [
    {
      title: 'Circunferência, círculo e seus elementos',
      sections: [
        {
          html: `
<h2>Circunferência ou círculo?</h2>
<p>Parecem a mesma coisa, mas não são!</p>
<ul><li><b>Circunferência</b> é só a <b>linha</b> (o contorno). Exemplo: um bambolê, o aro de uma bicicleta.</li>
<li><b>Círculo</b> é a <b>região inteira</b>: o contorno mais tudo o que está dentro. Exemplo: uma pizza, uma moeda.</li></ul>
<p>Todos os pontos da circunferência ficam à <b>mesma distância</b> de um ponto central, chamado <b>centro</b>.</p>
<figure class="fig"><svg viewBox="0 0 260 220" role="img" aria-label="Circunferência com centro O, raio, diâmetro, corda e arco destacados">
<circle cx="130" cy="110" r="90" fill="#E6FAF9" stroke="#0E9F9E" stroke-width="3"/>
<path d="M66.4 46.4 A90 90 0 0 1 130 20" fill="none" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
<line x1="40" y1="110" x2="220" y2="110" stroke="#5B4BDB" stroke-width="3"/>
<line x1="130" y1="110" x2="193.6" y2="46.4" stroke="#F08C1C" stroke-width="3"/>
<line x1="52.1" y1="155" x2="207.9" y2="155" stroke="#E0457B" stroke-width="3"/>
<circle cx="130" cy="110" r="4.5" fill="#1E2235"/>
<text x="118" y="128" font-size="14" font-weight="700" fill="#1E2235">O</text>
<text x="168" y="70" font-size="13" font-weight="700" fill="#C2410C">raio</text>
<text x="150" y="103" font-size="13" font-weight="700" fill="#4338CA">diâmetro</text>
<text x="113" y="148" font-size="13" font-weight="700" fill="#BE185D">corda</text>
<text x="58" y="28" font-size="13" font-weight="700" fill="#15803D">arco</text>
</svg><figcaption>Elementos da circunferência</figcaption></figure>
<table class="tbl"><thead><tr><th>Elemento</th><th>O que é</th></tr></thead><tbody>
<tr><td><b>Centro (O)</b></td><td>Ponto do meio, à mesma distância de todos os pontos da circunferência.</td></tr>
<tr><td><b>Raio (r)</b></td><td>Segmento do centro até a circunferência.</td></tr>
<tr><td><b>Corda</b></td><td>Segmento que liga dois pontos da circunferência.</td></tr>
<tr><td><b>Diâmetro (d)</b></td><td>Corda que passa pelo centro. É a <b>maior corda</b> possível.</td></tr>
<tr><td><b>Arco</b></td><td>Um "pedaço" da circunferência entre dois pontos.</td></tr></tbody></table>
<div class="formula">d = 2 · r &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; r = d ÷ 2</div>`,
          quiz: ['c11-01', 'c11-02', 'c11-03', 'c11-04', 'c11-05']
        }
      ]
    },
    {
      title: 'Comprimento da circunferência e o número π',
      sections: [
        {
          html: `
<h2>Descobrindo o π (pi)</h2>
<p>Faça uma experiência: pegue uma lata, contorne-a com um barbante e meça o barbante (o <b>comprimento</b> da circunferência). Depois meça o <b>diâmetro</b> da lata. Divida um pelo outro:</p>
<div class="formula">comprimento ÷ diâmetro ≈ 3,14</div>
<p>Isso acontece com <b>qualquer</b> circunferência, pequena ou gigante! Esse número especial se chama <b>π (pi)</b>. Ele tem infinitas casas decimais (3,14159265...), por isso usamos aproximações como <b>3,14</b> ou até <b>3</b>.</p>
<h3>Fórmula do comprimento</h3>
<div class="formula">C = 2 · π · r &nbsp;&nbsp;&nbsp;ou&nbsp;&nbsp;&nbsp; C = π · d</div>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p>Qual o comprimento de uma circunferência de raio 4 cm? (use π = 3,14)</p>
<p>C = 2 · 3,14 · 4 = <b>25,12 cm</b></p></div>
<div class="box box-ex"><div class="box-title">Caminho inverso</div>
<p>Se C = 31,4 cm, qual é o raio? 31,4 = 2 · 3,14 · r → 31,4 = 6,28 · r → r = <b>5 cm</b>.</p></div>`,
          quiz: ['c11-06', 'c11-07', 'c11-08', 'c11-11']
        },
        {
          html: `
<h2>Rodas, voltas e pistas</h2>
<p>Quando uma roda dá <b>uma volta completa</b> sem escorregar, ela anda exatamente o comprimento da sua circunferência.</p>
<div class="formula">distância = número de voltas × C</div>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p>Uma roda de raio 20 cm dá 50 voltas. Quanto ela anda? (π = 3,14)</p>
<ol><li>C = 2 · 3,14 · 20 = 125,6 cm</li>
<li>Distância = 50 · 125,6 = 6 280 cm = <b>62,8 m</b></li></ol></div>
<div class="box box-warn"><div class="box-title">Cuidado com as unidades</div><p>1 m = 100 cm e 1 km = 1 000 m. Leia o que a pergunta pede antes de responder!</p></div>`,
          quiz: ['c11-09', 'c11-10', 'c11-26']
        }
      ]
    },
    {
      title: 'Área do círculo, coroa e setor',
      sections: [
        {
          html: `
<h2>Área do círculo</h2>
<p>A área mede o <b>espaço ocupado</b> pelo círculo (em cm², m²...). Imagine cortar uma pizza em fatias bem finas e encaixá-las alternando as pontas: vira quase um <b>retângulo</b> de base π·r e altura r. Por isso:</p>
<div class="formula">A = π · r²</div>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p>Área de um círculo de raio 5 cm (π = 3,14): A = 3,14 · 5² = 3,14 · 25 = <b>78,5 cm²</b></p></div>
<div class="box box-warn"><div class="box-title">Pegadinha clássica</div><p>Se o problema der o <b>diâmetro</b>, divida por 2 primeiro para achar o raio!</p></div>
<div class="box box-tip"><div class="box-title">Curiosidade importante</div><p>Como o raio está ao quadrado, se o raio <b>dobra</b>, a área fica <b>4 vezes</b> maior (2² = 4). Se triplica, fica 9 vezes maior (3² = 9).</p></div>`,
          quiz: ['c11-12', 'c11-13', 'c11-15', 'c11-14']
        },
        {
          html: `
<h2>Coroa circular</h2>
<p>É a região entre <b>dois círculos com o mesmo centro</b> (como um CD, ou uma rosquinha vista de cima). Calcule a área do grande e tire a do pequeno:</p>
<div class="formula">A = π · (R² − r²)</div>
<h2>Setor circular</h2>
<p>É uma "fatia de pizza": a região entre dois raios. Sua área é uma <b>fração</b> do círculo, de acordo com o ângulo α:</p>
<div class="formula">A = (α ÷ 360°) · π · r²</div>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p>Setor de 60° em um círculo de raio 6 cm (π = 3,14): 60/360 = 1/6 do círculo. A = (1/6) · 3,14 · 36 = <b>18,84 cm²</b></p></div>`,
          quiz: ['c11-16', 'c11-17', 'c11-25', 'c11-18']
        }
      ]
    },
    {
      title: 'Ângulos e posições na circunferência',
      sections: [
        {
          html: `
<h2>Ângulo central e ângulo inscrito</h2>
<p>Uma volta completa na circunferência tem <b>360°</b>.</p>
<ul><li><b>Ângulo central:</b> o vértice está no <b>centro</b>. Ele mede o mesmo que o arco que "enxerga".</li>
<li><b>Ângulo inscrito:</b> o vértice está <b>em cima da circunferência</b>. Ele mede a <b>metade</b> do arco (ou do ângulo central que enxerga o mesmo arco).</li></ul>
<div class="formula">ângulo inscrito = ângulo central ÷ 2</div>
<div class="box box-ex"><div class="box-title">Exemplo</div><p>Se o ângulo central mede 100°, o inscrito no mesmo arco mede <b>50°</b>.</p></div>
<div class="box box-tip"><div class="box-title">Caso especial</div><p>Um ângulo inscrito que "enxerga" o diâmetro (meia volta = 180°) mede <b>90°</b>. Por isso, todo triângulo inscrito com um lado sendo diâmetro é <b>retângulo</b>.</p></div>
<div class="box box-ex"><div class="box-title">No relógio</div><p>O relógio tem 12 números em 360° → cada "hora" vale 360 ÷ 12 = <b>30°</b>. Às 3h, os ponteiros formam 3 · 30° = 90°.</p></div>`,
          quiz: ['c11-19', 'c11-20', 'c11-21', 'c11-24']
        },
        {
          html: `
<h2>Posições de uma reta e uma circunferência</h2>
<p>Compare a distância <b>d</b> do centro até a reta com o raio <b>r</b>:</p>
<table class="tbl"><thead><tr><th>Situação</th><th>Nome</th><th>Pontos em comum</th></tr></thead><tbody>
<tr><td>d &lt; r</td><td><b>Secante</b></td><td>2 pontos (a reta "corta")</td></tr>
<tr><td>d = r</td><td><b>Tangente</b></td><td>1 ponto (a reta "encosta")</td></tr>
<tr><td>d &gt; r</td><td><b>Externa</b></td><td>nenhum</td></tr></tbody></table>
<div class="box box-tip"><div class="box-title">Fato útil</div><p>A reta tangente é sempre <b>perpendicular</b> (forma 90°) ao raio no ponto onde encosta.</p></div>`,
          quiz: ['c11-22', 'c11-23']
        }
      ]
    }
  ],

  questions: [
    { id: 'c11-01', n: 'Fácil', q: `Qual a diferença entre <b>circunferência</b> e <b>círculo</b>?`,
      c: 'A circunferência é só o contorno; o círculo é o contorno mais a região de dentro',
      w: ['O círculo é só o contorno; a circunferência é a região de dentro', 'São exatamente a mesma coisa', 'O círculo é apenas o ponto central'],
      e: `A <b>circunferência</b> é a linha (como um bambolê). O <b>círculo</b> é a região toda, contorno + interior (como uma pizza).` },
    { id: 'c11-02', n: 'Fácil', q: `Uma circunferência tem raio de 7 cm. Quanto mede o diâmetro?`, c: '14 cm', w: ['3,5 cm', '7 cm', '21 cm'],
      e: `O diâmetro é o dobro do raio: d = 2 · 7 = <b>14 cm</b>.` },
    { id: 'c11-03', n: 'Fácil', q: `Qual é a <b>maior corda</b> de uma circunferência?`, c: 'O diâmetro', w: ['O raio', 'O arco', 'A reta tangente'],
      e: `O diâmetro é a corda que passa pelo centro e é a maior possível. O raio não é corda (não liga dois pontos da circunferência) e o arco é um pedaço curvo.` },
    { id: 'c11-04', n: 'Fácil', q: `O diâmetro de uma roda mede 25 cm. Quanto mede o raio?`, c: '12,5 cm', w: ['50 cm', '25 cm', '5 cm'],
      e: `r = d ÷ 2 = 25 ÷ 2 = <b>12,5 cm</b>.` },
    { id: 'c11-05', n: 'Fácil', q: `Como se chama o segmento que liga dois pontos quaisquer da circunferência?`, c: 'Corda', w: ['Raio', 'Centro', 'Arco'],
      e: `<b>Corda</b> liga dois pontos da circunferência. Se ela passar pelo centro, é chamada de diâmetro.` },
    { id: 'c11-06', n: 'Fácil', q: `Qual é o comprimento de uma circunferência de raio 5 cm? (use π = 3,14)`, c: '31,4 cm', w: ['15,7 cm', '78,5 cm', '62,8 cm'],
      e: `C = 2 · π · r = 2 · 3,14 · 5 = <b>31,4 cm</b>. (78,5 seria a área — não confunda!)` },
    { id: 'c11-07', n: 'Médio', q: `Uma roda tem 60 cm de diâmetro. Qual é o comprimento da sua circunferência? (π = 3,14)`, c: '188,4 cm', w: ['94,2 cm', '376,8 cm', '282,6 cm'],
      e: `Com o diâmetro, use C = π · d = 3,14 · 60 = <b>188,4 cm</b>.` },
    { id: 'c11-08', n: 'Médio', q: `Uma circunferência tem comprimento de 62,8 cm. Qual é o raio? (π = 3,14)`, c: '10 cm', w: ['20 cm', '5 cm', '31,4 cm'],
      e: `62,8 = 2 · 3,14 · r → 62,8 = 6,28 · r → r = 62,8 ÷ 6,28 = <b>10 cm</b>.` },
    { id: 'c11-09', n: 'Estilo ENEM', q: `A roda de uma bicicleta tem 30 cm de raio. Quantos <b>metros</b> a bicicleta percorre quando a roda dá 100 voltas? (π = 3,14)`, c: '188,4 m', w: ['94,2 m', '1 884 m', '18,84 m'],
      e: `C = 2 · 3,14 · 30 = 188,4 cm por volta. Em 100 voltas: 18 840 cm. Dividindo por 100 para passar a metros: <b>188,4 m</b>.` },
    { id: 'c11-10', n: 'Médio', q: `Uma pista circular tem raio de 50 m. Quantos metros um atleta corre ao dar 4 voltas? (π = 3)`, c: '1 200 m', w: ['600 m', '300 m', '2 400 m'],
      e: `Uma volta: C = 2 · 3 · 50 = 300 m. Quatro voltas: 4 · 300 = <b>1 200 m</b>.` },
    { id: 'c11-11', n: 'Médio', q: `O número π (pi) representa:`, c: 'A razão entre o comprimento e o diâmetro de qualquer circunferência',
      w: ['A razão entre o raio e o diâmetro', 'Um número exatamente igual a 3,14', 'A área dividida pelo raio'],
      e: `π = C ÷ d, para qualquer circunferência. Ele vale aproximadamente 3,14159..., com infinitas casas — 3,14 é só uma aproximação. (Raio ÷ diâmetro é sempre 0,5.)` },
    { id: 'c11-12', n: 'Fácil', q: `Qual é a área de um círculo de raio 3 cm? (π = 3,14)`, c: '28,26 cm²', w: ['18,84 cm²', '9,42 cm²', '56,52 cm²'],
      e: `A = π · r² = 3,14 · 3² = 3,14 · 9 = <b>28,26 cm²</b>. (18,84 seria o comprimento.)` },
    { id: 'c11-13', n: 'Médio', q: `Uma pizza tem 40 cm de diâmetro. Qual é a sua área? (π = 3,14)`, c: '1 256 cm²', w: ['5 024 cm²', '125,6 cm²', '628 cm²'],
      e: `Raio = 40 ÷ 2 = 20 cm. A = 3,14 · 20² = 3,14 · 400 = <b>1 256 cm²</b>. Quem usou 40 como raio chegou em 5 024 (pegadinha!).` },
    { id: 'c11-14', n: 'Médio', q: `Se o raio de um círculo <b>dobrar</b>, o que acontece com a área?`, c: 'Fica 4 vezes maior', w: ['Dobra', 'Triplica', 'Continua igual'],
      e: `A = π · r². Com raio 2r: π · (2r)² = π · 4r² → a área fica <b>4 vezes maior</b>.` },
    { id: 'c11-15', n: 'Médio', q: `Um círculo tem área de 314 m². Qual é o raio? (π = 3,14)`, c: '10 m', w: ['100 m', '5 m', '50 m'],
      e: `314 = 3,14 · r² → r² = 100 → r = <b>10 m</b>.` },
    { id: 'c11-16', n: 'Médio', q: `Calcule a área da coroa circular formada por círculos de raios 5 cm e 3 cm (mesmo centro). (π = 3,14)`, c: '50,24 cm²', w: ['12,56 cm²', '6,28 cm²', '78,5 cm²'],
      e: `A = π · (R² − r²) = 3,14 · (25 − 9) = 3,14 · 16 = <b>50,24 cm²</b>.` },
    { id: 'c11-17', n: 'Fácil', q: `Qual é a área de um <b>semicírculo</b> (metade de um círculo) de raio 4 cm? (π = 3,14)`, c: '25,12 cm²', w: ['50,24 cm²', '12,56 cm²', '6,28 cm²'],
      e: `Círculo inteiro: 3,14 · 16 = 50,24 cm². Metade: <b>25,12 cm²</b>.` },
    { id: 'c11-18', n: 'Difícil', q: `Uma pizzaria vende, pelo mesmo preço, <b>1 pizza grande</b> de 40 cm de diâmetro ou <b>2 pizzas médias</b> de 30 cm de diâmetro. Qual opção tem mais pizza?`,
      c: 'As duas médias', w: ['A grande', 'As duas opções têm a mesma quantidade', 'Não dá para saber sem o valor de π'],
      e: `Grande: r = 20 → π · 400 = 400π. Médias: r = 15 → 2 · π · 225 = 450π. Como 450π &gt; 400π, <b>as duas médias</b> têm mais pizza. (O π aparece dos dois lados, então nem precisa do valor dele!)` },
    { id: 'c11-19', n: 'Fácil', q: `Um ângulo central mede 80°. Quanto mede um ângulo inscrito que "enxerga" o mesmo arco?`, c: '40°', w: ['80°', '160°', '20°'],
      e: `Ângulo inscrito = metade do central = 80° ÷ 2 = <b>40°</b>.` },
    { id: 'c11-20', n: 'Médio', q: `Um ângulo inscrito mede 35°. Quanto mede o arco correspondente?`, c: '70°', w: ['35°', '17,5°', '145°'],
      e: `O arco mede o dobro do ângulo inscrito: 2 · 35° = <b>70°</b>.` },
    { id: 'c11-21', n: 'Médio', q: `Quanto mede um ângulo inscrito cujos lados passam pelas extremidades de um <b>diâmetro</b>?`, c: '90°', w: ['180°', '45°', '60°'],
      e: `O diâmetro determina um arco de 180°. O ângulo inscrito vale a metade: <b>90°</b>.` },
    { id: 'c11-22', n: 'Fácil', q: `Uma reta que toca a circunferência em <b>um único ponto</b> é chamada de:`, c: 'Tangente', w: ['Secante', 'Externa', 'Diâmetro'],
      e: `<b>Tangente</b> "encosta" em 1 ponto. Secante corta em 2 pontos; externa não toca.` },
    { id: 'c11-23', n: 'Médio', q: `A distância do centro de uma circunferência de raio 6 cm até uma reta é 4 cm. A reta é:`, c: 'Secante', w: ['Tangente', 'Externa', 'Impossível saber'],
      e: `d = 4 &lt; r = 6 → a reta corta a circunferência em 2 pontos: <b>secante</b>.` },
    { id: 'c11-24', n: 'Médio', q: `Qual é o menor ângulo formado pelos ponteiros de um relógio às <b>4 horas</b> em ponto?`, c: '120°', w: ['90°', '100°', '150°'],
      e: `Cada hora corresponde a 360° ÷ 12 = 30°. Às 4h: 4 · 30° = <b>120°</b>.` },
    { id: 'c11-25', n: 'Médio', q: `Qual é a área de um setor circular de 90° em um círculo de raio 10 cm? (π = 3,14)`, c: '78,5 cm²', w: ['314 cm²', '157 cm²', '31,4 cm²'],
      e: `90° é 1/4 de 360°. Círculo inteiro: 3,14 · 100 = 314 cm². Um quarto: <b>78,5 cm²</b>.` },
    { id: 'c11-26', n: 'Estilo ENEM', q: `Um canteiro circular de raio 2 m será cercado com <b>3 voltas</b> de arame. Quantos metros de arame são necessários? (π = 3,14)`, c: '37,68 m', w: ['12,56 m', '25,12 m', '18,84 m'],
      e: `Uma volta: C = 2 · 3,14 · 2 = 12,56 m. Três voltas: 3 · 12,56 = <b>37,68 m</b>.` }
  ]
});
