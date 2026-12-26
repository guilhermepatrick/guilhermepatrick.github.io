import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import Link from "next/link";
import Deck from "./Deck";
import s from "./workshop.module.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Claudão mode — workshop de Claude Code | Guilherme Patrick",
  description:
    "Workshop sobre Claude Code: para onde vai o token, quando cortar o contexto, como escrever skills e como montar uma esteira de agentes.",
};

// Conteúdo público: nada de cliente, sistema, robô ou máquina reais. Painel, log e next-session são fictícios.

const mensagens = [
  { nome: "1ª", hist: 0 },
  { nome: "2ª", hist: 7 },
  { nome: "3ª, com log", hist: 24 },
  { nome: "4ª", hist: 41 },
];

const agentes: [string, string, string][] = [
  ["Intake", "Transforma o pedido em especificação", "Quem pede não manda especificação: manda PDF, planilha e conversa de corredor. O Intake fecha essa porta com um formulário único, que roda no navegador e exporta o briefing que o resto da esteira usa."],
  ["Discovery", "Confronta a especificação com a realidade", "Antes de escrever uma linha, pergunta ao grafo o que já existe. O que existe se reusa; só o que é novo vira código. O grafo de um projeto real tem 529 nós, 846 arestas e 98 comunidades, com 97% extraído do código, não inferido."],
  ["Arquiteto", "Decide como o robô será construído", "Não escreve código. Fecha três perguntas: precisa de tela ou roda sem ela? O que acontece se rodar duas vezes no mesmo dado? Qual é o item que ele processa e consegue retomar? É o único que participa de todos os fluxos."],
  ["Planner", "Quebra em fases, com horas e prazo", "Cada fase entrega algo que dá para mostrar, com estimativa, risco à vista e critério de pronto. Sem critério, nada fecha."],
  ["Mapper", "Mapeia a tela do sistema", "Extrai a árvore de elementos, captura a tela e roda de novo para comparar. Identificador que muda entre execuções é âncora falsa. O mapa vira referência para o próximo robô."],
  ["Dev", "Escreve o código no padrão da casa", "Usa a biblioteca comum para web, desktop, log e retomada. Implementa o que o Arquiteto decidiu; se divergir, volta para ele em vez de resolver no código."],
  ["Test", "Instrui a homologação e nunca executa", "Robô mexe em sistema de verdade, então apertar o botão é decisão de gente. O caminho é branch, máquina de homologação, revisão, disparo em homologação e só depois produção."],
  ["Deploy", "Coloca o robô no ar com checklist", "Prepara a máquina, cadastra e agenda no orquestrador, acompanha a primeira execução e confere o log. Checklist, não memória."],
  ["Suporte", "Faz a triagem quando algo falha", "Lê o sintoma, classifica entre ambiente, dado, mudança no sistema e bug, e diz o que fazer. Registra a causa raiz para a próxima vez custar menos. Só instrui ação de escrita."],
  ["Document", "Fecha o ciclo", "Reindexa o grafo, atualiza o inventário e escreve o next-session.md. Grafo desatualizado dá confiança falsa, pior do que não ter grafo."],
];

