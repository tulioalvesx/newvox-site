export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      {/* Hero */}
      <div className="relative mx-auto max-w-6xl px-4 pt-32 pb-24">
        <div className="max-w-2xl">
          <span className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold tracking-wide text-cyan-400">
            Internet Premium de Verdade
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Conectividade
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              estável, rápida e confiável
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
            A NEWVOX entrega internet de alta performance com foco em estabilidade,
            baixa latência e uma experiência superior para quem exige mais.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/planos"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Ver planos
            </a>

            <a
              href="/cobertura"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
            >
              Ver cobertura
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
