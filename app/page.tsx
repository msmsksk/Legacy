import DownloadArea from "@/components/DownloadArea";
import { romSize } from "@/lib/rom";

export const dynamic = "force-dynamic";

export default async function Home() {
  const size = await romSize();
  const info = [
    ["Plataforma", "SNES"],
    ["Formato", ".sfc / .smc"],
    ["Versão", "1.0"],
    ["Tamanho", size ? `${(size / 1048576).toFixed(2)} MB` : "Em breve"],
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-16 px-5 py-12">
      <img src="/banner.png" alt="The Legacy of the World" className="w-full rounded-2xl" />
      <header className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="font-pixel text-2xl leading-relaxed [text-shadow:4px_4px_0_#4c1d95] sm:text-4xl sm:leading-relaxed">
            The Legacy of the World
          </h1>
          <p className="my-6 max-w-md text-lg text-slate-300">
            Uma ROM de Super Nintendo, disponível apenas para membros autorizados.
          </p>
          <a href="#download" className="btn bg-cyan-300 text-slate-950 shadow-[0_5px_0_#0e7490]">
            Ir para o download
          </a>
        </div>

        {/* Capa em forma de cartucho. Troque o miolo por <img src="/capa.png" /> */}
        <div aria-label="Capa do jogo (em breve)" role="img"
          className="mx-auto w-full max-w-xs rounded-t-3xl rounded-b-md bg-[#b9b7c6] p-4 pb-8 shadow-[10px_10px_0_#312e81]">
          <div className="mb-3 space-y-1.5">
            {[0, 1, 2].map((i) => <div key={i} className="h-1.5 rounded bg-[#8d8a9e]" />)}
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-gradient-to-b from-indigo-900 via-purple-700 to-amber-500 p-4">
            <span className="font-pixel text-center text-xs leading-6 text-white">Capa em breve</span>
          </div>
          <div className="mx-auto mt-4 h-2 w-1/2 rounded bg-[#6d28d9]" />
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {info.map(([label, value]) => (
          <div key={label} className="border-l-4 border-purple-500 bg-white/5 p-4">
            <dt className="text-sm text-slate-400">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <DownloadArea />
    </main>
  );
}
