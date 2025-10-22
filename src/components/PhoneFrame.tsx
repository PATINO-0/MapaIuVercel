// components/PhoneFrame.tsx
import type { JSX } from "react"; // <-- importa el namespace de tipos
import RunMap from "./RunMap";

export default function PhoneFrame() {
  return (
    <div className="mx-auto w-[360px]">
      <div className="relative rounded-[36px] bg-white shadow-[0_24px_80px_rgba(0,0,0,.15)]">
        {/* “Notch” superior y botón back */}
        <div className="flex items-center gap-3 px-5 pt-5">
          <button
            aria-label="Volver"
            className="grid place-items-center h-9 w-9 rounded-full bg-white shadow-[0_6px_16px_rgba(0,0,0,.12)]"
          >
            {/* flecha */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 6l-6 6 6 6"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Mapa */}
        <div className="px-5 pt-2">
          <RunMap />
        </div>

        {/* Card de progreso */}
        <div className="px-5 pt-4">
          <div className="rounded-3xl bg-black text-white px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-2xl bg-white/10">
                {/* ícono running (SVG simple) */}
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 20l2-5 2-2 2 2 2 5"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="14.5" cy="5.5" r="2" fill="white" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-[16px] font-semibold">Running</div>
                <div className="text-[12px] text-white/70">
                  3000 meters per day
                </div>
              </div>
            </div>
            {/* barra */}
            <div className="mt-4 h-2 w-full rounded-full bg-white/15">
              <div className="h-2 w-2/3 rounded-full bg-amber-400"></div>
            </div>
          </div>
        </div>

        {/* “Today” stats */}
        <div className="px-5 pt-4 pb-6">
          <div className="rounded-3xl bg-white shadow-[0_10px_28px_rgba(0,0,0,.08)] p-5">
            <div className="text-[15px] font-semibold mb-3">Today</div>
            <div className="grid grid-cols-3 gap-3">
              <Stat
                value="2.03"
                unit="Kilometer"
                svg={
                  <path
                    d="M4 18l8-12 8 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                }
              />
              <Stat
                value="15"
                unit="minutes"
                svg={
                  <path
                    d="M12 6v6l4 2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                }
              />
              <Stat
                value="75"
                unit="Calories"
                svg={
                  <path
                    d="M12 3c2 3 3 5 3 7a3 3 0 11-6 0c0-2 1-4 3-7z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  value,
  unit,
  svg,
}: {
  value: string;
  unit: string;
  svg: JSX.Element;
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white px-4 py-4 text-center">
      <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-amber-50 text-amber-500">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          {svg}
        </svg>
      </div>
      <div className="text-[15px] font-semibold">{value}</div>
      <div className="text-[12px] text-black/60 leading-tight">{unit}</div>
    </div>
  );
}
