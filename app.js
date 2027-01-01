// ===================== storage =====================
const KEY = 'sdeLoopPrep.v1';
const store = Object.assign({solved:{}, review:{}, notes:{}, stories:{}, checklist:{}, dark:false}, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(store));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ===================== tabs & dark mode =====================
function show(id){
  document.querySelectorAll('section.tab').forEach(s => s.classList.toggle('active', s.id === id));
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  history.replaceState(null, '', '#' + id);
  window.scrollTo(0, 0);
}
document.querySelectorAll('#nav button').forEach(b => b.onclick = () => show(b.dataset.tab));
if (location.hash && document.getElementById(location.hash.slice(1))) show(location.hash.slice(1));
if (store.dark) document.body.classList.add('dark');
document.getElementById('darkBtn').onclick = () => { store.dark = document.body.classList.toggle('dark'); save(); };

// ===================== Leadership Principles =====================
const LPS = [
  {n:'Customer Obsession', top:true, d:'Start with the customer and work backwards. Earn and keep customer trust.',
   probe:'Do you know who your customer is (internal users count)? Did you change something because of their feedback?',
   q:['Tell me about a time you went above and beyond for a customer.','Describe a time you used customer feedback to change a product or process.','Tell me about a time you had to balance customer needs against a deadline or technical constraint.']},
  {n:'Ownership', top:true, d:'Pense no longo prazo, aja em nome da empresa inteira e nunca diga "isso não é meu trabalho".',
   probe:'Você assumiu algo fora do seu escopo? Levou até o fim?',
   q:['Conte sobre uma vez em que você assumiu algo importante fora da sua área de responsabilidade.','Descreva uma vez em que você viu um problema sem dono e resolveu.','Conte sobre uma vez em que você escolheu um ganho de longo prazo em vez de uma vitória rápida.',
      'Conte sobre uma vez em que você cometeu um erro. O que você fez a respeito?','Conte sobre algo que você continuou melhorando depois do lançamento.'],
   mention:['A lacuna: o que estava quebrado ou sem dono, e por que ninguém mais ia resolver',
      'Que você <b>escolheu</b> entrar (não foi atribuído) e o que isso te custou (tempo, outras tarefas)',
      'A escolha de longo prazo: a solução durável em vez do remendo rápido, e o trade-off que você aceitou',
      'O acompanhamento depois do lançamento: monitoramento, correção dos seus próprios bugs, documentação, uma passagem de bastão limpa',
      'Para um erro: assuma em uma frase, conte a correção e depois o <b>mecanismo</b> que impede que aconteça de novo',
      'Pensar além do seu time: segurança, custo, a próxima pessoa que vai manter aquilo'],
   avoid:['"Não era decisão minha" / "meu gestor mandou"','Terminar a história no dia do lançamento','Culpar outro time pelo problema'],
   followups:['Por que você assumiu isso em vez de escalar?','O que você teve que deixar de lado para fazer isso?','O que acontece com isso agora se você sair?','O que você faria diferente?'],
   ideas:['<b>Deploys do ISM Hub apagando trabalho não enviado:</b> outros deploys a partir da mainline sobrescreveram suas mudanças no beta. Você criou uma checagem antes de cada deploy (fetch, rebase, confirmar que a versão do beta é ancestral) para que isso não aconteça de novo sem ninguém perceber. Boa história de "erro → mecanismo".',
      '<b>Slack → S3 appender:</b> você parou o seu próprio projeto ao descobrir que ele precisava de uma permissão de alto risco no Slack, apagou a stack e mudou para um design mais seguro (o app de upload de rebates). Isso é colocar segurança acima de entregar.',
      '<b>Lambda de transformação dos rebates:</b> você construiu, depois substituiu por um job agendado no Datanet e apagou a Lambda, e o time ficou com uma coisa a menos para manter. Isso é pensar no longo prazo.',
      '<b>Scrape do buy box:</b> você mediu que a AWS Lambda era bloqueada em cerca de 93% das vezes e recomendou a solução de verdade (conseguir acesso à tabela) em vez de brigar com os bloqueios.']},
  {n:'Invent and Simplify', d:'Look for new ideas everywhere; simplify; accept being misunderstood for long periods.',
   probe:'Did you find a simpler or more creative way than the obvious one?',
   q:['Tell me about the most innovative thing you\'ve built or done.','Describe a time you simplified a complex process.','Tell me about a time you automated something manual.']},
  {n:'Are Right, A Lot', d:'Strong judgment and good instincts; seek diverse perspectives and work to disconfirm beliefs.',
   probe:'How did you decide with incomplete data? Did you seek opinions that disagreed with yours?',
   q:['Tell me about a time you made a decision with incomplete information.','Describe a time you were wrong. How did you find out and what did you do?','Tell me about a time you had to choose between two good technical options.']},
  {n:'Learn and Be Curious', top:true, d:'Never done learning; always seek to improve; curious about new possibilities.',
   probe:'How fast do you ramp up on something new? Do you learn outside of what\'s required?',
   q:['Tell me about a time you had to learn a new technology quickly to deliver something.','What\'s the most recent thing you learned on your own, and why?','Describe a time your curiosity led to a better outcome.']},
  {n:'Hire and Develop the Best', d:'Raise the performance bar; recognize talent; coach others.',
   probe:'(Lighter for SDE I.) Did you mentor, teach, or help a teammate grow?',
   q:['Tell me about a time you helped a teammate or classmate improve.','Describe a time you gave someone difficult feedback.']},
  {n:'Insist on the Highest Standards', top:true, d:'Relentlessly high standards; don\'t let defects travel downstream; fix things so they stay fixed.',
   probe:'Did you refuse to ship something below the bar? Testing, code review, quality?',
   q:['Tell me about a time you were not satisfied with the status quo and raised the bar.','Describe a time you pushed back because the quality wasn\'t good enough.','Tell me about a time you added tests, monitoring, or a mechanism to prevent a repeat issue.']},
  {n:'Think Big', d:'Create and communicate a bold direction that inspires results.',
   probe:'Did you propose something bigger than the immediate task?',
   q:['Tell me about a time you proposed a bold idea. What happened?','Describe a project where you looked beyond the immediate requirements.']},
  {n:'Bias for Action', top:true, d:'Speed matters; many decisions are reversible and don\'t need extensive study; calculated risk taking.',
   probe:'Did you act with incomplete data when it was reversible? How did you manage the risk?',
   q:['Tell me about a time you had to make a quick decision without all the data.','Describe a time you took a calculated risk.','Tell me about a time you unblocked yourself instead of waiting.']},
  {n:'Frugality', d:'Accomplish more with less; constraints breed resourcefulness.',
   probe:'Did you deliver with limited time, budget, or people?',
   q:['Tell me about a time you delivered with very limited resources.','Describe a time you reduced cost or reused something instead of building new.']},
  {n:'Earn Trust', top:true, d:'Listen attentively, speak candidly, treat others respectfully; be self-critical.',
   probe:'Do you admit mistakes? How do you handle relationships under stress?',
   q:['Tell me about a time you made a mistake. How did you communicate it?','Describe a time you had to build trust with a new team or stakeholder.','Tell me about a time you received critical feedback.']},
  {n:'Dive Deep', top:true, d:'Operate at all levels, stay connected to details, audit frequently; no task is beneath you.',
   probe:'Did you find the root cause using data? Can you go 3 levels deep into the technical details?',
   q:['Tell me about the hardest bug you\'ve ever fixed.','Describe a time you used data to find the root cause of a problem.','Tell me about a time a metric or report looked wrong and you dug into it.']},
  {n:'Have Backbone; Disagree and Commit', top:true, d:'Respectfully challenge decisions you disagree with; once decided, commit wholly.',
   probe:'Did you disagree with data and respect? Did you commit once the decision was made, even if it went the other way?',
   q:['Tell me about a time you disagreed with your manager or team.','Describe a time you committed to a decision you disagreed with.','Tell me about a time you convinced others to change direction.']},
  {n:'Deliver Results', top:true, d:'Foque nos inputs que importam e entregue com qualidade e no prazo; supere os obstáculos que aparecerem.',
   probe:'Você cumpriu o prazo? Como lidou com os obstáculos e com a priorização?',
   q:['Conte sobre uma vez em que você entregou com um prazo apertado.','Descreva uma vez em que você enfrentou um obstáculo grande em um projeto. Como superou?','Conte sobre uma vez em que você teve que priorizar entre tarefas concorrentes.',
      'Conte sobre uma vez em que você perdeu um prazo ou uma meta. O que aconteceu?','Conte sobre o seu projeto de maior impacto. Como você mediu esse impacto?'],
   mention:['O objetivo, o prazo e <b>quem estava esperando</b> por aquilo (o cliente ou o time)',
      'Como você priorizou: o que cortou ou adiou para cumprir a data, e por que essa foi a decisão certa',
      'O obstáculo, e o que você fez na hora (não "a gente esperou")',
      'Como você manteve a qualidade andando rápido: testes, checagens de paridade, beta antes de prod',
      'O resultado <b>em números</b> (horas economizadas, usuários, dias até o lançamento, % de acurácia), e quem usa hoje',
      'Um aprendizado: o que você faria diferente da próxima vez'],
   avoid:['Um resultado que é só "foi entregue"','Perder o prazo sem explicar o que você mudou depois','"A gente" em todos os passos: diga o que <b>você</b> fez'],
   followups:['Qual foi o trade-off mais difícil?','Como você soube que funcionou? Qual métrica?','O que teria acontecido se você tivesse perdido a data?','Quem mais estava envolvido, e qual foi a sua parte?'],
   ideas:['<b>Lançamento do IBO ISM Hub + MCP:</b> você entregou as visões de OOS, Inventory e Buying no beta, depois lançou o servidor MCP (10/12) com testes de paridade para os números baterem com o app. Isso é entregar com qualidade.',
      '<b>PO Email Tracker:</b> você colocou o layout GATE em prod (5.0.3, 21/10). Leve o tempo economizado por semana e quantas POs ele acompanha.',
      '<b>Aba GATE Selection Funnel:</b> você lançou a visão de Active vendors e o WoW de 4 semanas em prod em 19/10. Se os deploys ficaram sobrescrevendo um ao outro, esse é o seu obstáculo.',
      'Antes da entrevista, anote os números reais de cada um: usuários, horas economizadas, datas de lançamento.']},
  {n:'Strive to be Earth\'s Best Employer', d:'Create a safer, more productive, diverse and just work environment; lead with empathy.',
   probe:'(Rare for SDE I.) How do you support teammates?',
   q:['Tell me about a time you helped make your team a better place to work.']},
  {n:'Success and Scale Bring Broad Responsibility', d:'Be humble and thoughtful about secondary effects of actions.',
   probe:'(Rare for SDE I.) Did you consider wider impact (privacy, security, community)?',
   q:['Tell me about a time you considered the broader impact of a technical decision.']},
];
const LOOP_LPS = ['Deliver Results', 'Ownership'];
// Exemplos de respostas STAR montados a partir dos projetos do estágio. [Colchetes] = preencha com os seus números reais.
const SAMPLE_ANSWERS = {
  "Deliver Results": [
    {
      "title": "Lançando o servidor MCP do IBO ISM Hub",
      "q": "Conte sobre o seu projeto de maior impacto. / Uma vez em que você entregou sob pressão.",
      "s": "Os vendor managers e o meu mentor queriam consultar os números do IBO ISM Hub (out of stock, inventário, POs abertas) pelos assistentes de IA. O único jeito era uma skill pessoal que eu tinha criado, e ela dependia do meu perfil de admin, então mais ninguém conseguia usar.",
      "t": "Eu fiquei responsável por construir um servidor MCP somente leitura que o time inteiro pudesse instalar, com números exatamente iguais aos do app ISM Hub.",
      "a": "Dividi o trabalho em fases para entregar algo útil primeiro: a v1 cobriu as abas mais usadas (Inbound, Inventory, Unhealthy, OOS), e as abas de Buying e Sales Projection vieram depois. Em vez de reescrever a lógica, li os mesmos arquivos de dados que o app gera, para que os dois sempre mostrem os mesmos dados. Depois escrevi um teste de paridade que compara cada número com o código do próprio app, e só lancei quando ele passou em 533 de 533 checagens. Também pedi um role novo, com privilégio mínimo, que só consegue ler exatamente esses arquivos. Quando o build quebrou por causa de bibliotecas do Midway que só existem no Brazil, eu [como você destravou] em vez de esperar.",
      "r": "Entrou no ar em 10/12 com 5 ferramentas, uma por aba do app. [N] usuários piloto agora fazem perguntas como \"quais dos meus vendors têm OOS sem PO aberta\" em linguagem natural, sem depender de mim. [Adicione: tempo economizado por pergunta/semana].",
      "learn": "Escrever os testes de paridade antes de qualquer código das ferramentas foi o que me deixou andar rápido sem perder a confiança nos números. Eu faria isso de novo desde o primeiro dia."
    },
    {
      "title": "Mantendo o envio diário de e-mails de PO quando o agendador parou",
      "q": "Descreva um obstáculo grande e como você superou.",
      "s": "O PO Email Tracker envia e-mails de PO para as nossas trading companies todo dia útil. Em 04/11 o agendador em que ele rodava (Kiro Crew) parou de funcionar, antes mesmo de a execução começar.",
      "t": "Garantir que nenhum dia fosse perdido e voltar a rodar automaticamente, sem arriscar um e-mail errado para um parceiro externo.",
      "a": "No mesmo dia rodei manualmente para nada atrasar (1 PO nova, nada enviado errado). Depois tirei o workspace da ferramenta antiga e recriei a execução diária como um job headless do Claude no Agendador de Tarefas do Windows, de segunda a sexta. Como o envio é irreversível e vai para endereços externos reais, projetei para ele nunca enviar sozinho: ele prepara a fila e me reporta no Slack, e o envio ainda precisa do OK de uma pessoa. Na manhã seguinte ele falhou. Não só rodei de novo: achei a causa raiz (comandos de shell encadeados estavam sendo rejeitados) e adicionei uma regra às instruções da execução para não acontecer de novo.",
      "r": "A execução voltou a ser automática em [1–2] dias, sem nenhum dia perdido, e roda todo dia útil desde [data]. [Adicione: POs tratadas por semana].",
      "learn": "Para qualquer coisa que manda e-mail para parceiros, eu coloco as proteções antes da automação."
    },
    {
      "title": "Corrigindo 17 inconsistências antes de uma grande reestruturação",
      "q": "Conte sobre uma vez em que você teve que priorizar entre tarefas concorrentes.",
      "s": "O ISM Hub ia passar de 7 abas para 5, mas uma revisão encontrou 17 lugares em que a mesma métrica era calculada de jeitos diferentes (por exemplo, três totais diferentes de \"PO aberta\" e dois formatos de rótulo de semana).",
      "t": "Decidir o que corrigir primeiro para que a reestruturação não copiasse os números errados para as abas novas.",
      "a": "Ordenei os problemas pelo quanto eles mudavam números que as pessoas usam para decidir. O book de POs abertas e os rótulos de semana vieram primeiro, porque alimentam as decisões de compra. Para cada um escolhi uma única definição e documentei: um só book de POs em todo lugar e um só formato de semana (W49'26). Investiguei dois dos problemas e mostrei que eram alarmes falsos causados por dados em cache desatualizados, então não perdemos tempo com eles. Quando decidimos que POs paradas (mais de 60 dias de atraso) deviam sair dos totais, lancei a mudança no app e no MCP no mesmo dia, para eles nunca divergirem.",
      "r": "[N] de 17 corrigidas antes da reestruturação, 2 fechadas como alarme falso, e o app e o MCP continuaram em paridade.",
      "learn": "Corrigir as definições antes do layout evitou que a gente reconstruísse as abas novas duas vezes."
    }
  ],
  "Ownership": [
    {
      "title": "Impedindo que um deploy apagasse o trabalho do outro",
      "q": "Conte sobre uma vez em que você cometeu um erro. / Algo que não tinha dono.",
      "s": "Duas pessoas faziam deploy dos mesmos apps no Harmony (GATE e ISM Hub). Em outubro a minha aba nova de Selection Funnel sumiu minutos depois do meu deploy, porque outra pessoa do time fez deploy de novo a partir da mainline. Depois aconteceu de novo no ISM Hub (3.0.33 e 3.0.34).",
      "t": "Consertar o processo não era trabalho de ninguém, mas estava custando trabalho para as duas pessoas, e parte da causa eram as minhas próprias mudanças não enviadas.",
      "a": "Primeiro assumi a minha parte: o meu trabalho estava em uma branch que mais ninguém via. Depois escrevi uma checagem que rodo antes de todo deploy: fetch, rebase na mainline, ver qual versão está no ar no beta e confirmar que ela está incluída no que vou publicar. Se não estiver, eu paro. Também propus a solução de verdade, fazer merge na mainline para existir uma única fonte da verdade, e conversei com a outra pessoa sobre a ordem dos nossos deploys. Nada do trabalho dela se perdeu.",
      "r": "Todo deploy desde a 3.0.37 passou pela checagem, com [0] mudanças perdidas desde então.",
      "learn": "Boa intenção (\"vou tomar cuidado\") não é correção. Uma checagem que roda toda vez é."
    },
    {
      "title": "Desligando o meu próprio bot do Slack por um risco de segurança",
      "q": "Conte sobre uma vez em que você escolheu o longo prazo em vez de uma vitória rápida.",
      "s": "O time subia correções de rebates manualmente, então criei um bot do Slack que adiciona os arquivos enviados ao CSV de rebates no S3. Ele já estava no ar e funcionando.",
      "t": "Antes do lançamento descobri que o bot precisava de uma permissão do Slack para ler o histórico do canal privado (groups:history), que o AppSec classifica como alto risco.",
      "a": "Lançar teria sido mais rápido, mas decidi que o risco para o time não valia a pena. Apaguei a stack e construí um pequeno app web no Harmony: requisições assinadas (SigV4), acesso só para o nosso time via Bindles, backup automático antes de cada escrita, e um log de auditoria com uma aba de Histórico para qualquer pessoa ver quem mudou o quê.",
      "r": "O time agora atualiza os rebates por conta própria [N vezes/semana], com trilha de auditoria completa e sem nenhuma permissão de alto risco.",
      "learn": "Hoje eu confiro as permissões que um design precisa no primeiro dia, antes de construir."
    },
    {
      "title": "Apagando uma Lambda que eu tinha acabado de construir",
      "q": "Descreva uma vez em que você simplificou algo pensando no longo prazo.",
      "s": "Os dados de rebates precisavam chegar às tabelas do Datanet depois de cada upload. Alguém sugeriu uma Lambda para disparar a transformação, e eu construí e publiquei.",
      "t": "Decidir o que o time teria que manter no longo prazo.",
      "a": "Comparei com agendar a transformação e o load que já existiam no Datanet para rodar todo dia. Atualização diária bastava para todos os jobs que leem a tabela, e uma Lambda é mais uma coisa para monitorar e consertar. Confirmei que os dois caminhos davam o mesmo resultado (777 linhas), mudei para o agendamento diário e apaguei a Lambda no mesmo dia. Guardei o código e um backup caso um dia a gente precise de atualização mais frequente que diária.",
      "r": "Uma peça a menos, sem nenhuma mudança para os [12] jobs que leem a tabela.",
      "learn": "Não mantenho algo só porque já construí."
    },
    {
      "title": "Dizendo não a uma gambiarra",
      "q": "Conte sobre uma vez em que você levantou uma preocupação / fez o certo em vez do fácil.",
      "s": "A gente queria o vendedor do buy box de cerca de 3.000 ASINs do IBO toda noite, e o plano era fazer scrape a partir da AWS.",
      "t": "Encontrar um jeito que funcione e seja sustentável.",
      "a": "Testei primeiro. A partir da AWS, 14 de 15 requisições foram bloqueadas. Espalhar as requisições por vários IPs teria \"funcionado\", mas isso é contornar a proteção contra bots, então recusei. Documentei os números e recomendei a solução de verdade: pedir acesso às tabelas que já têm os dados de buy box.",
      "r": "[Resultado: acesso solicitado / decisão tomada]. O time não construiu algo frágil que ia quebrar ou ser bloqueado.",
      "learn": "Meça antes de construir e resolva a causa raiz."
    }
  ]
};
document.getElementById('lpList').innerHTML = LPS.map((lp, i) => [lp, i]).filter(([lp]) => LOOP_LPS.includes(lp.n)).map(([lp, i]) => `
  <details ${lp.top ? '' : ''}>
    <summary>${lp.top ? '⭐ ' : ''}${esc(lp.n)}</summary>
    <p>${esc(lp.d)}</p>
    <p><b>O que investigam:</b> ${esc(lp.probe)}</p>
    <b>Perguntas de exemplo</b>
    <ul class="lp-q">${lp.q.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${lp.mention ? `<b>💬 O que mencionar na resposta</b><ul>${lp.mention.map(x => `<li>${x}</li>`).join('')}</ul>
    <b>🚫 Evite</b><ul>${lp.avoid.map(x => `<li>${x}</li>`).join('')}</ul>
    <b>🔎 Follow-ups esperados</b><ul class="lp-q">${lp.followups.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <b>💡 Ideias de histórias do seu estágio</b><ul>${lp.ideas.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${(SAMPLE_ANSWERS[lp.n] || []).length ? `<b>📝 Exemplos de resposta</b> <span class="count">(preencha os [colchetes] com os seus números reais antes de usar)</span>
    ${SAMPLE_ANSWERS[lp.n].map(a => `<details class="sample"><summary>${esc(a.title)}</summary>
      <p><i>Serve para: ${esc(a.q)}</i></p>
      <p><b>S:</b> ${esc(a.s)}</p><p><b>T:</b> ${esc(a.t)}</p><p><b>A:</b> ${esc(a.a)}</p>
      <p><b>R:</b> ${esc(a.r)}</p><p><b>Aprendizado:</b> ${esc(a.learn)}</p></details>`).join('')}` : ''}
    <b>Minha história STAR</b> <span class="count">(salva automaticamente)</span>
    <textarea data-lp="${i}" placeholder="S: ...&#10;T: ...&#10;A: (o que eu fiz, passo a passo) ...&#10;R: (números + o que eu aprendi) ...">${esc(store.stories[i] || '')}</textarea>
    <p></p>
  </details>`).join('');
document.querySelectorAll('textarea[data-lp]').forEach(t => t.oninput = () => { store.stories[t.dataset.lp] = t.value; save(); });

// ===================== Likely questions =====================
const TOP_BEHAVIORAL = [
  'Tell me about yourself / walk me through your resume.', 'Why Amazon? Why this role?',
  'Tell me about the most challenging project you\'ve worked on.', 'Tell me about a time you failed.',
  'Tell me about a time you disagreed with a teammate or manager.', 'Tell me about a time you missed a deadline.',
  'Tell me about a time you had to learn something new very quickly.', 'Tell me about the hardest bug you fixed.',
  'Tell me about a time you went above and beyond for a customer.', 'Tell me about a time you took ownership of something outside your scope.',
  'Tell me about a time you made a decision without all the data.', 'Tell me about a time you simplified or automated a process.',
  'Tell me about a time you received critical feedback. What did you do?', 'Tell me about a time you made a mistake and how you handled it.',
  'Tell me about a time you had competing priorities.', 'Tell me about a time you had to dive deep into data to solve a problem.',
  'Tell me about a time you raised the quality bar on a project.', 'Tell me about a time you had to convince someone to accept your idea.',
  'Tell me about a time you committed to a decision you disagreed with.', 'Tell me about a time you worked with a difficult person.',
  'Tell me about a time you delivered a project under a tight deadline.', 'Tell me about a time you helped a teammate.',
  'Tell me about a time you took a calculated risk.', 'Tell me about a time you had to work with ambiguous requirements.',
  'Tell me about a time you did more with less (time, people, budget).', 'Tell me about a time you innovated.',
  'Tell me about a time you changed your mind based on new data.', 'Tell me about a time you were proud of the quality of your work.',
  'What would you do differently in your most recent project?', 'Tell me about a time you had to explain something technical to a non-technical person.'
];
const LOOP_BEHAVIORAL = LPS.filter(lp => LOOP_LPS.includes(lp.n)).flatMap(lp => lp.q.map(q => `${lp.n}: ${q}`)).concat([
  'Deliver Results: Conte sobre uma vez em que você entregou um projeto com prazo apertado.',
  'Deliver Results: Conte sobre uma vez em que você perdeu um prazo. O que você fez?',
  'Ownership: Conte sobre uma vez em que você assumiu algo fora do seu escopo.',
  'Ownership: Conte sobre uma vez em que você cometeu um erro e como lidou com ele.'
]);
document.getElementById('topBehavioral').innerHTML = [...new Set(LOOP_BEHAVIORAL)].map(q => `<li>${esc(q)}</li>`).join('');

const HOT = new Set([
  'Two Sum','LRU Cache','Number of Islands','Overlapping Intervals (Merge Intervals)','Trapping Rain Water','Rotting Oranges',
  'Merge K Sorted Linked Lists','Word Ladder','Top K Frequent Elements','K Closest Points to Origin','Reorder Data in Log Files',
  'Search Suggestions System','Topological Sort (Course Schedule II)','Longest Substring Without Repeating Characters',
  'Smallest Window Containing All Characters of Another String','Serialize and Deserialize a Binary Tree',
  'Lowest Common Ancestor in a Binary Tree','Clone a Linked List with Next and Random Pointer','Find Median in a Stream',
  'Word Break','Number of Coins (Coin Change)','Critical Connections in a Network','Minimum Platforms (Meeting Rooms II)',
  'Group Anagrams','Product of Array Except Self','Kth Largest Element (k largest elements)','Balanced Brackets (Valid Parentheses)',
  'Right View of Binary Tree','Binary Tree Maximum Path Sum','Integer to English Words','Most Common Word','Alien Dictionary',
  'Word Search II','Rearrange Characters (Reorganize String)','Minimum Cost of Ropes','Subarray Sum Equals K',
  'Longest Palindromic Substring','Course Schedule (Detect Cycle in a Directed Graph)','Binary Tree Level Order Traversal',
  'All Nodes Distance K in Binary Tree','Insert Delete GetRandom O(1)',
  'Largest Sum Contiguous Subarray (Kadane)','Search in a Sorted and Rotated Array','Merge Two Sorted Lists','Min Stack','Daily Temperatures'
]);

// Which source lists each problem appears in (for problems first added from another source).
// igo = IGotAnOffer SDE 1 guide, lc120 = "Top 120" LeetCode discuss post, lcl1 / lcl2 = the two LeetCode problem lists.
const SOURCE_TAGS = {
  igo: ['Construct Tree from Inorder & Preorder','Topological Sort (Course Schedule II)','Two Sum','3Sum',
    'Best Time to Buy and Sell Stock','Longest Palindromic Substring','Search Suggestions System','Most Common Word',
    'Reverse Nodes in k-Group','Merge Two Sorted Lists','Merge K Sorted Linked Lists','Clone a Linked List with Next and Random Pointer',
    'Number of Islands','Minimum Platforms (Meeting Rooms II)','Search in a Row-wise and Column-wise Sorted Matrix',
    'Min Stack','Trapping Rain Water','Top K Frequent Words','Course Schedule (Detect Cycle in a Directed Graph)'],
  lc120: ['Two Sum','Best Time to Buy and Sell Stock','LRU Cache','Number of Islands','Rearrange Characters (Reorganize String)',
    'Longest Palindromic Substring','Add Two Numbers Represented by Linked Lists','First and Last Occurrences of X','Koko Eating Bananas',
    'Trapping Rain Water','Jump Game II','Group Anagrams','Longest Substring Without Repeating Characters','Merge K Sorted Linked Lists',
    'Stickler Thief (House Robber)','Reverse a Linked List','Top K Frequent Elements','Median of Two Sorted Arrays',
    'Balanced Brackets (Valid Parentheses)','Generate Parentheses','Overlapping Intervals (Merge Intervals)',
    'Smallest Window Containing All Characters of Another String','Stock Buy and Sell (multiple transactions)','Min Stack',
    'Longest Repeating Character Replacement','Next Permutation','Search in a Sorted and Rotated Array',
    'Topological Sort (Course Schedule II)','Minimum Platforms (Meeting Rooms II)','Number of Coins (Coin Change)','Rotting Oranges',
    'Implement Atoi (String to Integer)','Roman Number to Integer','3Sum','Rotate Image','Largest Sum Contiguous Subarray (Kadane)',
    'Unique Paths','Edit Distance','Word Search','Right View of Binary Tree','Kth Largest Element (k largest elements)',
    'Invert Binary Tree','Lowest Common Ancestor in a Binary Tree','Product of Array Except Self','Subarray Sum Equals K',
    'Top K Frequent Words','Reverse Nodes in k-Group','Solve the Sudoku','Combination Sum','N-Queen Problem','Jump Game',
    'Climbing Stairs','Merge Sorted Array','Total Decoding Messages (Decode Ways)','Check for BST (Validate BST)','Word Ladder',
    'Reorder List','Find Minimum in Rotated Sorted Array','Majority Element','Course Schedule (Detect Cycle in a Directed Graph)',
    'Word Search II','Sliding Window Maximum','Check if Two Strings are Anagrams','Find the Missing Number','Alien Dictionary',
    'Integer to English Words','Find the Duplicate Number','Insert Delete GetRandom O(1)','Pacific Atlantic Water Flow',
    'Number of Provinces','Capacity to Ship Packages Within D Days','Max Area of Island','K Closest Points to Origin',
    'ZigZag Tree Traversal','Serialize and Deserialize a Binary Tree','Height of Binary Tree','Root to Leaf Path Sum',
    'Next Greater Element','Single Number','Intersection of Two Linked Lists','Binary Tree Maximum Path Sum','Word Break',
    'Sort an Array of 0s, 1s and 2s (Sort Colors)','Spiral Matrix','Daily Temperatures'],
  lcl1: ['Two Sum','First Unique Character in a String','Evaluate Division (Currency Conversion)','Partition Equal Subset Sum',
    'Pacific Atlantic Water Flow','Longest Repeating Character Replacement','Find All Anagrams in a String'],
  lcl2: ['Clone a Linked List with Next and Random Pointer','Rearrange Characters (Reorganize String)','All Nodes Distance K in Binary Tree',
    'Rotting Oranges','Integer to English Words','LRU Cache','Boundary Traversal of Binary Tree','Find Median in a Stream',
    'Trapping Rain Water','Group Anagrams','Number of Islands','Reorder Data in Log Files','Course Schedule (Detect Cycle in a Directed Graph)',
    'Analyze User Website Visit Pattern','Concatenated Words','Design Tic-Tac-Toe','Sliding Window Maximum','Search Suggestions System',
    'K Closest Points to Origin','Minimum Platforms (Meeting Rooms II)','Word Ladder'],
};
const SRC_LABEL = {orig: '✍️ Original', gfg: 'GfG sheet', igo: 'IGotAnOffer', lc120: 'Top 120', lcl1: 'LC list 1', lcl2: 'LC list 2', lc: 'LeetCode'};
// Display labels only; the difficulty values in the data stay in English.
const DIFF_LABEL = {Easy: 'Fácil', Medium: 'Médio', Hard: 'Difícil'};
const TOPIC_ORDER = ['Logical & Maintainable','Arrays & Hashing','Strings','Linked List','Binary Search','Sorting & Intervals','Stack & Queue','Trees','Graphs',
  'Trie','Heap & Hash','Bit Manipulation','Backtracking','Dynamic Programming','Math & Simulation','Design'];

// ===================== Training =====================
// Hard problems are hidden at the user's request. To bring them back, set SHOW_HARD = true.
const SHOW_HARD = false;
// Scoped to the two coding rounds (DSA + Logical & Maintainable): bit tricks and math puzzles are hidden,
// except the 🔥 ones. To bring them back, empty this list.
const OFF_SCOPE_TOPICS = ['Bit Manipulation', 'Math & Simulation'];
// Problems whose content doesn't match the two rounds' sample questions: one-off tricks and puzzles,
// textbook re-implementations, near-duplicates and niche DP/graph algorithms. Hidden, not deleted.
const OFF_SCOPE_TITLES = new Set([
  // Arrays & Hashing
  'Convert Array into Zig-Zag Fashion', 'Find a Triplet that Sums to a Given Value', 'Next Permutation',
  'Find the Duplicate Number', 'Maximum Product Subarray', 'Gas Station', 'Transpose Matrix',
  'N-Repeated Element in Size 2N Array', 'Rotate Function', 'Jewels and Stones', 'Make Array Zero by Subtracting Equal Amounts',
  'Find Good Days to Rob the Bank', 'Minimum Adjacent Swaps to Make a Valid Array',
  // Strings
  'Multiply Strings', 'Check if a String is Rotated by Two Places', 'Longest Repeating Subsequence',
  'String Formation from Substring (Repeated Substring Pattern)', 'Look-and-Say Sequence (Count and Say)',
  'Using a Robot to Print the Lexicographically Smallest String', 'Count the Number of Substrings With Dominant Ones',
  'Longest Substring with At Least K Repeating Characters', 'Minimum Number of Swaps to Make the Binary String Alternating',
  // Linked List
  'Delete without Head Pointer', 'Sort a Linked List of 0s, 1s and 2s',
  // Sorting & Intervals
  'Quick Sort', 'Heap Sort', 'Queue Reconstruction by Height',
  // Stack & Queue
  'Sort a Stack using Recursion', 'The Celebrity Problem', 'Stack using Two Queues', 'Reversing a Queue', 'Sum of Subarray Ranges',
  // Graphs
  'Min Cost to Connect All Points', 'Lexicographically Smallest Equivalent String',
  // Trie
  'Trie Delete', 'Print Unique Rows in a Given Binary Matrix', 'Minimum XOR Value Pair',
  // Heap & Hash
  'Nuts and Bolts Problem', 'Swapping Pairs Make Sum Equal', 'Check if Two Strings are k-Anagrams',
  // Backtracking
  'Rat in a Maze Problem', 'Josephus Problem', 'Shuffle Integers', 'Find the String in Grid', 'Pascal Triangle',
  // Dynamic Programming
  '0-1 Knapsack Problem', 'Coin Change (Number of Ways)', 'Interleaved Strings', 'Longest Common Substring', 'Jump Game II',
  'Longest Palindromic Subsequence', 'Maximal Square', 'Number of Ways to Select Buildings', 'Maximum Length of Subarray With Positive Product',
  // Design
  'Random Pick Index',
]);
const isHot = p => HOT.has(p.title) || p.src.includes('igo') ||
  Object.entries(SOURCE_TAGS).some(([tag, titles]) => tag === 'igo' && titles.includes(p.title));
const inScope = p => isHot(p) || (!OFF_SCOPE_TOPICS.includes(p.topic) && !OFF_SCOPE_TITLES.has(p.title));
const P = PROBLEMS.filter(p => (SHOW_HARD || p.diff !== 'Hard') && inScope(p)).map(p => {
  const src = [...p.src];
  for (const [tag, titles] of Object.entries(SOURCE_TAGS)) if (titles.includes(p.title) && !src.includes(tag)) src.push(tag);
  return {...p, src, id: (p.topic + '|' + p.title).toLowerCase().replace(/[^a-z0-9|]+/g, '-'), hot: HOT.has(p.title) || src.includes('igo')};
}).map((p, i) => ({p, i}))
  .sort((a, b) => (TOPIC_ORDER.indexOf(a.p.topic) - TOPIC_ORDER.indexOf(b.p.topic)) || (a.i - b.i))
  .map(x => x.p);
const TOPICS = [...new Set(P.map(p => p.topic))];
let state = {topic:'', allOpen:false};
const openSet = new Set();

document.getElementById('trainSub').textContent =
  `${P.length} problemas em ${TOPICS.length} tópicos. Tente cada um sozinho primeiro, depois abra "Explicação e resposta". Marque "Resolvido" só quando fizer sem olhar.`;
document.getElementById('hotList').innerHTML = P.filter(p => p.hot).map(p => `<span class="pill hot">🔥 ${esc(p.title)}</span>`).join('');

function link(p){
  if (p.slug) return `https://leetcode.com/problems/${p.slug}/`;
  return `https://www.google.com/search?q=${encodeURIComponent('geeksforgeeks ' + p.title)}`;
}
function srcPills(p){
  return p.src.filter(s => s !== 'lc' || p.src.length === 1)       // "LeetCode" pill only when no list tag says more
    .map(s => `<span class="pill">${SRC_LABEL[s] || s}</span>`).join('');
}
function filtered(){
  const s = document.getElementById('fSearch').value.trim().toLowerCase();
  const d = document.getElementById('fDiff').value, src = document.getElementById('fSrc').value;
  const st = document.getElementById('fStatus').value, hot = document.getElementById('fHot').checked;
  const orig = document.getElementById('fOrig').checked;
  return P.filter(p =>
    (!state.topic || p.topic === state.topic) && (!d || p.diff === d) && (!src || p.src.includes(src)) &&
    (!hot || p.hot) && (!orig || p.src.includes('orig')) &&
    (!st || (st === 'done' && store.solved[p.id]) || (st === 'todo' && !store.solved[p.id]) || (st === 'review' && store.review[p.id])) &&
    (!s || (p.title + ' ' + p.topic + ' ' + p.idea).toLowerCase().includes(s)));
}
function renderTopics(){
  const counts = t => { const xs = P.filter(p => !t || p.topic === t); return `${xs.filter(p => store.solved[p.id]).length}/${xs.length}`; };
  document.getElementById('topicBar').innerHTML =
    [`<button data-t="" class="${state.topic ? '' : 'active'}">Todos · ${counts('')}</button>`]
    .concat(TOPICS.map(t => `<button data-t="${esc(t)}" class="${state.topic === t ? 'active' : ''}">${esc(t)} · ${counts(t)}</button>`)).join('');
  document.querySelectorAll('#topicBar button').forEach(b => b.onclick = () => { state.topic = b.dataset.t; renderAll(); });
}
function renderProgress(){
  const done = P.filter(p => store.solved[p.id]).length;
  const byDiff = (SHOW_HARD ? ['Easy','Medium','Hard'] : ['Easy','Medium']).map(d => { const xs = P.filter(p => p.diff === d); return `${DIFF_LABEL[d]} ${xs.filter(p => store.solved[p.id]).length}/${xs.length}`; }).join(' · ');
  const hot = P.filter(p => p.hot);
  document.getElementById('progText').textContent = `Resolvidos ${done} / ${P.length} (${Math.round(100 * done / P.length)}%)`;
  document.getElementById('progBreak').textContent = `${byDiff} · 🔥 ${hot.filter(p => store.solved[p.id]).length}/${hot.length} · ⭐ ${Object.keys(store.review).length} para revisar`;
  document.getElementById('progBar').style.width = (100 * done / P.length) + '%';
}
function answerHTML(p){
  return `<p><b>Explicação:</b> ${p.idea}</p>
    <p class="cx"><b>Complexidade:</b> ${esc(p.cx)}</p>
    <div class="codewrap"><button class="copy" data-copy="${p.id}">Copiar</button><pre><code>${esc(p.code)}</code></pre></div>
    <b>Minhas notas</b><textarea data-note="${p.id}" placeholder="Onde eu travei, a sacada principal, variações...">${esc(store.notes[p.id] || '')}</textarea>`;
}
function renderList(){
  const xs = filtered();
  document.getElementById('shownCount').textContent = `Mostrando ${xs.length} problema${xs.length === 1 ? '' : 's'}`;
  document.getElementById('qList').innerHTML = xs.map(p => {
    const open = state.allOpen || openSet.has(p.id);
    return `<div class="q ${store.solved[p.id] ? 'solved' : ''}" id="q-${p.id}">
      <div class="q-head">
        <label title="Marcar como resolvido"><input type="checkbox" data-solve="${p.id}" ${store.solved[p.id] ? 'checked' : ''}> Resolvido</label>
        <span class="q-title">${p.hot ? '🔥 ' : ''}${esc(p.title)}</span>
        <span class="diff-${p.diff}">${DIFF_LABEL[p.diff] || p.diff}</span>
        <span class="pill">${esc(p.topic)}</span>${srcPills(p)}
        <button class="star ${store.review[p.id] ? 'on' : ''}" data-star="${p.id}" title="Revisar depois">⭐</button>
        ${p.prompt ? '' : `<a href="${link(p)}" target="_blank" rel="noopener" class="btn ghost sm" style="text-decoration:none">Praticar ↗</a>`}
        <button class="btn sm" data-open="${p.id}">${open ? 'Esconder resposta' : '💡 Explicação e resposta'}</button>
      </div>
      ${p.prompt ? `<div class="prompt">${p.prompt}</div>` : ''}
      <div class="ans ${open ? 'open' : ''}" data-ans="${p.id}">${open ? answerHTML(p) : ''}</div>
    </div>`;
  }).join('');
}
function renderAll(){ renderTopics(); renderProgress(); renderList(); }

document.getElementById('qList').addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.open) {
    const id = t.dataset.open, p = P.find(x => x.id === id), box = document.querySelector(`[data-ans="${id}"]`);
    const willOpen = !box.classList.contains('open');
    if (willOpen) { openSet.add(id); box.innerHTML = answerHTML(p); } else { openSet.delete(id); }
    box.classList.toggle('open', willOpen);
    t.textContent = willOpen ? 'Esconder resposta' : '💡 Explicação e resposta';
  } else if (t.dataset.star) {
    const id = t.dataset.star;
    if (store.review[id]) delete store.review[id]; else store.review[id] = 1;
    save(); t.classList.toggle('on'); renderProgress();
  } else if (t.dataset.copy) {
    const p = P.find(x => x.id === t.dataset.copy);
    navigator.clipboard.writeText(p.code).then(() => { t.textContent = 'Copiado!'; setTimeout(() => t.textContent = 'Copiar', 1200); });
  }
});
document.getElementById('qList').addEventListener('change', e => {
  const id = e.target.dataset.solve;
  if (!id) return;
  if (e.target.checked) store.solved[id] = new Date().toISOString(); else delete store.solved[id];
  save();
  e.target.closest('.q').classList.toggle('solved', e.target.checked);
  renderTopics(); renderProgress();
});
document.getElementById('qList').addEventListener('input', e => {
  const id = e.target.dataset.note;
  if (id) { store.notes[id] = e.target.value; save(); }
});
['fSearch','fDiff','fSrc','fStatus','fHot','fOrig'].forEach(id => document.getElementById(id).addEventListener('input', renderList));

