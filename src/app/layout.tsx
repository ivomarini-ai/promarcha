import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROMARCHA | Sistema visual e operacional",
  description:
    "Sistema visual e operacional da PROMARCHA com identidade baseada no logo oficial, cores da marca e uma linguagem mais editorial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