const referencias: [string, [string, string][]][] = [
  ["Tokens", [
    ["Prompt caching", "https://docs.claude.com/en/docs/build-with-claude/prompt-caching"],
    ["Preços da API", "https://docs.claude.com/en/docs/about-claude/pricing"],
    ["Gerenciar custos no Claude Code", "https://code.claude.com/docs/en/costs"],
  ]],
  ["Setup", [
    ["graphify", "https://github.com/Graphify-Labs/graphify"],
    ["caveman", "https://github.com/juliusbrussee/caveman"],
    ["Orca", "https://github.com/stablyai/orca"],
    ["FFmpeg", "https://ffmpeg.org/"],
    ["Status line", "https://code.claude.com/docs/en/statusline"],
    ["Memória e CLAUDE.md", "https://code.claude.com/docs/en/memory"],
  ]],
  ["Contexto", [
    ["Lost in the Middle, Liu et al., 2023", "https://arxiv.org/abs/2307.03172"],
    ["Effective context engineering for AI agents", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"],
    ["Hooks", "https://code.claude.com/docs/en/hooks"],
  ]],
  ["Agentes e skills", [
    ["Subagentes", "https://code.claude.com/docs/en/sub-agents"],
    ["Código do skill-creator", "https://github.com/anthropics/skills/tree/main/skills/skill-creator"],
    ["Skills no Claude Code", "https://code.claude.com/docs/en/skills"],
    ["Boas práticas de skill", "https://docs.claude.com/en/docs/agents-and-tools/agent-skills/best-practices"],
    ["Equipping agents with Agent Skills", "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills"],
  ]],
];

const largura = (v: number) => ({ width: `${v}%` });
const nivel = (v: string) => ({ "--v": v }) as React.CSSProperties;

function Slide({ n, contexto, pergunta, titulo, children }: { n: number; contexto: number; pergunta: string; titulo: string; children: React.ReactNode }) {
  return (
    <section id={`slide-${n}`} data-contexto={contexto} className={s.slide}>
      <p className={s.eu}>{pergunta}</p>
      <div className={s.ele}>
        <h2>{titulo}</h2>
        {children}
      </div>
    </section>
  );
}

function Anexo({ titulo, exemplo, children }: { titulo: string; exemplo?: boolean; children: React.ReactNode }) {
  return (
    <div className={s.anexo}>
      <header>
        <h3>{titulo}</h3>
        {exemplo && <span className={s.ex}>Dados de exemplo</span>}
      </header>
      {children}
    </div>
  );
}

function Lista({ itens, colunas }: { itens: [string, React.ReactNode][]; colunas: "dois" | "tres" }) {
  return (
    <ul className={`${s.sinais} ${s[colunas]}`}>
      {itens.map(([t, d]) => (
        <li key={t}>
          <h3>{t}</h3>
          {d}
        </li>
      ))}
    </ul>
  );
}

function Passos({ itens }: { itens: [string, React.ReactNode][] }) {
  return (
    <ol className={`${s.passos} ${s.dois}`}>
      {itens.map(([t, d]) => (
        <li key={t}>
          <div>
            <h3>{t}</h3>
            {d}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Robo({ nome, log, status, tipo }: { nome: string; log: string; status: string; tipo?: "erro" | "roda" }) {
  return (
    <div className={`${s.linha} ${tipo === "erro" ? s.aberta : ""}`}>
      <b>{nome}</b>
      <small>{log}</small>
      <span className={`${s.st} ${tipo ? s[tipo] : ""}`}>{status}</span>
    </div>
  );
}

export default function Workshop() {
  return (
    <div className={`${montserrat.variable} ${openSans.variable}`}>
      <Deck>
        <section id="slide-1" data-contexto={3} className={`${s.slide} ${s.capa}`}>
          <div className={s.ele}>
            <h1>Claudão mode</h1>
            <p>Um workshop de Guilherme Patrick sobre Claude Code: skills, controle de contexto e esteira de agentes.</p>
          </div>
          <div className={s.compor}>
            <span>Como transformo o Claude em um time inteiro?</span>
            <b>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#001E24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" />
              </svg>
            </b>
          </div>
          <p className={s.dica}>
            Role a página, use as setas do teclado ou arraste para o lado. O medidor no alto é ilustrativo: enche com a conversa e zera no <code>/clear</code>.
          </p>
        </section>

        <Slide n={2} contexto={12} pergunta="Para onde vai o token?" titulo="Cada mensagem reenvia a conversa inteira">
          <p>O modelo não tem memória. A 4ª mensagem paga tudo o que veio antes, inclusive aquele log enorme.</p>
          <Anexo titulo="O que vai em cada mensagem">
            <div className={s.corpo}>
              <ul className={s.trilhas}>
                {mensagens.map((m) => (
                  <li key={m.nome}>
                    {m.nome}
                    <span className={s.trilha}>
                      <i className={s.fixo} style={largura(10)} />
                      <i className={s.hist} style={largura(m.hist)} />
                      <i className={s.nova} style={largura(3)} />
                      <i className={s.resp} style={largura(4)} />
                    </span>
                  </li>
                ))}
              </ul>
              <ul className={s.legenda}>
                <li><i className={s.fixo} />Fixo: sistema, ferramentas, CLAUDE.md e lista de skills</li>
                <li><i className={s.hist} />Histórico: mensagens, arquivos lidos e saídas de comando</li>
                <li><i className={s.nova} />Sua mensagem</li>
                <li><i className={s.resp} />Resposta</li>
              </ul>
            </div>
          </Anexo>
          <Lista colunas="dois" itens={[
            ["Token é um pedaço de palavra", "Uns 4 caracteres em inglês. Português, acento e código quebram em mais pedaços."],
            ["A saída custa cerca de 5 vezes a entrada", "Resposta prolixa é o gasto mais caro."],
            ["O que repete sai mais barato", "O começo igual da conversa é relido por cerca de 10% do preço, enquanto o cache está quente."],
            ["São dois limites diferentes", <>A janela de contexto e a cota do plano, por 5 horas e por semana. O <code>/context</code> mostra o que está ocupando.</>],
          ]} />
        </Slide>

        <Slide n={3} contexto={21} pergunta="O que está rodando por trás?" titulo="Não é sorte, é configuração">
          <p>Três peças fazem a diferença no dia a dia, e quatro ferramentas ajudam em volta.</p>
          <Lista colunas="tres" itens={[
            ["/graphify", "Transforma uma pasta inteira em um grafo consultável. O Claude para de ler arquivo por arquivo e passa a consultar o mapa."],
            ["/caveman", "Corta cerca de 75% do token de saída sem perder nada técnico. Os subagentes dele devolvem o resultado com 60% menos contexto."],
            ["claude-memory", <>O <code>~/.claude</code> inteiro no git, com 17 skills próprias. O que o Claude aprende viaja entre máquinas e pode ser revisado como código.</>],
          ]} />
          <Anexo titulo="O que roda em volta">
            <div className={s.corpo}>
              <Lista colunas="dois" itens={[
                ["Claude in Chrome", "Opera o navegador já logado: navega, clica, lê o console e tira print."],
                ["Status line", "Mostra o contexto usado o tempo todo. É ela que avisa a hora de cortar."],
                ["Orca", "Vários agentes em painéis e abas, cada um na sua cópia do projeto."],
                ["FFmpeg", "Quando mandam vídeo da tela em vez de print, quebra a gravação em quadros."],
              ]} />
            </div>
          </Anexo>
        </Slide>

        <Slide n={4} contexto={36} pergunta="Quando eu devo limpar a conversa?" titulo="Antes de a qualidade cair">
          <p>Contexto é o recurso que acaba primeiro, e a qualidade cai antes de ele acabar. A marca de corte depende do que você está fazendo.</p>
          <div className={s.anexo}>
            <div className={s.regua}>
              <span className={s.num}>50%</span>
              <div>
                <h3>Código e tarefa pesada</h3>
                <p>Cada arquivo, diff e log entra inteiro. Um detalhe errado vira bug, então corte cedo.</p>
                <i style={nivel("50%")} />
              </div>
            </div>
            <div className={s.regua}>
              <span className={s.num}>70%</span>
              <div>
                <h3>Chat de estudo e análise</h3>
                <p>Conversa mais leve e tolerante a resumo. Dá para ir mais longe.</p>
                <i style={nivel("70%")} />
              </div>
            </div>
          </div>
          <Lista colunas="tres" itens={[
            ["O meio some", "O modelo lembra bem do começo e do fim. Ele ignora uma regra que seguia há uma hora."],
            ["Cita o que não existe", "Com três versões do mesmo arquivo, mistura a velha com a nova."],
            ["Fica genérico", "Esquece convenção e pergunta de novo o que você já respondeu."],
          ]} />
        </Slide>

        <Slide n={5} contexto={50} pergunta="Bati a marca. Perco o trabalho?" titulo="O contexto zera, o trabalho não">
          <p>Toda sessão abre lendo a anterior e fecha escrevendo a próxima.</p>
          <Passos itens={[
            ["Abre", <>Lê o <code>next-session.md</code> e recupera o que foi feito, o que falta e as decisões, sem reler o repositório.</>],
            ["Trabalha", "O grafo para achar, as skills para executar, a memória para não repetir pergunta e subagentes em contexto separado."],
            ["Bateu a marca, fecha", <>Roda <code>graphify update</code> e escreve o <code>next-session.md</code> antes de perder qualidade.</>],
            ["Limpa", <>Roda <code>/clear</code>. O Claude não consegue limpar sozinho: quem roda é você. A próxima sessão começa no passo 1.</>],
          ]} />
        </Slide>

        <Slide n={6} contexto={4} pergunta="O que vai no next-session.md?" titulo="Tudo para alguém retomar amanhã">
          <p>É o arquivo que sobrevive ao <code>/clear</code>. Quem abre, seja você, um colega ou o próprio Claude, retoma sem reler o repositório.</p>
          <Anexo titulo="next-session.md" exemplo>
            <div className={s.codigo}>
              <b># Conferência de estoque</b>{"\n\n"}
              <b>## 1. O que foi entregue</b>{"\n"}Aviso de planilha ausente | revisão aprovada | falta provar{"\n\n"}
              <b>## 2. Tem impedimento?</b>{"\n"}Não. Nada externo bloqueando.{"\n\n"}
              <b>## 3. Próximos passos nossos</b>{"\n"}Publicar e ler o log da próxima execução{"\n\n"}
              <b>## 4. Decisões que não podem ser esquecidas</b>{"\n"}Planilha ausente encerra com aviso, não com erro{"\n\n"}
              <b>## 5. Estado e referência</b>{"\n"}Onde fica o log e como testar local
            </div>
          </Anexo>
          <Lista colunas="tres" itens={[
            ["Entrega pede prova", "Entrega sem prova real fica marcada como “falta provar”."],
            ["Impedimento é sim ou não", "Se sim, diz quem resolve, desde quando e o que destrava."],
            ["Decisão leva o porquê", "Assim ninguém “conserta” o que foi de propósito."],
          ]} />
        </Slide>

        <Slide n={7} contexto={16} pergunta="Quem faz o quê na esteira?" titulo="Dez agentes, um passo de cada vez">
          <p>A skill <code>/rpa-creator</code> leva um robô do pedido à sustentação. Cada agente só passa o bastão depois que uma pessoa aprova. Toque em um para ver o que ele faz.</p>
          <div className={s.anexo}>
            {agentes.map(([nome, resumo, detalhe]) => (
              <details key={nome} name="agente" className={s.agente}>
                <summary>
                  <h3>{nome}</h3>
                  <span>{resumo}</span>
                </summary>
                <p>{detalhe}</p>
              </details>
            ))}
          </div>
        </Slide>

        <Slide n={8} contexto={24} pergunta="Como estão os robôs agora?" titulo="Dois precisam de você">
          <p>A esteira entrega o robô. Depois dela, o painel lê o log de cada um e cruza com o orquestrador e com os chamados.</p>
          <Anexo titulo="Painel de robôs" exemplo>
            <Robo nome="Conferência de estoque" log="Planilha não encontrada, 3 vezes hoje" status="Erro hoje" tipo="erro" />
            <Robo nome="Agenda da semana" log="Página demorou a abrir, 1 vez hoje" status="Erro hoje" tipo="erro" />
            <Robo nome="Relatório de vendas" log="Log há 4 segundos" status="Executando" tipo="roda" />
            <Robo nome="Backup de planilhas" log="Log há 1 hora" status="Tudo certo" />
            <Robo nome="Boas-vindas a clientes" log="Log há 2 horas" status="Tudo certo" />
            <Robo nome="Lembrete de reunião" log="Sem rodar há 8 dias" status="Parado" />
          </Anexo>
          <Lista colunas="tres" itens={[
            ["Status real", "Lido na máquina e cruzado com o orquestrador."],
            ["Chamado com contexto", "Um botão monta o dossiê e abre a sessão do Claude no projeto certo."],
            ["Só leitura", "O painel mostra e não altera nada."],
          ]} />
        </Slide>

        <Slide n={9} contexto={33} pergunta="O que houve com a conferência de estoque?" titulo="A planilha não chegou">
          <p>Um clique no robô abre o log ao vivo, os erros agrupados e as telas que ele capturou, sem entrar na máquina.</p>
          <Anexo titulo="Ao vivo" exemplo>
            <div className={s.codigo}>
              08:00:01 INFO Início da conferência{"\n"}
              08:00:03 INFO Pasta de entrada aberta{"\n"}
              <mark>08:00:33 ERRO Planilha não encontrada</mark>{"\n"}
              08:00:34 INFO Tela capturada{"\n"}
              08:00:35 INFO Fim, status enviado ao orquestrador
            </div>
          </Anexo>
          <Anexo titulo="Erros e telas" exemplo>
            <Robo nome="Planilha não encontrada" log="Último às 08:00" status="3 vezes" tipo="erro" />
            <div className={s.corpo}>
              <ul className={s.telas} aria-label="Ilustração de três telas capturadas, a última com erro">
                <li /><li /><li />
              </ul>
            </div>
          </Anexo>
          <p>Agrupar muda o tamanho do problema: em um caso real, 91 ocorrências viraram 25 tipos de erro, prontos para colar no Claude.</p>
        </Slide>

        <Slide n={10} contexto={42} pergunta="Como faço a minha skill?" titulo="Comece pela conversa que se repete">
          <p>O <code>/skill-creator</code> é a skill que escreve, testa e afina skills. Você só precisa conhecer o processo. Peça assim: “transforma o que a gente fez hoje numa skill”.</p>
          <Passos itens={[
            ["Entrevista", "O que a skill faz, quando dispara e qual o formato da saída."],
            ["Rascunho", <>Escreve o <code>SKILL.md</code> e separa o que vira script e o que vira referência.</>],
            ["Teste de verdade", "Roda 2 ou 3 pedidos reais com e sem a skill, lado a lado."],
            ["Revisão", "Você comenta os resultados e ele reescreve."],
            ["Ajuste da descrição", "São 20 pedidos que devem e que não devem disparar a skill. É a descrição que decide se ela entra."],
          ]} />
          <Anexo titulo="O que aprendi escrevendo a /rpa-creator">
            <div className={s.corpo}>
              <Lista colunas="dois" itens={[
                ["Descrição insistente", "O Claude tende a não acionar a skill. Liste os termos e as situações."],
                ["Explique o porquê", "Regra com motivo funciona melhor que NUNCA e SEMPRE em maiúsculas."],
                ["Repetiu, vira script", <>Se todo teste escreve o mesmo código, ele vai para <code>scripts/</code> e roda sem ocupar contexto.</>],
                ["Versione", "Skill é código: no git, ela chega no time."],
              ]} />
            </div>
          </Anexo>
        </Slide>

        <Slide n={11} contexto={47} pergunta="Onde eu leio mais?" titulo="Tudo o que apareceu aqui">
          <div className={s.refs}>
            {referencias.map(([grupo, links]) => (
              <div key={grupo}>
                <h3>{grupo}</h3>
                <ul>
                  {links.map(([nome, href]) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noreferrer">{nome}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Slide>

        <section id="slide-12" data-contexto={3} className={`${s.slide} ${s.capa}`}>
          <p className={s.eu}>/clear</p>
          <div className={s.ele}>
            <h2>Obrigado. Qual conversa sua se repete?</h2>
            <p>Ela pode virar a sua primeira skill. Se quiser trocar ideia sobre isso, me chama.</p>
            <p>
              <Link href="/#contato">Falar com Guilherme Patrick</Link>
            </p>
          </div>
        </section>
      </Deck>
    </div>
  );
}
