import {GlobalLockIcon} from "@/components/icons"

export function Loading() {

  return (
    <section className="z-1 absolute w-full min-h-screen bg-[#0B0E11]/50 overflow-hidden flex items-center justify-center p-8">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(83,252,24,.03) 1px, transparent 1px),3
            linear-gradient(to bottom, rgba(83,252,24,.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Scanline */}
      <div className="scanline absolute inset-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-sm">

        {/* Loader */}
        <div className="relative w-48 h-48 flex items-center justify-center mb-16">
          <div className="absolute inset-0 rounded-full border border-[#53FC18]/20 animate-pulse" />

          <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#53FC18] animate-spin" />

          <div
            className="absolute inset-6 rounded-full border-2 border-transparent border-r-[#53FC18]"
            style={{
              animation: "spin 2s linear infinite reverse",
            }}
          />

          <div
            className="absolute inset-10 rounded-full border-2 border-transparent border-l-[#53FC18]"
            style={{
              animation: "spin 4s linear infinite",
            }}
          />

          <GlobalLockIcon/>
        </div>

      </div>
    </section>
  );
}