import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { fontClasses } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Tree House Maputo" };

// The language of an unknown address is unknown too, so this page speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body className="bg-deep! text-soft!">
        <main className="shell flex min-h-svh flex-col justify-between gap-16 py-10">
          <Logo />
          <div>
            <h1 className="text-title">This path leads nowhere.</h1>
            <p className="mt-6 text-lead">The page you are looking for does not exist.</p>
            <p lang="pt" className="text-lead opacity-80">A página que procura não existe.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/">Back to Tree House</ButtonLink>
              <ButtonLink href="/pt" variant="outline">Voltar ao Tree House</ButtonLink>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
