import Image from "next/image";
import { Header } from "@/components/Header";

const heroSignals = [
  {
    value: "Verde assinatura",
    detail: "Sai o preto generico. Entra um fundo de mata fechada, mais proprietario.",
  },
  {
    value: "Dourado com funcao",
    detail: "O dourado vira corte, foco, filete e ritmo visual, nao apenas enfeite.",
  },
  {
    value: "Logo oficial no centro",
    detail: "Wordmark real no topo e icone como gesto visual para dar autoria ao layout.",
  },
];

const pillars = [
  {
    title: "Contraste com lastro",
    description:
      "O sistema usa a tensao entre verde profundo, creme quente e dourado envelhecido para construir uma presenca mais adulta e menos parecida com template de SaaS.",
  },
  {
    title: "Composicao de arena",
    description:
      "Blocos largos, barras horizontais, cortes diagonais e muito respiro. A leitura lembra um material de evento premium, nao uma landing automatica.",
  },
  {
    title: "Hierarquia de revista",
    description:
      "Titulos longos, subtitulos secos, cards com peso editorial e informacao organizada como painel executivo.",
  },
];

const systemLayers = [
  {
    number: "01",
    title: "Marca",
    description:
      "O topo da pagina trabalha com a assinatura oficial da PROMARCHA e usa o icone como elemento estrutural para construir identidade antes mesmo do usuario ler a primeira linha.",
    points: [
      "Wordmark oficial como ancora visual do header e da hero.",
      "Icone em destaque com moldura clara e fundo de contraste alto.",
      "Linhas finas e blocos densos para reforcar seriedade.",
    ],
  },
  {
    number: "02",
    title: "Conteudo",
    description:
      "As secoes foram rearranjadas para ganhar pulso e leitura. Menos grade simetrica, mais narrativa em camadas, com uma alternancia entre paineis compactos e areas de respiro.",
    points: [
      "Copys curtas e fortes, sem excesso de floreio.",
      "Cards com alturas variadas e composicao menos previsivel.",
      "Separacoes visuais usando dourado e transparencias quentes.",
    ],
  },
  {
    number: "03",
    title: "Operacao",
    description:
      "Roadmap, metricas e cadencia passam a parecer parte do sistema da marca. O visual sustenta o discurso executivo em vez de competir com ele.",
    points: [
      "Roadmap em linhas de execucao, nao em quadrinhos genricos.",
      "Metricas organizadas como painel de comando.",
      "Fechamento com mensagem clara de escala e disciplina.",
    ],
  },
];

const phases = [
  {
    step: "01",
    name: "Imersao e direcao",
    duration: "Semanas 1-2",
    focus:
      "Fechar a tese visual, a arquitetura de informacao e os criterios do primeiro ciclo comercial.",
    outputs: [
      "Mapa da jornada de vendedores, compradores e equipe interna.",
      "Escopo do MVP com cortes claros e prioridades reais.",
      "Tom de voz, estrutura da home e hierarquia dos blocos principais.",
    ],
    exit: "A marca sabe o que quer parecer e a operacao sabe o que precisa medir.",
  },
  {
    step: "02",
    name: "Home e catalogo com assinatura",
    duration: "Semanas 3-6",
    focus:
      "Colocar no ar uma experiencia que pareca PROMARCHA desde a primeira dobra e que ja seja capaz de captar demanda.",
    outputs: [
      "Hero autoral, navegacao assinada e composicao visual proprietaria.",
      "Paginas de leiloes e animais com estrutura para fotos, video e prova tecnica.",
      "Chamadas para contato ligadas ao fluxo comercial.",
    ],
    exit: "A primeira camada da plataforma deixa de ser template e passa a ser marca.",
  },
  {
    step: "03",
    name: "Operacao assistida",
    duration: "Semanas 7-9",
    focus:
      "Transformar a beleza da interface em uma rotina que responda rapido, publique certo e acompanhe interesse por lote.",
    outputs: [
      "Pipeline comercial com etapas, SLA e criterios de qualificacao.",
      "Checklist de publicacao e consistencia de dados por lote.",
      "Painel de acompanhamento do interesse e da resposta da equipe.",
    ],
    exit: "O sistema visual e a operacao passam a falar a mesma lingua.",
  },
  {
    step: "04",
    name: "Leitura de dados e escala",
    duration: "Semanas 10-12",
    focus:
      "Consolidar aprendizagem, instrumentar o funil e preparar a repeticao dos proximos leiloes com menos atrito.",
    outputs: [
      "Dashboard executivo com trafego, captacao e velocidade comercial.",
      "Automacoes leves de follow-up e recuperacao de interesse.",
      "Ritual quinzenal para ajuste de backlog e proximos movimentos.",
    ],
    exit: "A PROMARCHA termina o ciclo com sistema, cadencia e linguagem propria.",
  },
];

