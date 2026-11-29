export type LessonSource={
 title:string;question:string;options:readonly string[];correct:number;
 example:string;body?:string;explain?:string;feedback?:string;module?:string;
};
export type ExerciseItem={
 question:string;options:string[];correct:number;explanation:string;
 sourceTitle:string;kind:"original"|"aplicacao"|"conceito"|"calculado";
 sourceIndex:number;
 level?:"fundamentos"|"aprofundado";
};
/** Integridade estrutural: ainda exige conferência editorial do conhecimento. */
export function isValidExercise(q:Pick<ExerciseItem,"question"|"options"|"correct"|"explanation">):boolean{
 const norm=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().replace(/\s+/g," ").toLowerCase();
 if(q.question.trim().length<16||q.options.length<3||!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length)return false;
 if(!q.options[q.correct]||q.explanation.trim().length<24)return false;
 if(q.options.some(o=>!o||!o.trim()))return false;
 return new Set(q.options.map(norm)).size===q.options.length;
}
function order(indices:number[],seed:number){
 if(!indices.length)return [];
 const offset=Math.abs(seed)%indices.length;
 return [...indices.slice(offset),...indices.slice(0,offset)];
}
function numberQuestion(question:string,answer:number,wrong1:number,wrong2:number,explanation:string,sourceIndex=0):ExerciseItem{
 const answers=[answer,wrong1,wrong2];
 // Nunca exibir alternativas numericamente iguais.
 let offset=1;
 while(new Set(answers).size!==3&&offset<20){answers[1]=answer+offset;answers[2]=answer-offset;offset++;}
 const position=Math.abs(Math.trunc(answer+wrong1+wrong2))%3;
 const choices=[...answers.slice(position),...answers.slice(0,position)].map(String);
 return {question,options:choices,correct:(3-position)%3,explanation,sourceTitle:"Exercício calculado",kind:"calculado",sourceIndex,level:"fundamentos"};
}
function calculatedMath(topic:string,n:number,seed:number):ExerciseItem|null{
 const a=2+(n*7+seed)%43,b=1+(n*5+seed)%19,c=1+(n*7+seed)%17,d=3+(n*11+seed)%31;
 const variant=n%6;
 if(topic==="Matrizes e determinantes"){
  if(variant===0){const ans=a*d-b*c;return numberQuestion(`Calcule o determinante de A = [[${a},${b}],[${c},${d}]].`,ans,ans+b,ans+c,`Para uma matriz 2×2, det(A) = ad − bc = ${a}×${d} − ${b}×${c} = ${ans}.`);}
  if(variant===1)return numberQuestion(`Na matriz A = [[${a},${b}],[${c},${d}]], qual é o elemento a₂₁?`,c,b,d,`O primeiro índice indica a linha, e o segundo, a coluna. a₂₁ = ${c}.`);
  if(variant===2){const ans=a+d;return numberQuestion(`Qual é o traço (soma da diagonal principal) de [[${a},${b}],[${c},${d}]]?`,ans,a+b,c+d,`Os termos da diagonal principal são ${a} e ${d}. O traço vale ${a} + ${d} = ${ans}.`);}
  if(variant===3){const ans=a+b;return numberQuestion(`Se A = [[${a},${b}],[${c},${d}]] e B = [[${b},${a}],[${d},${c}]], quanto vale (A+B)₁₁?`,ans,a*b,b*c,`Some os elementos da linha 1, coluna 1: ${a} + ${b} = ${ans}.`);}
  if(variant===4){const ans=2*b;return numberQuestion(`Para A = [[${a},${b}],[${c},${d}]], determine o elemento (2A)₁₂.`,ans,2*c,2*d,`A multiplicação escalar dobra cada entrada. (2A)₁₂ = 2×${b} = ${ans}.`);}
  return numberQuestion(`A = [[${a},${b}],[${c},${d}]]. Na matriz transposta Aᵀ, quanto vale o elemento a₁₂?`,c,b,a,`Transpor troca linhas e colunas. Aᵀ₁₂ = A₂₁ = ${c}.`);
 }
 if(topic==="Porcentagem"){const pct=5*(1+n%16),value=20*(2+(n*7+seed)%211),answer=pct*value/100;return numberQuestion(`Calcule ${pct}% de ${value}.`,answer,answer+value/20,answer+pct,`Multiplique ${value} por ${pct}/100: resultado = ${answer}.`);}
 if(topic==="Sistemas lineares"){const x=1+n%19,y=1+(n*7+seed)%23;return numberQuestion(`No sistema x + y = ${x+y} e x − y = ${x-y}, qual é o valor de x?`,x,y,x+y,`Somando as equações, 2x = ${2*x}; portanto x = ${x}.`);}
 if(topic==="Álgebra"||topic==="Equações e inequações"){const x=1+n%11,coef=2+n%7,intercept=1+(n*3+seed)%12;return numberQuestion(`Resolva a equação ${coef}x + ${intercept} = ${coef*x+intercept}.`,x,x+1,x+2,`Isolando a variável: ${coef}x = ${coef*x}; logo x = ${x}.`);}
 if(topic==="Funções"||topic==="Função afim"){const x=1+n%12,coef=2+n%7;const ans=coef*x+b;return numberQuestion(`Para f(x) = ${coef}x + ${b}, calcule f(${x}).`,ans,coef+b,ans+x,`Substitua x por ${x}: f(${x}) = ${coef}×${x} + ${b} = ${ans}.`);}
 if(topic==="Geometria espacial"){const h=2+n%13,ans=a*d*h;return numberQuestion(`Um paralelepípedo retângulo mede ${a} cm, ${d} cm e ${h} cm. Qual é seu volume em cm³?`,ans,a*d,2*(a*d+a*h+d*h),`Volume = comprimento × largura × altura = ${a} × ${d} × ${h} = ${ans} cm³.`);}
 if(topic==="Geometria"){const ans=a*d;return numberQuestion(`Um retângulo tem base ${a} cm e altura ${d} cm. Qual é a sua área, em cm²?`,ans,2*(a+d),a+d,`Área do retângulo = base × altura = ${a}×${d} = ${ans} cm².`);}
 if(topic==="Razões e proporções"){const unit=2+n%17,qty=2+n%13,price=unit*qty,target=qty+2+n%9;return numberQuestion(`Se ${qty} unidades custam R$ ${price}, quanto custam ${target} unidades ao mesmo preço unitário?`,unit*target,unit*target+unit,price,`Preço unitário = ${price}/${qty} = ${unit}. Multiplique por ${target}: R$ ${unit*target}.`);}
 if(topic==="Progressões PA e PG"){const start=a,step=b,index=2+n%15,ans=start+(index-1)*step;return numberQuestion(`Uma progressão aritmética começa em ${start} e tem razão ${step}. Qual é o termo de posição ${index}?`,ans,ans+step,ans-step,`Use aₙ = a₁ + (n − 1)r: ${start} + (${index} − 1) × ${step} = ${ans}.`);}
 if(topic==="Potenciação e radiciação"){const base=2+n%18,exp=2+n%3,ans=base**exp;return numberQuestion(`Calcule ${base} elevado à potência ${exp}.`,ans,base*(exp+1),ans+base,`Multiplique ${base} por si mesmo ${exp} vezes: ${ans}.`);}
 if(topic==="Probabilidade"){const red=1+n%15,blue=1+(n*7+seed)%17,total=red+blue;return numberQuestion(`Uma urna contém ${red} bolas vermelhas e ${blue} azuis. Quantos resultados elementares equiprováveis existem ao retirar uma única bola, distinguindo cada bola individualmente?`,total,red,blue,`Cada bola individual corresponde a um resultado elementar. Total = ${red} + ${blue} = ${total}.`);}
 if(topic==="Estatística"){const x=a*3,y=b*3,z=c*3;const ans=(x+y+z)/3;return numberQuestion(`Qual é a média aritmética de ${x}, ${y} e ${z}?`,ans,ans+3,ans-3,`Some os valores e divida por 3: (${x} + ${y} + ${z})/3 = ${ans}.`);}
 return null;
}
const supplementalEditorial:string[][]=[["Português","Gramática","Em “Os alunos chegaram cedo”, qual é o sujeito?","Os alunos","chegaram","cedo","O sujeito é o grupo nominal que concorda com o verbo."],["Português","Gramática","Em “Ela comprou livros”, qual é o objeto direto?","livros","Ela","comprou","Livros completa o sentido do verbo comprar sem preposição obrigatória."],["Português","Interpretação","Leia: “Apesar da chuva, a feira ocorreu.” Que relação a expressão inicial estabelece?","Concessão","Causa","Finalidade","A chuva é uma circunstância contrária à expectativa de realização da feira."],["Português","Redação","Qual recurso sustenta uma tese em um texto argumentativo?","Evidência pertinente","Repetição sem justificativa","Mudança arbitrária de assunto","Evidências pertinentes dão sustentação ao raciocínio argumentativo."],["Português","Literatura","Um narrador que participa dos acontecimentos como personagem é classificado como quê?","Narrador-personagem","Narrador externo necessariamente onisciente","Autor biográfico necessariamente","O narrador-personagem integra o universo narrado."],["História","História antiga","Qual instituição política romana reunia magistrados e antigos magistrados e exercia grande influência na República?","Senado","Feudo","Parlamento inglês","O Senado romano influenciava decisões políticas e administrativas da República."],["História","História do Brasil","Qual lei aboliu juridicamente a escravidão no Brasil em 1888?","Lei Áurea","Lei de Terras","Lei do Ventre Livre","A Lei Áurea extinguiu juridicamente a escravidão em 13 de maio de 1888."],["História","História moderna","Qual transformação está associada à primeira Revolução Industrial britânica?","Mecanização da produção têxtil","Fim imediato do trabalho assalariado","Retorno generalizado ao feudalismo","A mecanização têxtil foi central na industrialização britânica inicial."],["Geografia","Clima","Por que áreas costeiras tendem a ter menor amplitude térmica diária que áreas continentais semelhantes?","Inércia térmica da água","Ausência de radiação solar","Inexistência de ventos","A água aquece e esfria mais lentamente que a superfície terrestre."],["Geografia","Geopolítica","O que caracteriza uma zona de livre comércio?","Redução de barreiras comerciais entre membros","Moeda única obrigatória","Governo único obrigatório","A zona de livre comércio reduz barreiras internas sem exigir moeda ou governo comuns."],["Inglês","Gramática","Complete: “She ___ English every day.”","studies","study","studying","No simple present, a terceira pessoa do singular de study é studies."],["Inglês","Vocabulário","Em inglês, qual palavra designa uma biblioteca?","library","bookstore","laboratory","Library significa biblioteca; bookstore significa livraria."],["Inglês","Conversação","Qual resposta é adequada à pergunta “How are you?”","I'm fine, thanks.","It's on the table.","At seven o'clock.","A pergunta solicita uma informação sobre o estado ou bem-estar da pessoa."],["Biologia","Células","Qual organela realiza a maior parte da síntese de ATP na respiração aeróbia de células eucarióticas?","Mitocôndria","Lisossomo","Complexo golgiense","A fosforilação oxidativa ocorre na membrana interna mitocondrial."],["Biologia","Ecologia","Qual é o papel dos decompositores em um ecossistema?","Reciclar nutrientes da matéria orgânica","Produzir energia do nada","Eliminar a necessidade de produtores","Decompositores transformam matéria orgânica e devolvem nutrientes ao ambiente."],["Química","Ligações","Qual interação envolve compartilhamento de pares de elétrons entre átomos?","Ligação covalente","Ligação iônica","Decaimento nuclear","Na ligação covalente há compartilhamento de densidade eletrônica entre átomos."],["Química","Tabela periódica","Qual propriedade determina a identidade de um elemento químico?","Número de prótons","Número de nêutrons","Número de ligações","O número atômico corresponde à quantidade de prótons do núcleo."],["Anatomia","Sistema ósseo","Qual osso constitui a maior parte da estrutura da coxa?","Fêmur","Úmero","Rádio","O fêmur é o osso longo da coxa."],["Anatomia","Sistema muscular","Qual músculo é o principal responsável pela inspiração tranquila?","Diafragma","Bíceps braquial","Masseter","A contração do diafragma aumenta o volume da cavidade torácica."],["Anatomia","Sistema nervoso","Qual estrutura conecta os dois hemisférios cerebrais por fibras comissurais?","Corpo caloso","Hipófise","Medula oblonga","O corpo caloso é a principal comissura entre os hemisférios."],["Anatomia","Sistema circulatório","Qual cavidade cardíaca bombeia sangue para a aorta?","Ventrículo esquerdo","Átrio direito","Ventrículo direito","O ventrículo esquerdo impulsiona sangue para a circulação sistêmica pela aorta."]];
const applicationEditorial:string[][]=[["Física","Mecânica","Um passageiro tende a continuar em movimento quando o ônibus freia. Qual princípio explica isso?","Inércia","Refração","Indução eletromagnética","Pela primeira lei de Newton, a velocidade tende a permanecer constante na ausência de força resultante."],["Física","Energia","Sem resistência do ar, o que acontece com a energia mecânica de um corpo em queda livre?","Permanece constante","Aumenta continuamente","Desaparece no ponto mais baixo","A energia potencial transforma-se em cinética, conservando a energia mecânica."],["Física","Eletricidade","Dois resistores idênticos ligados em paralelo apresentam qual resistência equivalente?","Metade da resistência individual","O dobro da resistência individual","A mesma resistência individual","Para dois resistores iguais em paralelo, 1/Req = 2/R."],["Química","Reações","Em um sistema fechado, qual grandeza se conserva em uma reação química comum?","Massa total","Número de moléculas necessariamente","Volume necessariamente","Os átomos são reorganizados, conservando a massa total em condições químicas usuais."],["Química","Ligações","Por que uma solução aquosa de cloreto de sódio conduz eletricidade?","Possui íons móveis","Possui apenas moléculas neutras imóveis","A água elimina as cargas elétricas","Os íons dissolvidos transportam carga elétrica através da solução."],["Biologia","Genética","Em dominância completa, qual genótipo manifesta o fenótipo recessivo?","aa","Aa","AA","O fenótipo recessivo manifesta-se quando ambos os alelos são recessivos."],["Biologia","Ecologia","Por que geralmente há menos energia disponível nos níveis tróficos superiores?","Parte da energia é dissipada no metabolismo","A energia é criada pelos predadores","Os produtores não realizam metabolismo","A transferência de energia entre níveis é incompleta devido ao metabolismo e às perdas de calor."],["Biologia","Células","Qual processo permite a passagem de água através de uma membrana seletivamente permeável?","Osmose","Tradução","Replicação","A osmose é o movimento de água associado a diferenças de potencial químico através da membrana."],["Português","Gramática","Em “Embora estivesse cansado, estudou”, qual relação a oração subordinada expressa?","Concessão","Finalidade","Consequência","A oração concessiva apresenta um obstáculo que não impede a ação principal."],["Português","Interpretação","Em “O relatório é curto, mas detalhado”, qual relação o conectivo estabelece?","Oposição","Adição simples","Causa","O conectivo mas introduz contraste entre as características apresentadas."],["História","História do Brasil","Qual era uma característica econômica central da produção açucareira colonial brasileira?","Produção voltada à exportação com trabalho escravizado","Industrialização automobilística","Predomínio do trabalho fabril assalariado","A produção açucareira colonial articulava grandes propriedades, exportação e escravização."],["História","História moderna","Qual princípio político foi defendido por Montesquieu para limitar a concentração do poder?","Separação dos poderes","Absolutismo hereditário","Supressão das leis","A separação dos poderes busca limitar abusos mediante distribuição de funções estatais."],["Geografia","Clima","Como o aumento da altitude costuma afetar a temperatura na troposfera?","Tende a reduzi-la","Sempre a eleva","Não produz qualquer efeito","Em condições médias, a temperatura diminui com a altitude na troposfera."],["Geografia","Cartografia","Qual propriedade é preservada localmente pela projeção de Mercator?","Ângulos","Áreas de todos os continentes","Distâncias entre quaisquer pontos","A projeção de Mercator é conforme, preservando ângulos locais, mas distorcendo áreas."],["Inglês","Gramática","Complete: “If I had more time, I ___ travel.”","would","will","am","A segunda condicional combina if com passado simples e would na oração principal."],["Inglês","Vocabulário","Qual é o significado de “actually” em português?","Na verdade","Atualmente","Eventualmente","Actually significa na verdade; atualmente costuma ser currently."],["Anatomia","Sistema circulatório","Qual vaso transporta sangue do ventrículo direito em direção aos pulmões?","Tronco pulmonar","Aorta","Veia cava superior","O tronco pulmonar emerge do ventrículo direito e divide-se nas artérias pulmonares."],["Anatomia","Sistema nervoso","Qual estrutura do neurônio geralmente conduz o impulso para longe do corpo celular?","Axônio","Nucléolo","Dendrito","O axônio conduz potenciais de ação em direção às terminações neuronais."],["Anatomia","Sistema muscular","Qual proteína motora interage com a actina durante a contração muscular?","Miosina","Hemoglobina","Colágeno","As cabeças de miosina interagem com actina e utilizam ATP no ciclo de pontes cruzadas."],["Anatomia","Sistema ósseo","Qual tipo celular realiza a reabsorção da matriz óssea?","Osteoclasto","Osteoblasto","Condrócito","Osteoclastos reabsorvem tecido ósseo durante a remodelação."]];
function calculatedScience(subject:string,topic:string,n:number,seed:number):ExerciseItem|null{
 const a=2+(n*7+seed)%39,b=2+(n*11+seed)%23;
 if(subject==="Física"&&topic==="Energia"){const mass=a,height=b,ans=mass*10*height;return numberQuestion(`Um objeto de massa ${mass} kg está a ${height} m de altura. Adote g = 10 m/s². Qual sua energia potencial gravitacional em joules em relação ao solo?`,ans,mass*height,ans+10,`E = mgh = ${mass} × 10 × ${height} = ${ans} J.`);}
 if(subject==="Física"&&topic==="Eletricidade"){return numberQuestion(`Um resistor ôhmico de ${a} ohms conduz corrente de ${b} A. Qual a tensão em volts?`,a*b,a+b,a*b+b,`Lei de Ohm: U = RI = ${a} × ${b} = ${a*b} V.`);}
 if(subject==="Física"&&topic==="Óptica"){return numberQuestion(`Um objeto está a ${a} cm de um espelho plano. Qual a distância entre o objeto e sua imagem, em cm?`,2*a,a,3*a,`A imagem está à mesma distância atrás do espelho. A separação é 2 × ${a} = ${2*a} cm.`);}
 if(subject==="Química"&&topic==="Átomos"){return numberQuestion(`Um átomo neutro possui ${a} prótons e ${b} nêutrons. Qual seu número de massa?`,a+b,a,b,`Número de massa = prótons + nêutrons = ${a} + ${b} = ${a+b}.`);}
 if(subject==="Geografia"&&topic==="Cartografia"){return numberQuestion(`Em um mapa de escala 1:100000, dois pontos distam ${a} cm. Qual a distância real em quilômetros?`,a,a*10,a+1,`Cada centímetro representa 100000 cm, ou 1 km. Logo, ${a} cm representam ${a} km.`);}
 if(subject==="Física"&&topic==="Mecânica"){
 const distance=a*b;return numberQuestion(`Um móvel percorre ${distance} metros em ${b} segundos. Qual é sua velocidade média em m/s?`,a,distance,b,`Velocidade média escalar = distância percorrida / tempo = ${distance}/${b} = ${a} m/s.`);
 }
 if(subject==="Química"&&/estequiometria/i.test(topic)){
 const mol=a, mass=18*mol;return numberQuestion(`Considerando a massa molar da água igual a 18 g/mol, qual é a massa em gramas de ${mol} mol de água?`,mass,mol,mass+18,`Massa = quantidade de matéria × massa molar = ${mol} × 18 = ${mass} g.`);
 }
 if(subject==="Biologia"&&topic==="Genética"){
 const offspring=4*a;return numberQuestion(`Em um cruzamento Aa × Aa, com segregação mendeliana, quantos indivíduos aa são esperados estatisticamente entre ${offspring} descendentes?`,a,2*a,3*a,`A proporção esperada de aa é 1/4. Assim, ${offspring}/4 = ${a}. Trata-se de uma expectativa, não de uma garantia.`);
 }
 return null;
}
export function buildExercises(lessons:LessonSource[],requested:number,seed:number,focusIndices?:number[],subject?:string,topic?:string):ExerciseItem[]{
 if(!lessons.length&&!subject)return [];
 const all=lessons.map((_,i)=>i),selected=focusIndices?.length?focusIndices.filter(i=>i>=0&&i<lessons.length):all;
 const first=order(selected,seed);
 const remaining=order(all.filter(i=>!selected.includes(i)),seed+1);
 const result:ExerciseItem[]=[];const seen=new Set<string>();
 function add(item:ExerciseItem){
  const key=item.question.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
  if(!isValidExercise(item)||seen.has(key))return;
  result.push(item);seen.add(key);
 }
 function originals(indices:number[]){
  for(const i of indices){const l=lessons[i];if(l.correct<0||l.correct>=l.options.length)continue;
   add({question:l.question,options:[...l.options],correct:l.correct,explanation:l.feedback||l.example+" "+(l.body||l.explain||""),sourceTitle:l.title,kind:"original",sourceIndex:i});
  }
 }
 originals(first);
 for(const [sub,t,question,correct,wrong1,wrong2,explanation] of [...supplementalEditorial,...applicationEditorial]){if(sub!==subject||t!==topic)continue;const choices=[correct,wrong1,wrong2];const shift=Math.abs(seed)%3;add({question,options:[...choices.slice(shift),...choices.slice(0,shift)],correct:(3-shift)%3,explanation,sourceTitle:"Banco complementar Eduverso — "+t,kind:"original",sourceIndex:-1,level:applicationEditorial.some(row=>row[2]===question)?"aprofundado":"fundamentos"});}
 if(result.length<requested&&subject){
  for(let i=0;i<requested*6&&result.length<requested;i++){
   const q=subject==="Matemática"?calculatedMath(topic||"",i+Math.abs(seed)*59,Math.abs(seed)%97):calculatedScience(subject,topic||"",i+Math.abs(seed)*59,Math.abs(seed)%97);
   if(q)add(q);
  }
 }
 // Não gerar perguntas de memorização artificial sobre o próprio texto da aula.
 if(result.length<requested)originals(remaining);
 return result.slice(0,requested);
}
