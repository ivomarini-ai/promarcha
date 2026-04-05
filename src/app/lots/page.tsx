import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { GenealogyTree } from "@/components/lots/GenealogyTree";
import { LotGallery } from "@/components/lots/LotGallery";
import { featuredLot, lots } from "@/lib/lots";

export const metadata: Metadata = {
  title: "PROMARCHA | Lotes",
  description:
    "Galeria, ficha tecnica e genealogia dos lotes da PROMARCHA em uma estrutura pronta para cadastro e apresentacao comercial.",
};

function SectionHeader({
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
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-base leading-8 text-white/[0.72] sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function LotsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header context="lots" />

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(221,204,166,0.15),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(74,102,64,0.24),transparent_26%),linear-gradient(135deg,#152015_0%,#0b110b_60%,#172319_100%)]" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-10 lg:pb-24">
            <div>
              <SectionHeader
                eyebrow="/lots"
                title="Galeria, ficha tecnica e genealogia com estrutura de catalogo."
                description="Esta rota nasce para sustentar pagina de lote de verdade: leitura visual forte, ficha tecnica completa e arvore genealogica com pai, mae, avos paternos e maternos, alem dos bisavos de cada linha."
              />

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#galeria"
                  className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-[#152014] transition-colors hover:bg-primary-light"
                >
                  Abrir galeria
                </a>
                <a
                  href="#genealogia"
                  className="inline-flex items-center rounded-full border border-white/[0.14] px-6 py-3 text-sm font-semibold text-white/[0.8] transition-colors hover:border-primary/35 hover:text-primary-light"
                >
                  Ver genealogia
                </a>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-3">
                <article className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                    Estrutura
                  </p>
                  <p className="mt-3 text-lg font-semibold text-foreground">
                    Galeria + ficha + pedigree
                  </p>
                </article>

                <article className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                    Cadastro
                  </p>
                  <p className="mt-3 text-lg font-semibold text-foreground">
                    Campos prontos para integracao
                  </p>
                </article>

                <article className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                    Inspiracao
                  </p>
                  <p className="mt-3 text-lg font-semibold text-foreground">
                    Logica de catalogo de leilao
                  </p>
                </article>
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-black/[0.35] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-light">
                Lotes em vitrine
              </p>
              <div className="mt-6 space-y-4">
                {lots.map((lot, index) => (
                  <article
                    key={lot.slug}
                    className={`rounded-[1.4rem] border p-5 ${
                      index === 0
                        ? "border-primary/30 bg-primary/10"
                        : "border-white/[0.08] bg-white/[0.04]"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                      {lot.lotNumber}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                      {lot.name}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-white/[0.72]">
                      {lot.tagline}
                    </p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section
          id="galeria"
          className="mx-auto w-full max-w-7xl px-6 py-22 sm:px-8 lg:px-10"
        >
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1.18fr)_320px]">
            <LotGallery lotName={featuredLot.name} media={featuredLot.media} />

            <aside className="rounded-[2rem] border border-white/10 bg-[#111911]/[0.88] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary-light">
                {featuredLot.lotNumber}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                {featuredLot.name}
              </h2>
              <p className="mt-4 text-base leading-8 text-white/[0.74]">
                {featuredLot.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-[1.2rem] border border-white/[0.08] bg-white/[0.04] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/[0.45]">
                    Fotos
                  </p>
                  <p className="mt-2 text-lg font-semibold text-foreground">
                    {featuredLot.photos}
                  </p>
                </div>
                <div className="rounded-[1.2rem] border border-white/[0.08] bg-white/[0.04] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/[0.45]">
                    Videos
                  </p>
                  <p className="mt-2 text-lg font-semibold text-foreground">
                    {featuredLot.videos}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                {featuredLot.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-[1.2rem] border border-primary/18 bg-primary/10 px-4 py-4 text-sm leading-7 text-white/[0.78]"
                  >
                    {highlight}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section
          id="ficha"
          className="border-y border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]"
        >
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-22 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_340px] lg:px-10">
            <div>
              <SectionHeader
                eyebrow="Ficha tecnica"
                title="Campos tecnicos prontos para leitura comercial e cadastro futuro."
                description="A ficha foi organizada para dar conta da venda, mas tambem para servir como espelho de dados do cadastro do lote dentro do sistema."
              />

              <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {featuredLot.technicalSheet.map((item) => (
                  <article
                    key={item.label}
                    className="rounded-[1.5rem] border border-white/10 bg-[#121a12]/[0.88] p-5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/[0.45]">
                      {item.label}
                    </p>
                    <p className="mt-3 text-base font-semibold leading-7 text-foreground">
                      {item.value}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <aside
              id="cadastro"
              className="rounded-[2rem] border border-white/10 bg-black/[0.35] p-6 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary-light">
                Estrutura de cadastro
              </p>

              <div className="mt-6 space-y-4">
                {featuredLot.registrationGroups.map((group) => (
                  <article
                    key={group.title}
                    className="rounded-[1.3rem] border border-white/[0.08] bg-white/[0.04] p-5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-primary-light">
                      {group.title}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.fields.map((field) => (
                        <span
                          key={field}
                          className="rounded-full border border-white/[0.08] bg-[#111811] px-3 py-2 text-xs font-medium text-white/[0.74]"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section
          id="genealogia"
          className="mx-auto w-full max-w-7xl px-6 py-22 sm:px-8 lg:px-10"
        >
          <GenealogyTree
            lotNumber={featuredLot.lotNumber}
            name={featuredLot.name}
            genealogy={featuredLot.genealogy}
          />
        </section>
      </main>
    </div>
  );
}