const expandBtn = document.getElementById('expandBtn');
const syncExpandLabel = () => expandBtn.textContent = state.allOpen ? 'Recolher todas as respostas' : 'Expandir todas as respostas';
expandBtn.onclick = () => { state.allOpen = !state.allOpen; if (!state.allOpen) openSet.clear(); syncExpandLabel(); renderList(); };
syncExpandLabel();

document.getElementById('randomBtn').onclick = () => {
  const pool = filtered().filter(p => !store.solved[p.id]);
  if (!pool.length) { alert('Nenhum problema não resolvido com os filtros atuais 🎉'); return; }
  const p = pool[Math.floor(Math.random() * pool.length)];
  const el = document.getElementById('q-' + p.id);
  el.scrollIntoView({behavior:'smooth', block:'center'});
  el.style.outline = '3px solid var(--accent)'; setTimeout(() => el.style.outline = '', 2000);
};
document.getElementById('exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(store, null, 2)], {type:'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `sde-prep-progress-${new Date().toISOString().slice(0,10)}.json`; a.click();
};
document.getElementById('importBtn').onclick = () => document.getElementById('importFile').click();
document.getElementById('importFile').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(txt => {
    try { Object.assign(store, JSON.parse(txt)); save(); location.reload(); }
    catch { alert('Esse arquivo não é uma exportação de progresso válida.'); }
  });
};
function goHot(){ document.getElementById('fHot').checked = true; state.topic = ''; show('training'); renderAll(); }

