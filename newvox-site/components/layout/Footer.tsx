import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#0b0f17]">
      {/* glow sutil */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-gradient-to-t from-transparent via-cyan-500/10 to-transparent blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="text-lg font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600 bg-clip-text text-transparent">
            NEWVOX Fibra
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
            Internet premium com foco em estabilidade, baixa latência e
            experiência superior para quem exige mais da conexão.
          </p>
        </div>

        {/* Links */}
        <div className="text-sm">
          <div className="font-semibold tracking-wide text-white/90">
            Navegação
          </div>
          <div className="mt-4 grid gap-2 text-white/70">
            <Link href="/planos" className="transition hover:text-white">
              Planos
            </Link>
            <Link href="/cobertura" className="transition hover:text-white">
              Cobertura
            </Link>
            <Link href="/central" className="transition hover:text-white">
              Central do assinante
            </Link>
            <Link href="/contato" className="transition hover:text-white">
              Contato
            </Link>
          </div>
        </div>

        {/* Legal */}
        <div className="text-sm">
          <div className="font-semibold tracking-wide text-white/90">
            Legal
          </div>
          <div className="mt-4 grid gap-2 text-white/70">
            <Link href="/legal/termos" className="transition hover:text-white">
              Termos de uso
            </Link>
            <Link href="/legal/privacidade" className="transition hover:text-white">
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} NEWVOX Fibra. Todos os direitos reservados.
      </div>
    </footer>
  );
}
