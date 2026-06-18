import { useNavigate } from 'react-router-dom'

import { DownloadAppIcon, ArrowsIcon } from "../components/icons";
import { Button } from "@/components";

export default function BrowserNotDetected() {

  const navigate = useNavigate();

  return (
    <main className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0b0e11] px-6 text-[#e1e2e7]">
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(#53FC18 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div
        className="relative z-10 flex w-full max-w-sm flex-col items-center text-center transition-transform duration-200"
      >
        {/* Error Visual */}
        <div className="relative mb-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-lime-500/10 blur-3xl animate-pulse" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-xl border border-lime-500/20 bg-[#14181f]/80 backdrop-blur-md shadow-[0_0_20px_rgba(83,252,24,0.2)]">
            <span className="material-symbols-outlined text-5xl text-lime-400">
              <DownloadAppIcon/>
            </span>
          </div>

          <div className="absolute -left-12 top-1/2 h-px w-10 bg-linear-to-r from-transparent to-lime-500/30" />
          <div className="absolute -right-12 top-1/2 h-px w-10 bg-linear-to-l from-transparent to-lime-500/30" />
        </div>

        {/* Header */}
        <div className="mb-10 space-y-4">

          <h1 className="text-3xl font-semibold uppercase tracking-tight">
            NAVEGADOR NÃO INSTALADO
          </h1>

          <p className="px-2 text-sm text-[#bbccb0]">
            O navegador solicitado
            não está instalado ou não foi encontrado no seu
            caminho do sistema.
          </p>
        </div>

        {/* Actions */}
        <div className="flex w-full flex-col gap-4">
          <Button text="ESCOLHA OUTRO NAVEGADOR" type="button" iconRight={<ArrowsIcon/>} variant="secondary" onClick={() => navigate('/')} />
        </div>
      </div>
    </main>
  );
}