// ===================== Day-of checklist =====================
const CHECK = [
  'Confirme os horários das entrevistas, o fuso horário e os links do Chime na noite anterior',
  'Teste câmera, microfone e internet; deixe o hotspot do celular como plano B',
  'Lugar silencioso, boa iluminação, carregador do notebook na tomada',
  'Saiba qual ferramenta de código vai ser usada (por exemplo, um editor compartilhado) e se você digita bem nela',
  'Água e um lanche para os intervalos entre as rodadas',
  'Banco de histórias aberto no papel (só palavras-chave, não roteiros)',
  'Releia Deliver Results e Ownership, e as suas 4 histórias (2 por LP)',
  'Aqueça com 1 problema fácil de manhã (não tente aprender tópicos novos)',
  'Prepare o seu "sobre mim" de 30 segundos e o "por que a Amazon"',
  'Prepare 2 perguntas para cada entrevistador',
  'Papel e caneta para exemplos e para desenhar árvores/grafos',
  'Entre as rodadas: respire e recomece. Uma rodada ruim não decide o loop.'
];
document.getElementById('dayChecklist').innerHTML = CHECK.map((c, i) =>
  `<li><label><input type="checkbox" data-ck="${i}" ${store.checklist[i] ? 'checked' : ''}> ${esc(c)}</label></li>`).join('');
document.getElementById('dayChecklist').addEventListener('change', e => {
  const i = e.target.dataset.ck; if (e.target.checked) store.checklist[i] = 1; else delete store.checklist[i]; save();
});

renderAll();

// ===================== mobile: label table cells so wide tables can stack =====================
document.querySelectorAll('main table').forEach(t => {
  const rows = t.querySelectorAll('tr');
  if (!rows.length) return;
  const heads = [...rows[0].querySelectorAll('th')].map(th => th.textContent.trim());
  if (heads.length < 3) return;
  t.classList.add('stack');
  if (heads[0] === '#') t.classList.add('num');
  rows.forEach((tr, i) => {
    if (i === 0) return;
    tr.querySelectorAll('td').forEach((td, j) => { if (heads[j]) td.dataset.label = heads[j]; });
  });
});
