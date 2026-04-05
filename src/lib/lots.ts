export type LotMediaTone = "forest" | "gold" | "cream" | "night";

export interface LotMediaItem {
  id: string;
  label: string;
  note: string;
  tone: LotMediaTone;
}

export interface LotGenealogyGrandparent {
  label: string;
  name: string;
  greatGrandfather: string;
  greatGrandmother: string;
}

export interface LotGenealogyParent {
  label: "Pai" | "Mae";
  name: string;
  grands: [LotGenealogyGrandparent, LotGenealogyGrandparent];
}

export interface LotRecord {
  slug: string;
  lotNumber: string;
  name: string;
  tagline: string;
  category: string;
  sex: string;
  coat: string;
  birthDate: string;
  registry: string;
  breeder: string;
  seller: string;
  location: string;
  marcha: string;
  height: string;
  fraction: string;
  veterinarian: string;
  photos: number;
  videos: number;
  description: string;
  highlights: string[];
  technicalSheet: Array<{ label: string; value: string }>;
  media: LotMediaItem[];
  genealogy: {
    father: LotGenealogyParent;
    mother: LotGenealogyParent;
  };
  registrationGroups: Array<{
    title: string;
    fields: string[];
  }>;
}

export const lots: LotRecord[] = [
  {
    slug: "imperador-da-serra",
    lotNumber: "Lote 07",
    name: "Imperador da Serra",
    tagline: "Mangalarga Marchador com frente forte, andamento solto e leitura comercial imediata.",
    category: "Garanhao jovem",
    sex: "Macho",
    coat: "Castanho dourado",
    birthDate: "14/09/2021",
    registry: "MM-472891",
    breeder: "Haras Serra Alta",
    seller: "PROMARCHA Select Sale",
    location: "Belo Horizonte / MG",
    marcha: "Marcha batida",
    height: "1,52 m",
    fraction: "100%",
    veterinarian: "Exame clinico e radiografico disponivel",
    photos: 14,
    videos: 3,
    description:
      "Lote desenhado para uma pagina de venda premium: forte de cabeca, bem dirigido de lombo e com genealogia capaz de sustentar argumento tecnico e comercial na mesma tela.",
    highlights: [
      "Galeria pronta para fotos principais, laterais, andamento e detalhes de aprumos.",
      "Ficha tecnica com campos para cadastro completo de lote, criador, vendedor e observacoes.",
      "Genealogia em estrutura de pai, mae, avos paternos e maternos com bisavos vinculados.",
    ],
    technicalSheet: [
      { label: "Categoria", value: "Garanhao jovem" },
      { label: "Sexo", value: "Macho" },
      { label: "Pelagem", value: "Castanho dourado" },
      { label: "Nascimento", value: "14/09/2021" },
      { label: "Marcha", value: "Marcha batida" },
      { label: "Altura", value: "1,52 m" },
      { label: "Registro", value: "MM-472891" },
      { label: "Criador", value: "Haras Serra Alta" },
      { label: "Vendedor", value: "PROMARCHA Select Sale" },
      { label: "Localizacao", value: "Belo Horizonte / MG" },
      { label: "Fracao", value: "100%" },
      { label: "Sanidade", value: "Exame clinico e radiografico disponivel" },
    ],
    media: [
      {
        id: "cover",
        label: "Foto principal",
        note: "Imagem hero do lote com assinatura editorial e espaco para o melhor angulo do animal.",
        tone: "gold",
      },
      {
        id: "profile",
        label: "Perfil lateral",
        note: "Area para leitura de linha superior, tronco e aprumos.",
        tone: "forest",
      },
      {
        id: "movement",
        label: "Marcha",
        note: "Bloco para frame de andamento ou video curto incorporado.",
        tone: "cream",
      },
      {
        id: "detail",
        label: "Detalhes",
        note: "Close de expressao, cabeca, posteriores ou acabamento do lote.",
        tone: "night",
      },
    ],
    genealogy: {
      father: {
        label: "Pai",
        name: "Monarca do Vale Negro",
        grands: [
          {
            label: "Avo paterno",
            name: "Diplomata do Horizonte",
            greatGrandfather: "Herdeiro do Capao Grande",
            greatGrandmother: "Jangada da Mantiqueira",
          },
          {
            label: "Avo paterna",
            name: "Safira do Retiro Azul",
            greatGrandfather: "Imperio do Jurumirim",
            greatGrandmother: "Brasa da Estiva",
          },
        ],
      },
      mother: {
        label: "Mae",
        name: "Estrela da Serra Dourada",
        grands: [
          {
            label: "Avo materno",
            name: "Fenomeno da Catuni",
            greatGrandfather: "Quociente da Catuni",
            greatGrandmother: "Lenda do Catuni",
          },
          {
            label: "Avo materna",
            name: "Nobreza do Campo Real",
            greatGrandfather: "Ardil de Santa Lidia",
            greatGrandmother: "Raridade do Campo Real",
          },
        ],
      },
    },
    registrationGroups: [
      {
        title: "Dados basicos",
        fields: [
          "Numero do lote",
          "Nome do animal",
          "Categoria",
          "Sexo",
          "Pelagem",
          "Nascimento",
          "Registro",
        ],
      },
      {
        title: "Comercial e tecnica",
        fields: [
          "Criador",
          "Vendedor",
          "Localizacao",
          "Marcha",
          "Altura",
          "Fracao",
          "Observacoes veterinarias",
        ],
      },
      {
        title: "Genealogia",
        fields: [
          "Pai",
          "Mae",
          "Avo paterno",
          "Avo paterna",
          "Avo materno",
          "Avo materna",
          "Bisavos de cada linha",
        ],
      },
      {
        title: "Midia",
        fields: [
          "Foto principal",
          "Galeria lateral",
          "Video de marcha",
          "Video complementar",
          "Legenda por imagem",
        ],
      },
    ],
  },
  {
    slug: "brasa-de-santa-helena",
    lotNumber: "Lote 11",
    name: "Brasa de Santa Helena",
    tagline: "Potra de leitura feminina forte e excelente material para pagina com foco em maternidade e futuro de pista.",
    category: "Potra",
    sex: "Femea",
    coat: "Alaza tostada",
    birthDate: "02/02/2023",
    registry: "MM-511904",
    breeder: "Fazenda Santa Helena",
    seller: "Convidado PROMARCHA",
    location: "Lavras / MG",
    marcha: "Marcha picada",
    height: "1,45 m",
    fraction: "50%",
    veterinarian: "Apto para exposicao e prova funcional",
    photos: 11,
    videos: 2,
    description:
      "Potra jovem, feminina e pronta para um card de destaque na galeria da rota /lots.",
    highlights: [],
    technicalSheet: [],
    media: [],
    genealogy: {
      father: {
        label: "Pai",
        name: "Atrevido da Catuni",
        grands: [
          {
            label: "Avo paterno",
            name: "Desejado do Morro Grande",
            greatGrandfather: "Helio do Morro Grande",
            greatGrandmother: "Cacamba do Morro Grande",
          },
          {
            label: "Avo paterna",
            name: "Luzia da Catuni",
            greatGrandfather: "Quociente da Catuni",
            greatGrandmother: "Bailarina da Catuni",
          },
        ],
      },
      mother: {
        label: "Mae",
        name: "Harpa da Santa Helena",
        grands: [
          {
            label: "Avo materno",
            name: "Oficial do Campo Lindo",
            greatGrandfather: "Triunfo do Campo Lindo",
            greatGrandmother: "Malva do Campo Lindo",
          },
          {
            label: "Avo materna",
            name: "Hera da Fazenda Sul",
            greatGrandfather: "Nobre da Fazenda Sul",
            greatGrandmother: "Poesia da Fazenda Sul",
          },
        ],
      },
    },
    registrationGroups: [],
  },
  {
    slug: "safira-do-campo-grande",
    lotNumber: "Lote 18",
    name: "Safira do Campo Grande",
    tagline: "Matriz jovem com apelo comercial para vitrine de doadoras e criacao seletiva.",
    category: "Matriz",
    sex: "Femea",
    coat: "Baia",
    birthDate: "30/10/2020",
    registry: "MM-460188",
    breeder: "Haras Campo Grande",
    seller: "PROMARCHA Prime",
    location: "Campina Verde / MG",
    marcha: "Marcha batida",
    height: "1,50 m",
    fraction: "100%",
    veterinarian: "Prenhez positiva informada em catalogo",
    photos: 12,
    videos: 2,
    description:
      "Lote pensado para reforcar a leitura de catalogo e a navegacao entre mais animais na rota.",
    highlights: [],
    technicalSheet: [],
    media: [],
    genealogy: {
      father: {
        label: "Pai",
        name: "Rufino da Piedade",
        grands: [
          {
            label: "Avo paterno",
            name: "Diamante do Porto",
            greatGrandfather: "Opalo do Porto",
            greatGrandmother: "Nair do Porto",
          },
          {
            label: "Avo paterna",
            name: "Canela da Piedade",
            greatGrandfather: "Mestre da Piedade",
            greatGrandmother: "Pampa da Piedade",
          },
        ],
      },
      mother: {
        label: "Mae",
        name: "Corina do Campo Grande",
        grands: [
          {
            label: "Avo materno",
            name: "Nilo da Labareda",
            greatGrandfather: "Brilho da Labareda",
            greatGrandmother: "Miragem da Labareda",
          },
          {
            label: "Avo materna",
            name: "Safra do Campo Grande",
            greatGrandfather: "Jatoba do Campo Grande",
            greatGrandmother: "Emenda do Campo Grande",
          },
        ],
      },
    },
    registrationGroups: [],
  },
];

export const featuredLot = lots[0];
