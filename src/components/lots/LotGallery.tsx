import Image from "next/image";
import type { LotMediaItem } from "@/lib/lots";

const toneMap: Record<
  LotMediaItem["tone"],
  {
    shell: string;
    ink: string;
    glow: string;
  }
> = {
  forest: {
    shell:
      "bg-[linear-gradient(145deg,rgba(23,38,24,0.94),rgba(13,20,13,0.92))]",
    ink: "text-[#d8ccb1]",
    glow: "from-[#29412d]/55 via-transparent to-transparent",
  },
  gold: {
    shell:
      "bg-[linear-gradient(145deg,rgba(197,176,130,0.95),rgba(151,126,77,0.88))]",
    ink: "text-[#1d281c]",
    glow: "from-[#f1e1b8]/60 via-transparent to-transparent",
  },
  cream: {
    shell:
      "bg-[linear-gradient(145deg,rgba(241,233,214,0.96),rgba(212,200,167,0.92))]",
    ink: "text-[#283527]",
    glow: "from-white/70 via-transparent to-transparent",
  },
  night: {
    shell:
      "bg-[linear-gradient(145deg,rgba(9,15,10,0.98),rgba(28,36,28,0.92))]",
    ink: "text-[#efe5cd]",
    glow: "from-[#58724e]/45 via-transparent to-transparent",
  },
};

function GalleryCard({
  item,
  large = false,
}: {
  item: LotMediaItem;
  large?: boolean;
}) {
  const tone = toneMap[item.tone];

  return (
    <article
      className={`relative overflow-hidden rounded-[1.8rem] border border-white/10 ${tone.shell} ${
        large ? "min-h-[400px] p-7 sm:min-h-[520px]" : "min-h-[190px] p-5"
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${tone.glow} opacity-90`}
      />
      <div className="absolute inset-y-0 right-0 w-[42%] opacity-[0.18]">
        <div className="relative h-full w-full">
          <Image
            src="/brand/promarcha-live-icon.png"
            alt=""
            fill
            sizes={large ? "(max-width: 1024px) 40vw, 18vw" : "220px"}
            className="object-contain object-right-bottom"
          />
        </div>
      </div>

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <p
            className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${
              large ? tone.ink : "text-primary-light"
            }`}
          >
            {item.label}
          </p>
        </div>

        <div className={large ? "max-w-sm" : "max-w-[16rem]"}>
          <p
            className={`text-lg font-semibold leading-7 ${
              large ? tone.ink : "text-foreground"
            }`}
          >
            {item.note}
          </p>
        </div>
      </div>
    </article>
  );
}

export function LotGallery({
  lotName,
  media,
}: {
  lotName: string;
  media: LotMediaItem[];
}) {
  const [lead, ...secondary] = media;

  return (
    <section
      aria-labelledby="galeria-title"
      className="grid gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(280px,0.92fr)]"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary-light">
          Galeria do lote
        </p>
        <h2
          id="galeria-title"
          className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl"
        >
          {lotName}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/[0.72]">
          Estrutura pronta para foto principal, vistas tecnicas, imagem de
          andamento e detalhes de acabamento. Quando as fotos reais entrarem,
          o layout ja sustenta a venda.
        </p>

        <div className="mt-8">
          <GalleryCard item={lead} large />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
        {secondary.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
