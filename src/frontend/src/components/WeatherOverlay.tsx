import { WEATHER_DATA } from "@/types/game";
import type { Weather } from "@/types/game";
import { useEffect, useRef } from "react";

interface WeatherOverlayProps {
  weather: Weather;
}

const RAIN_KEYS = [
  "r0",
  "r1",
  "r2",
  "r3",
  "r4",
  "r5",
  "r6",
  "r7",
  "r8",
  "r9",
  "r10",
  "r11",
  "r12",
  "r13",
  "r14",
  "r15",
  "r16",
  "r17",
  "r18",
  "r19",
  "r20",
  "r21",
];
const HEAT_KEYS = ["h0", "h1", "h2", "h3", "h4"];
const SUN_KEYS = ["s0", "s1", "s2", "s3"];

function RainParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {RAIN_KEYS.map((key, i) => (
        <div
          key={key}
          className="absolute w-0.5 rounded-full opacity-40"
          style={{
            left: `${(i * 4.5 + Math.sin(i) * 3) % 100}%`,
            top: `-${10 + (i % 20)}%`,
            height: `${16 + (i % 20)}px`,
            background: "oklch(0.78 0.1 220 / 0.7)",
            animation: `rain-fall ${0.6 + (i % 6) * 0.1}s linear ${(i % 10) * 0.15}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function HeatShimmer() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {HEAT_KEYS.map((key, i) => (
        <div
          key={key}
          className="absolute bottom-16 w-1"
          style={{
            left: `${15 + i * 17}%`,
            height: "80px",
            background:
              "linear-gradient(to top, oklch(0.85 0.14 60 / 0.3), transparent)",
            animation: `heat-shimmer ${1.2 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
            borderRadius: "50%",
            filter: "blur(3px)",
          }}
        />
      ))}
    </div>
  );
}

function StormDarkness() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.2 0.05 270 / 0.35) 0%, transparent 60%)",
      }}
    />
  );
}

function SunRays() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {SUN_KEYS.map((key, i) => (
        <div
          key={key}
          className="absolute top-0"
          style={{
            left: `${25 + i * 15}%`,
            width: "2px",
            height: "35%",
            background:
              "linear-gradient(to bottom, oklch(0.95 0.12 80 / 0.5), transparent)",
            transform: `rotate(${-15 + i * 10}deg)`,
            transformOrigin: "top center",
            animation: `sun-pulse ${2 + i * 0.5}s ease-in-out ${i * 0.4}s infinite`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}

function CloudyMist() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.85 0.02 220 / 0.2) 0%, transparent 40%)",
      }}
    />
  );
}

export function WeatherOverlay({ weather }: WeatherOverlayProps) {
  const data = WEATHER_DATA[weather];

  return (
    <>
      {weather === "rainy" && <RainParticles />}
      {weather === "hot" && <HeatShimmer />}
      {weather === "stormy" && <StormDarkness />}
      {weather === "sunny" && <SunRays />}
      {weather === "cloudy" && <CloudyMist />}

      <div
        className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-black/25 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 shadow-md"
        data-ocid="weather.badge"
      >
        <span className="text-xl animate-float-gentle">{data.emoji}</span>
        <span className="text-sm font-body font-semibold text-white/90">
          {data.label}
        </span>
      </div>
    </>
  );
}

export function WeatherStyles() {
  const injected = useRef(false);
  useEffect(() => {
    if (injected.current) return;
    injected.current = true;
    const style = document.createElement("style");
    style.textContent = `
      @keyframes rain-fall {
        0% { transform: translateY(0); opacity: 0.5; }
        80% { opacity: 0.4; }
        100% { transform: translateY(110vh); opacity: 0; }
      }
      @keyframes heat-shimmer {
        0%, 100% { transform: scaleX(1) scaleY(1); opacity: 0.4; }
        50% { transform: scaleX(1.4) scaleY(1.3); opacity: 0.2; }
      }
      @keyframes sun-pulse {
        0%, 100% { opacity: 0.5; transform: scaleY(1); }
        50% { opacity: 0.8; transform: scaleY(1.1); }
      }
    `;
    document.head.appendChild(style);
  }, []);
  return null;
}
