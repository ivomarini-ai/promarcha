import type { LotRecord } from "@/lib/lots";

function GrandparentCard({
  label,
  name,
  greatGrandfather,
  greatGrandmother,
}: LotRecord["genealogy"]["father"]["grands"][number]) {
  return (
    <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
        {label}
      </p>
      <h4 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
        {name}
      </h4>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[1rem] border border-white/[0.08] bg-[#111912] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/[0.45]">
            Bisavo
          </p>
          <p className="mt-2 text-sm leading-7 text-white/[0.78]">
            {greatGrandfather}
          </p>
        </div>

        <div className="rounded-[1rem] border border-white/[0.08] bg-[#111912] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/[0.45]">
            Bisavoa
          </p>
          <p className="mt-2 text-sm leading-7 text-white/[0.78]">
            {greatGrandmother}
          </p>
        </div>
      </div>
    </article>
  );
}

function BranchCard({
  parent,
}: {
  parent: LotRecord["genealogy"]["father"] | LotRecord["genealogy"]["mother"];
}) {
  return (
    <div className="rounded-[1.8rem] border border-white/10 bg-[#121a12]/[0.88] p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-light">
            {parent.label}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
            {parent.name}
          </h3>
        </div>
        <div className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <div className="mt-6 grid gap-4">
        {parent.grands.map((grand) => (
          <GrandparentCard key={grand.label} {...grand} />
        ))}
      </div>
    </div>
  );
}

export function GenealogyTree({
  lotNumber,
  name,
  genealogy,
}: Pick<LotRecord, "lotNumber" | "name" | "genealogy">) {
  return (
    <section
      aria-labelledby="genealogia-title"
      className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]"
    >
      <aside className="rounded-[2rem] border border-primary/18 bg-primary/10 p-6 sm:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-light">
          Estrutura genealogica
        </p>
        <h2
          id="genealogia-title"
          className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-foreground"
        >
          {name}
        </h2>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/[0.45]">
          {lotNumber}
        </p>
        <p className="mt-4 text-base leading-8 text-white/[0.75]">
          Painel pensado para leitura rapida de pedigree: pai, mae, avos
          paternos e maternos, com seus respectivos bisavos.
        </p>

        <div className="mt-8 rounded-[1.4rem] border border-white/[0.08] bg-[#0d140d]/[0.62] p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/[0.45]">
            Leitura inspirada em catalogo
          </p>
          <p className="mt-3 text-sm leading-7 text-white/[0.76]">
            A navegacao nao copia a Fiel Leiloes, mas usa a mesma logica
            estrutural de parentesco que aparece nos catalogos de leilao.
          </p>
        </div>
      </aside>

      <div className="grid gap-5 xl:grid-cols-2">
        <BranchCard parent={genealogy.father} />
        <BranchCard parent={genealogy.mother} />
      </div>
    </section>
  );
}
