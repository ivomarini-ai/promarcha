import Link from "next/link";
import { Logo } from "./Logo";

type HeaderContext = "home" | "lots";

const navigationByContext: Record<
  HeaderContext,
  Array<{ href: string; label: string }>
> = {
  home: [
    { href: "/#manifesto", label: "Manifesto" },
    { href: "/#sistema", label: "Sistema" },
    { href: "/lots", label: "Lotes" },
    { href: "/#roadmap", label: "Roadmap" },
  ],
  lots: [
    { href: "/", label: "Home" },
    { href: "/lots#galeria", label: "Galeria" },
    { href: "/lots#ficha", label: "Ficha" },
    { href: "/lots#genealogia", label: "Genealogia" },
  ],
};

const actionByContext: Record<
  HeaderContext,
  { href: string; label: string }
> = {
  home: {
    href: "/lots",
    label: "Ver lotes",
  },
  lots: {
    href: "/lots#cadastro",
    label: "Cadastro",
  },
};

export function Header({ context = "home" }: { context?: HeaderContext }) {
  const navItems = navigationByContext[context];
  const action = actionByContext[context];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(9,14,9,0.78)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="shrink-0">
          <span className="md:hidden">
            <Logo variant="icon" />
          </span>
          <span className="hidden md:block">
            <Logo />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.24em] text-white/[0.7] transition-colors hover:text-primary-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={action.href}
          className="inline-flex items-center rounded-full border border-primary/35 bg-primary px-5 py-2.5 text-sm font-semibold text-[#152014] transition-colors hover:bg-primary-light"
        >
          {action.label}
        </Link>
      </div>
    </header>
  );
}
