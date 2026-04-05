import Image from "next/image";

interface LogoProps {
  variant?: "full" | "icon";
  className?: string;
}

const logoAssets = {
  full: {
    src: "/brand/promarcha-wordmark.png",
    alt: "PROMARCHA Leiloes e Consultoria",
    width: 10000,
    height: 2505,
    sizes: "(max-width: 768px) 180px, 260px",
    className: "h-auto w-[190px] sm:w-[240px] lg:w-[280px]",
  },
  icon: {
    src: "/brand/promarcha-live-icon.png",
    alt: "Icone da marca PROMARCHA",
    width: 549,
    height: 701,
    sizes: "48px",
    className: "h-auto w-10 sm:w-12",
  },
} as const;

export function Logo({ variant = "full", className = "" }: LogoProps) {
  const asset = logoAssets[variant];

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes={asset.sizes}
      className={`${asset.className} ${className}`.trim()}
    />
  );
}
