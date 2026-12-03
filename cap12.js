/* Capítulo 12 — Proporção */
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'cap12',
  num: 12,
  title: 'Proporção',
  icon: '⚗️',
  color: '#E07A10',
  description: 'Razão, escala, velocidade, proporção, grandezas proporcionais, regra de três simples e composta e porcentagem.',

  lessons: [
    {
      title: 'Razão',
      sections: [
        {
          html: `
<h2>O que é razão?</h2>
<p><b>Razão</b> é uma forma de <b>comparar dois números por meio de uma divisão</b>. A razão entre a e b (com b ≠ 0) é:</p>
<div class="formula">a/b &nbsp;&nbsp;ou&nbsp;&nbsp; a : b &nbsp;&nbsp;<small>(lê-se "a está para b")</small></div>
<p>A <b>ordem importa</b>: a razão de 2 para 3 é 2/3, e a de 3 para 2 é 3/2.</p>
<div class="box box-ex"><div class="box-title">Exemplo</div>
<p>Numa sala há 12 meninos e 18 meninas. A razão entre meninos e meninas é 12/18. Simplificando (÷6): <b>2/3</b>. Ou seja, para cada 2 meninos há 3 meninas.</p></div>
<div class="box box-warn"><div class="box-title">Leia com atenção</div><p>"Meninas em relação ao <b>total</b>" é diferente de "meninas em relação aos <b>meninos</b>"!</p></div>`,
          quiz: ['c12-01', 'c12-02']
        },
        {
          html: `
<h2>Razões especiais do dia a dia</h2>
<h3>Escala</h3>
<div class="formula">escala = medida no desenho ÷ medida real &nbsp;<small>(na mesma unidade!)</small></div>
<p>Escala 1 : 100 000 significa que 1 cm no mapa equivale a 100 000 cm (= 1 km) na realidade.</p>
<h3>Velocidade média</h3>
<div class="formula">velocidade = distância ÷ tempo</div>
<p>Um carro que anda 150 km em 2 h tem velocidade média de 75 km/h.</p>
<h3>Densidade demográfica</h3>
<div class="formula">densidade = nº de habitantes ÷ área</div>
<div class="box box-tip"><div class="box-title">Conversões que salvam</div><p>1 km = 1 000 m = 100 000 cm. &nbsp; 1 m = 100 cm.</p></div>`,
          quiz: ['c12-03', 'c12-04', 'c12-05', 'c12-06']
        }
      ]
    },
    {
      title: 'Proporção e propriedade fundamental',
      sections: [
        {
          html: `
<h2>O que é proporção?</h2>
<p><b>Proporção</b> é uma <b>igualdade entre duas razões</b>:</p>
<div class="formula">a/b = c/d</div>
<p>a e d são os <b>extremos</b>; b e c são os <b>meios</b>. Exemplo: 2/4 = 3/6 (as duas valem 0,5).</p>
<h3>Propriedade fundamental</h3>
<div class="formula">a · d = b · c &nbsp;<small>("multiplicação em cruz")</small></div>
<p>Em toda proporção, o produto dos meios é igual ao produto dos extremos. Isso serve para <b>achar um termo desconhecido</b>.</p>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p><b>x/5 = 12/20</b> → 20 · x = 5 · 12 → 20x = 60 → <b>x = 3</b></p></div>
<h3>Divisão proporcional</h3>
<p>Para dividir um valor na razão 2 : 3, pense em <b>partes</b>: 2 + 3 = 5 partes. Divida o total por 5 e distribua.</p>
<div class="box box-ex"><div class="box-title">Exemplo</div><p>Dividir R$ 100 na razão 2 : 3 → cada parte vale 100 ÷ 5 = 20. Um recebe 2·20 = <b>R$ 40</b> e o outro 3·20 = <b>R$ 60</b>.</p></div>`,
          quiz: ['c12-07', 'c12-08', 'c12-09', 'c12-10', 'c12-11']
        }
      ]
    },
    {
      title: 'Grandezas direta e inversamente proporcionais',
      sections: [
        {
          html: `
<h2>Grandezas diretamente proporcionais</h2>
<p>Quando uma <b>aumenta</b>, a outra <b>aumenta na mesma proporção</b> (dobra → dobra; triplica → triplica). A <b>divisão</b> entre elas é constante.</p>
<table class="tbl"><thead><tr><th>Pães</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>Preço (R$)</td><td>0,50</td><td>1,00</td><td>1,50</td><td>2,00</td></tr></tbody></table>
<h2>Grandezas inversamente proporcionais</h2>
<p>Quando uma <b>aumenta</b>, a outra <b>diminui na mesma proporção</b> (dobra → cai pela metade). A <b>multiplicação</b> entre elas é constante.</p>
<table class="tbl"><thead><tr><th>Velocidade (km/h)</th><th>40</th><th>60</th><th>120</th></tr></thead><tbody><tr><td>Tempo para 120 km (h)</td><td>3</td><td>2</td><td>1</td></tr></tbody></table>
<div class="box box-warn"><div class="box-title">Nem tudo é proporcional!</div><p>Idade e altura de uma pessoa: as duas aumentam, mas <b>não</b> na mesma proporção. Com 10 anos você não tem o dobro da altura que tinha com 5.</p></div>
<div class="box box-tip"><div class="box-title">Teste rápido</div><p>Pergunte: "se uma dobrar, a outra dobra (direta) ou cai pela metade (inversa)?"</p></div>`,
          quiz: ['c12-12', 'c12-13', 'c12-15', 'c12-14', 'c12-16']
        }
      ]
    },
    {
      title: 'Regra de três simples e composta',
      sections: [
        {
          html: `
<h2>Regra de três simples</h2>
<p>Serve para descobrir um valor quando temos <b>duas grandezas proporcionais</b> e três valores conhecidos.</p>
<ol class="steps"><li>Monte uma tabela com as grandezas em colunas.</li>
<li>Descubra se são <b>diretas</b> ou <b>inversas</b>.</li>
<li><b>Direta:</b> multiplique em cruz. &nbsp;<b>Inversa:</b> multiplique em linha (o produto é constante).</li></ol>
<div class="box box-ex"><div class="box-title">Exemplo — direta</div>
<p>3 kg de arroz custam R$ 15. Quanto custam 7 kg?</p>
<p>3/7 = 15/x → 3x = 105 → <b>x = R$ 35</b></p></div>
<div class="box box-ex"><div class="box-title">Exemplo — inversa</div>
<p>4 pedreiros fazem um muro em 6 dias. Em quantos dias 8 pedreiros fazem o mesmo muro?</p>
<p>Mais pedreiros → menos dias (inversa). 4 · 6 = 8 · x → 24 = 8x → <b>x = 3 dias</b></p></div>`,
          quiz: ['c12-17', 'c12-18', 'c12-19']
        },
        {
          html: `
<h2>Regra de três composta</h2>
<p>Quando há <b>três ou mais grandezas</b>. O método:</p>
<ol class="steps"><li>Coloque cada grandeza em uma coluna e destaque a coluna do x.</li>
<li>Compare <b>cada</b> grandeza com a do x, uma de cada vez: direta ou inversa?</li>
<li>Multiplique o valor conhecido da coluna do x pelas razões de cada grandeza (invertendo as inversas).</li></ol>
<div class="box box-ex"><div class="box-title">Exemplo resolvido</div>
<p>2 impressoras imprimem 600 páginas em 3 horas. Quantas páginas 4 impressoras imprimem em 5 horas?</p>
<ul><li>Mais impressoras → mais páginas (direta): fator 4/2</li>
<li>Mais horas → mais páginas (direta): fator 5/3</li></ul>
<p>x = 600 · (4/2) · (5/3) = 600 · 2 · 5/3 = <b>2 000 páginas</b></p></div>
<div class="box box-tip"><div class="box-title">Truque do "trabalho total"</div><p>Em problemas com pessoas, horas por dia e dias, multiplique tudo para achar o "total de trabalho": 5 pessoas × 8 h × 3 dias = 120 horas de trabalho.</p></div>`,
          quiz: ['c12-20', 'c12-21', 'c12-22']
        }
      ]
    },
    {
      title: 'Porcentagem',
      sections: [
        {
          html: `
<h2>Porcentagem é uma razão!</h2>
<p><b>Porcentagem</b> é uma razão com denominador 100. "%" significa "por cem".</p>
<div class="formula">25% = 25/100 = 0,25</div>
<h3>Calcular x% de um valor</h3>
<p>Multiplique: 30% de 200 = 0,30 · 200 = <b>60</b>.</p>
<h3>Descobrir quantos % é uma parte</h3>
<p>Divida a parte pelo total e multiplique por 100: 15 de 60 → 15/60 = 0,25 = <b>25%</b>.</p>
<h3>Aumentos e descontos (fator multiplicativo)</h3>
<ul><li>Aumento de 20% → multiplique por <b>1,20</b></li>
<li>Desconto de 20% → multiplique por <b>0,80</b></li></ul>
<div class="box box-warn"><div class="box-title">Pegadinha famosa</div><p>Aumentar 10% e depois diminuir 10% <b>não</b> volta ao valor inicial! 100 → 110 → 99. Os 10% do desconto são calculados sobre um valor maior.</p></div>`,
          quiz: ['c12-23', 'c12-24', 'c12-25', 'c12-26']
        }
      ]
    }
  ],

  questions: [
    { id: 'c12-01', n: 'Fácil', q: `Qual é a razão entre 12 e 18, na forma mais simples?`, c: '2/3', w: ['3/2', '1/6', '12/30'],
      e: `12/18. Dividindo os dois por 6: <b>2/3</b>.` },
    { id: 'c12-02', n: 'Médio', q: `Uma turma tem 25 alunos, dos quais 15 são meninas. Qual é a razão entre o número de meninas e o de <b>meninos</b>?`, c: '3/2', w: ['3/5', '2/3', '5/3'],
      e: `Meninos = 25 − 15 = 10. Razão meninas/meninos = 15/10 = <b>3/2</b>. (3/5 seria meninas em relação ao total.)` },
    { id: 'c12-03', n: 'Médio', q: `Em um mapa de escala 1 : 100 000, duas cidades estão a 5 cm uma da outra. Qual é a distância real?`, c: '5 km', w: ['50 km', '0,5 km', '500 km'],
      e: `5 cm · 100 000 = 500 000 cm. Como 1 km = 100 000 cm: 500 000 ÷ 100 000 = <b>5 km</b>.` },
    { id: 'c12-04', n: 'Fácil', q: `Um carro percorreu 240 km em 3 horas. Qual foi a velocidade média?`, c: '80 km/h', w: ['72 km/h', '720 km/h', '60 km/h'],
      e: `v = distância ÷ tempo = 240 ÷ 3 = <b>80 km/h</b>.` },
    { id: 'c12-05', n: 'Difícil', q: `Num mapa, uma estrada de 30 km reais aparece com 6 cm. Qual é a escala do mapa?`, c: '1 : 500 000', w: ['1 : 5 000', '1 : 50 000', '1 : 5 000 000'],
      e: `Mesma unidade! 30 km = 3 000 000 cm. Escala = 6 : 3 000 000 = 1 : <b>500 000</b> (dividindo por 6).` },
    { id: 'c12-06', n: 'Fácil', q: `Uma cidade tem 50 000 habitantes e área de 200 km². Qual é a densidade demográfica?`, c: '250 hab/km²', w: ['25 hab/km²', '2 500 hab/km²', '400 hab/km²'],
      e: `densidade = 50 000 ÷ 200 = <b>250 hab/km²</b>.` },
    { id: 'c12-07', n: 'Fácil', q: `Na proporção <b>x/4 = 15/20</b>, qual é o valor de x?`, c: '3', w: ['5', '12', '16'],
      e: `Multiplicando em cruz: 20x = 4 · 15 = 60 → <b>x = 3</b>.` },
    { id: 'c12-08', n: 'Médio', q: `Na proporção <b>3/(x + 1) = 6/10</b>, qual é o valor de x?`, c: '4', w: ['5', '3', '20'],
      e: `6(x + 1) = 3 · 10 → 6x + 6 = 30 → 6x = 24 → <b>x = 4</b>.` },
    { id: 'c12-09', n: 'Fácil', q: `Qual dos pares de razões forma uma <b>proporção</b>?`, c: '2/5 e 6/15', w: ['2/5 e 5/2', '3/4 e 4/6', '1/3 e 3/6'],
      e: `2 · 15 = 30 e 5 · 6 = 30. Os produtos cruzados são iguais, então <b>2/5 = 6/15</b>. Nos outros pares os produtos cruzados são diferentes.` },
    { id: 'c12-10', n: 'Fácil', q: `Uma receita usa 3 ovos para cada 2 xícaras de farinha. Quantos ovos são necessários para 8 xícaras de farinha?`, c: '12', w: ['9', '16', '6'],
      e: `3/2 = x/8 → 2x = 24 → <b>x = 12 ovos</b>. (8 xícaras é 4 vezes 2, então são 4 vezes 3 ovos.)` },
    { id: 'c12-11', n: 'Médio', q: `R$ 600,00 serão divididos entre Ana e Beto na razão 2 : 3, respectivamente. Quanto Beto recebe?`, c: 'R$ 360,00', w: ['R$ 240,00', 'R$ 300,00', 'R$ 400,00'],
      e: `2 + 3 = 5 partes. Cada parte: 600 ÷ 5 = 120. Beto recebe 3 · 120 = <b>R$ 360,00</b> (e Ana, R$ 240,00).` },
    { id: 'c12-12', n: 'Fácil', q: `Qual par de grandezas é <b>diretamente proporcional</b>?`, c: 'Quantidade de pães comprados e preço total',
      w: ['Velocidade e tempo de uma viagem fixa', 'Idade e altura de uma pessoa', 'Número de pedreiros e tempo para construir um muro'],
      e: `Comprando o dobro de pães, você paga o dobro: <b>direta</b>. Velocidade × tempo e pedreiros × tempo são inversas; idade e altura não são proporcionais.` },
    { id: 'c12-13', n: 'Fácil', q: `Qual par de grandezas é <b>inversamente proporcional</b>?`, c: 'Velocidade e tempo para percorrer a mesma distância',
      w: ['Quantidade de pães e preço total', 'Litros de gasolina e quilômetros rodados', 'Lado de um quadrado e seu perímetro'],
      e: `Dobrando a velocidade, o tempo cai pela metade: <b>inversa</b>. As outras opções são diretamente proporcionais.` },
    { id: 'c12-14', n: 'Médio', q: `A 60 km/h, uma viagem dura 4 horas. Quanto tempo ela dura a 80 km/h?`, c: '3 horas', w: ['5 h 20 min', '2 horas', '3 h 30 min'],
      e: `Inversa: 60 · 4 = 80 · x → 240 = 80x → <b>x = 3 h</b>.` },
    { id: 'c12-15', n: 'Fácil', q: `Na tabela, x = 2, 4, 6 corresponde a y = 10, 20, 30. As grandezas x e y são:`, c: 'Diretamente proporcionais', w: ['Inversamente proporcionais', 'Não proporcionais', 'Iguais'],
      e: `y ÷ x = 5 sempre (10/2 = 20/4 = 30/6 = 5). Divisão constante → <b>diretamente proporcionais</b>.` },
    { id: 'c12-16', n: 'Médio', q: `6 torneiras iguais enchem um tanque em 10 horas. Em quanto tempo 4 dessas torneiras encheriam o mesmo tanque?`, c: '15 horas', w: ['6 h 40 min', '12 horas', '20 horas'],
      e: `Menos torneiras → mais tempo (inversa). 6 · 10 = 4 · x → 60 = 4x → <b>x = 15 h</b>.` },
    { id: 'c12-17', n: 'Fácil', q: `5 kg de feijão custam R$ 30,00. Quanto custam 8 kg?`, c: 'R$ 48,00', w: ['R$ 40,00', 'R$ 54,00', 'R$ 45,00'],
      e: `Direta: 5/8 = 30/x → 5x = 240 → <b>x = R$ 48,00</b>. (Cada kg custa R$ 6.)` },
    { id: 'c12-18', n: 'Médio', q: `12 operários constroem uma casa em 20 dias. Em quantos dias 15 operários construiriam a mesma casa?`, c: '16 dias', w: ['25 dias', '18 dias', '15 dias'],
      e: `Inversa: 12 · 20 = 15 · x → 240 = 15x → <b>x = 16 dias</b>.` },
    { id: 'c12-19', n: 'Fácil', q: `Um carro faz 12 km com 1 litro de gasolina. Quantos litros ele gasta para rodar 300 km?`, c: '25 L', w: ['36 L', '30 L', '20 L'],
      e: `Direta: 300 ÷ 12 = <b>25 litros</b>.` },
    { id: 'c12-20', n: 'Difícil', q: `4 máquinas produzem 200 peças em 5 dias. Quantas peças 6 máquinas iguais produzem em 8 dias?`, c: '480', w: ['320', '300', '600'],
      e: `Peças é direta com máquinas e com dias: x = 200 · (6/4) · (8/5) = 200 · 1,5 · 1,6 = <b>480 peças</b>.` },
    { id: 'c12-21', n: 'Estilo ENEM', q: `8 pedreiros, trabalhando 6 horas por dia, constroem um muro em 10 dias. Em quantos dias 10 pedreiros, trabalhando 8 horas por dia, constroem um muro igual?`, c: '6 dias', w: ['12 dias', '8 dias', '7,5 dias'],
      e: `Trabalho total = 8 · 6 · 10 = 480 horas-pedreiro. Novo cenário: 10 · 8 · x = 480 → 80x = 480 → <b>x = 6 dias</b>.` },
    { id: 'c12-22', n: 'Estilo ENEM', q: `Na planta de uma casa (escala 1 : 50), uma sala retangular mede 8 cm por 6 cm. Qual é a área real da sala?`, c: '12 m²', w: ['48 m²', '24 m²', '1,2 m²'],
      e: `Medidas reais: 8 · 50 = 400 cm = 4 m e 6 · 50 = 300 cm = 3 m. Área = 4 · 3 = <b>12 m²</b>.` },
    { id: 'c12-23', n: 'Fácil', q: `Quanto é 20% de 150?`, c: '30', w: ['20', '3', '300'],
      e: `20% = 0,20 → 0,20 · 150 = <b>30</b>. (Ou: 10% de 150 = 15, então 20% = 30.)` },
    { id: 'c12-24', n: 'Médio', q: `Uma camisa custa R$ 80,00 e está com 15% de desconto. Qual é o novo preço?`, c: 'R$ 68,00', w: ['R$ 65,00', 'R$ 12,00', 'R$ 72,00'],
      e: `Desconto de 15% → paga 85%: 0,85 · 80 = <b>R$ 68,00</b>. (R$ 12,00 é só o valor do desconto.)` },
    { id: 'c12-25', n: 'Fácil', q: `Em uma turma de 40 alunos, 12 usam óculos. Qual é a porcentagem de alunos que usam óculos?`, c: '30%', w: ['12%', '28%', '40%'],
      e: `12/40 = 0,30 = <b>30%</b>.` },
    { id: 'c12-26', n: 'Estilo ENEM', q: `Um produto teve aumento de 10% e, no mês seguinte, desconto de 10%. Em relação ao preço original, o preço final:`, c: 'Ficou 1% menor', w: ['Voltou a ser o mesmo', 'Ficou 1% maior', 'Ficou 10% menor'],
      e: `Fatores: 1,10 · 0,90 = 0,99. O preço final é 99% do original, ou seja, <b>1% menor</b>. Exemplo: 100 → 110 → 99.` }
  ]
});