const metrics = [
  {
    label: "Captacao",
    title: "Da visita ao lead qualificado",
    detail:
      "Origem, pagina de entrada, taxa de conversao e custo de aquisicao por campanha.",
  },
  {
    label: "Velocidade",
    title: "Tempo de resposta e avancos no funil",
    detail:
      "Tempo de primeiro contato, taxa de retorno e principais causas de perda.",
  },
  {
    label: "Prontidao",
    title: "Qualidade do material de lote",
    detail:
      "Cobertura de fotos, videos, documentos e consistencia tecnica antes da publicacao.",
  },
];

const rituals = [
  "Reuniao semanal curta para destravar execucao, aprovar decisoes e ajustar prioridades.",
  "Revisao quinzenal de dados para mexer no backlog com base em comportamento real.",
  "Responsavel nominal por frente, prazo e criterio de aceite em cada entrega-chave.",
];

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-primary-light">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-white/[0.7] sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header context="home" />

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(211,189,140,0.18),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(95,124,84,0.26),transparent_30%),linear-gradient(135deg,#162118_0%,#0d140d_62%,#1a281d_100%)]" />
          <div className="absolute inset-y-0 right-[12%] hidden w-px bg-gradient-to-b from-transparent via-white/[0.2] to-transparent lg:block" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-6 pb-24 pt-20 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_420px] lg:px-10 lg:pb-28 lg:pt-24">
            <div className="pt-4">
              <p className="inline-flex items-center gap-3 rounded-full border border-primary/25 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-primary-light">
                Sistema visual e operacional
              </p>

              <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-6xl xl:text-7xl">
                Uma plataforma com pulso de pista, contraste forte e linguagem
                propria.
              </h1>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/[0.72] sm:text-xl">
                A nova direcao usa as cores e o desenho do logo oficial para
                construir um layout menos generico: mais editorial, mais
                elegante e com a autoridade de quem sabe o que quer comunicar.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#sistema"
                  className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-[#152014] transition-colors hover:bg-primary-light"
                >
                  Ver o sistema
                </a>
                <a
                  href="#roadmap"
                  className="inline-flex items-center rounded-full border border-white/[0.14] px-6 py-3 text-sm font-semibold text-white/[0.8] transition-colors hover:border-primary/35 hover:text-primary-light"
                >
                  Abrir roadmap
                </a>
              </div>

              <div className="mt-14 grid gap-4 md:grid-cols-3">
                {heroSignals.map((signal) => (
                  <article
                    key={signal.value}
                    className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5"
                  >
                    <div className="mb-4 h-px w-14 bg-primary" />
                    <h2 className="text-xl font-semibold text-foreground">
                      {signal.value}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-white/[0.65]">
                      {signal.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative min-h-[540px] lg:min-h-[640px]">
              <div className="absolute right-2 top-6 h-56 w-56 rounded-full bg-primary/[0.25] blur-3xl" />

              <div className="absolute right-0 top-0 w-full max-w-[390px] rounded-[2.2rem] border border-white/10 bg-[#0d120d]/[0.88] p-5 shadow-[0_28px_110px_rgba(0,0,0,0.35)]">
                <div className="rounded-[1.8rem] border border-[#7c6b49] bg-[#efe4cb] p-6">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.24em] text-[#43553a]">
                    <span>Identidade viva</span>
                    <span>2026</span>
                  </div>

                  <Image
                    src="/brand/promarcha-live-icon.png"
                    alt="Icone da marca PROMARCHA"
                    width={549}
                    height={701}
                    sizes="(max-width: 1024px) 220px, 260px"
                    className="ml-auto mt-6 h-auto w-[210px] drop-shadow-[0_18px_35px_rgba(17,24,12,0.22)] sm:w-[250px]"
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-[1.2rem] border border-white/[0.08] bg-white/[0.04] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                      Base cromatica
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/[0.78]">
                      Verde floresta, dourado antigo e creme quente.
                    </p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/[0.08] bg-white/[0.04] p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                      Sensacao
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/[0.78]">
                      Premium, firme, mais pista e menos software.
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-[88%] rounded-[2rem] border border-white/10 bg-black/[0.55] p-5 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                  Assinatura oficial da marca
                </p>
                <Image
                  src="/brand/promarcha-wordmark.png"
                  alt="PROMARCHA Leiloes e Consultoria"
                  width={10000}
                  height={2505}
                  sizes="(max-width: 1024px) 90vw, 30vw"
                  className="mt-4 h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="manifesto" className="mx-auto w-full max-w-7xl px-6 py-22 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
            <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(239,228,203,0.92),rgba(214,198,162,0.88))] p-8 text-[#21301f] shadow-[0_24px_80px_rgba(0,0,0,0.14)] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#596d50]">
                Manifesto visual
              </p>
              <p className="mt-8 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
                O icone ja tinha nervo, peso e direcao. O layout precisava
                responder nessa mesma lingua.
              </p>
              <p className="mt-8 max-w-xl text-base leading-8 text-[#334530]">
                Em vez de seguir uma home de startup previsivel, a composicao
                parte da identidade da marca para construir presenca. O visual
                agora abre mais espaco para contraste, materia e assinatura.
              </p>
            </div>

            <div className="grid auto-rows-[minmax(180px,auto)] gap-5 md:grid-cols-2">
              {pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className={`rounded-[1.9rem] border border-white/10 p-6 sm:p-7 ${
                    index === 0
                      ? "md:row-span-2 bg-white/[0.04]"
                      : "bg-[rgba(20,29,20,0.88)]"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                    0{index + 1}
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-white/[0.7]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="sistema"
          className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]"
        >
          <div className="mx-auto w-full max-w-7xl px-6 py-22 sm:px-8 lg:px-10">
            <SectionIntro
              eyebrow="Sistema"
              title="Tres camadas para a marca aparecer, explicar e operar."
              description="A interface deixou de ser apenas um container de texto. Agora ela organiza marca, narrativa e leitura executiva em um mesmo sistema."
            />

            <div className="mt-14 space-y-5">
              {systemLayers.map((layer) => (
                <article
                  key={layer.number}
                  className="grid gap-6 rounded-[2rem] border border-white/10 bg-[#101811]/[0.8] p-6 lg:grid-cols-[96px_minmax(0,1fr)_340px] lg:p-8"
                >
                  <div className="flex items-start justify-between lg:block">
                    <p className="text-5xl font-semibold leading-none tracking-[-0.08em] text-primary">
                      {layer.number}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                      {layer.title}
                    </h3>
                    <p className="mt-4 max-w-3xl text-base leading-8 text-white/[0.72]">
                      {layer.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {layer.points.map((point) => (
                      <div
                        key={point}
                        className="rounded-[1.2rem] border border-white/[0.08] bg-white/[0.04] px-4 py-4 text-sm leading-7 text-white/[0.74]"
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="roadmap" className="mx-auto w-full max-w-7xl px-6 py-22 sm:px-8 lg:px-10">
          <SectionIntro
            eyebrow="Roadmap"
            title="O plano continua forte, mas agora com corpo de marca."
            description="A direcao visual resolve a primeira camada de percepcao. O cronograma abaixo garante que a operacao acompanhe essa nova presenca e transforme estilo em resultado."
          />

          <div className="mt-14 space-y-6">
            {phases.map((phase) => (
              <article
                key={phase.step}
                className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 lg:grid-cols-[90px_minmax(0,1fr)_300px] lg:p-8"
              >
                <div className="flex items-start justify-between lg:block">
                  <p className="text-5xl font-semibold leading-none tracking-[-0.08em] text-primary">
                    {phase.step}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-end gap-4">
                    <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                      {phase.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary-light">
                      {phase.duration}
                    </p>
                  </div>

                  <p className="mt-5 max-w-3xl text-base leading-8 text-white/[0.74]">
                    {phase.focus}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {phase.outputs.map((output) => (
                      <div
                        key={output}
                        className="rounded-[1.2rem] border border-white/[0.08] bg-[#141c14] px-4 py-4 text-sm leading-7 text-white/[0.72]"
                      >
                        {output}
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="rounded-[1.6rem] border border-primary/18 bg-primary/10 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-light">
                    Criterio de saida
                  </p>
                  <p className="mt-4 text-sm leading-7 text-white/[0.8]">
                    {phase.exit}
                  </p>
                </aside>
              </article>
            ))}
          </div>
        </section>

        <section
          id="cadencia"
          className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(181,156,109,0.08),rgba(255,255,255,0.02))]"
        >
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-22 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_340px] lg:px-10">
            <div>
              <SectionIntro
                eyebrow="Cadencia"
                title="Metricas e rituais para a operacao parecer tao madura quanto a marca."
                description="Nao basta um layout bonito. O sistema fica forte quando a equipe mede, responde e repete com consistencia."
              />

              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {metrics.map((metric) => (
                  <article
                    key={metric.label}
                    className="rounded-[1.8rem] border border-white/10 bg-[#121a12]/[0.88] p-6"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                      {metric.label}
                    </p>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                      {metric.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/[0.7]">
                      {metric.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-black/[0.35] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary-light">
                Ritmo de governanca
              </p>
              <div className="mt-6 space-y-4">
                {rituals.map((ritual, index) => (
                  <div
                    key={ritual}
                    className="rounded-[1.3rem] border border-white/[0.08] bg-white/[0.04] p-5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/[0.45]">
                      Ritual 0{index + 1}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/[0.76]">
                      {ritual}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(181,156,109,0.18),transparent_22%),linear-gradient(180deg,#111710_0%,#0b100b_100%)]" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 py-22 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-primary-light">
                Fechamento
              </p>
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Agora a PROMARCHA parece marca antes de parecer interface.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/[0.72]">
                O proximo passo ja nao e descobrir uma estetica. E transformar
                essa nova presenca em rotina comercial, leitura de dados e
                repeticao de leiloes com assinatura propria.
              </p>

              <div className="mt-10 max-w-[520px] rounded-[2rem] border border-white/10 bg-black/[0.45] p-5">
                <Image
                  src="/brand/promarcha-wordmark.png"
                  alt="PROMARCHA Leiloes e Consultoria"
                  width={10000}
                  height={2505}
                  sizes="(max-width: 1024px) 90vw, 36vw"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="flex items-end justify-start lg:justify-end">
              <div className="w-full max-w-[240px] rounded-[2rem] border border-primary/20 bg-[linear-gradient(180deg,rgba(239,228,203,0.95),rgba(205,188,149,0.9))] p-5 text-[#223220] shadow-[0_24px_80px_rgba(0,0,0,0.18)]">
                <Image
                  src="/brand/promarcha-live-icon.png"
                  alt=""
                  width={549}
                  height={701}
                  sizes="180px"
                  className="mx-auto h-auto w-[150px]"
                />
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.24em] text-[#506348]">
                  Identidade em uso
                </p>
                <p className="mt-3 text-sm leading-7 text-[#334631]">
                  Verde, dourado, presenca e disciplina agora trabalham no mesmo
                  sistema.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
