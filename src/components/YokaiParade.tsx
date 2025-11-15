// YokaiParade.tsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SakuraPetals } from "./SakuraPetals";

export type Logo = {
  src: string;
  alt?: string;
  href?: string;
};

const FETCH_URL = "/sponsors.json";

function getDisplayName(alt?: string, src?: string) {
  if (alt && alt.trim().length > 0) {
    // If alt contains " - " use left part, else return alt
    const parts = alt.split(" - ");
    return parts[0];
  }
  if (!src) return "Sponsor";
  // fallback: filename
  const m = src.split("/").pop() ?? src;
  return m.split(".")[0].replace(/[-_]/g, " ");
}

function injectFontLink() {
  // Nicer Japanese-style font: 'Sawarabi Mincho' (light, classic)
  const id = "yokai-sawarabi-font";
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Sawarabi+Mincho&display=swap";
  document.head.appendChild(link);
}

export default function YokaiParade() {
  const [logos, setLogos] = useState<Logo[]>([]);

  // load fonts once
  useEffect(() => {
    injectFontLink();
  }, []);

  // fetch logos once
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(FETCH_URL, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch sponsors");
        const data: Logo[] = await res.json();

        if (!cancelled) {
          const normalized = data.map((l) => ({
            ...l,
            src: l.src.startsWith("/") ? l.src : l.src.replace(/^\.?\//, "/"),
          }));
          setLogos(normalized);
        }
      } catch (err) {
        // fallback minimal set
        if (!cancelled) {
          setLogos([
            { src: "/sponsors/vivo.svg", alt: "vivo" },
            { src: "/sponsors/lenskart.png", alt: "Lenskart" },
            { src: "/sponsors/gfg.jpg", alt: "GeeksforGeeks" },
            { src: "/sponsors/coding-ninjas.png", alt: "Coding Ninjas" },
          ]);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className="w-full min-h-screen relative overflow-hidden text-white"
      aria-label="Sponsors section"
      style={{
        // scenic Japanese background (place /bg.jpg in public)
        backgroundImage: `url("/bg1.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      {/* soft dark overlay for legibility */}
      <div className="absolute inset-0 bg-black/45 pointer-events-none" />

      {/* Torii silhouette center (decorative) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
        <svg
          viewBox="0 0 1200 300"
          className="w-2/3 max-w-3xl opacity-10 md:opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          {/* stylized torii silhouette */}
          <path
            d="M100 60 H1100 v20 H100 z M130 80 q40 -40 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 M150 80 v120 M1050 80 v120"
            fill="currentColor"
            style={{ color: "#ffedd5" }}
          />
        </svg>
      </div>

      {/* background particle glow system (Torii particles) */}
      <SakuraPetals />

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-16 mt-10">
        {/* Heading */}
        <header className="text-center mb-12">
          <h2
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
            style={{
              fontFamily: "'Sawarabi Mincho', serif",
              letterSpacing: "-0.02em",
            }}
          >
            PAST SPONSORS
          </h2>
          <div className="mt-2 text-sm md:text-lg text-white-200/75">過去のスポンサー</div>
        </header>

        {/* Sponsor grid card container */}
        <div
          className="w-full bg-transparent rounded-2xl px-4 py-8"
          aria-hidden={false}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-start">
            {logos.map((logo, idx) => (
              <SponsorCard key={idx} logo={logo} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/** SponsorCard - static by default, glow on hover */
function SponsorCard({ logo }: { logo: Logo }) {
  const name = getDisplayName(logo.alt, logo.src);

  return (
    <motion.a
      href={logo.href ?? "#"}
      target="_blank"
      rel="noreferrer"
      className="group w-full"
      initial={false}
      // keep card static; no continuous motion
      whileHover={{
        scale: 1.06,
        zIndex: 40,
      }}
      style={{ display: "block" }}
    >
      <div
        className="mx-auto w-full max-w-xs md:max-w-sm bg-white/6 backdrop-blur-sm rounded-2xl border border-white/10
          p-6 flex flex-col items-center gap-4 transition-all duration-300"
        // ring + glow on hover via group hover
      >
        <div
          className="flex items-center justify-center bg-white rounded-lg w-full h-28 md:h-36"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.02), 0 6px 30px rgba(0,0,0,0.6)",
            transition: "box-shadow 250ms ease",
          }}
        >
          <img
            src={logo.src}
            alt={logo.alt ?? name}
            loading="lazy"
            draggable={false}
            className="max-h-20 md:max-h-24 object-contain"
            onError={(e) => {
              // fallback image
              (e.currentTarget as HTMLImageElement).src = "/sponsors/placeholder.png";
            }}
          />
        </div>

        {/* Sponsor name */}
        <div className="text-center">
          <p
            className="text-sm md:text-base font-semibold text-white truncate"
            title={name}
            style={{ letterSpacing: "0.02em" }}
          >
            {name}
          </p>
          {/* optional small alt text */}
          {/* {logo.alt && (
            <p className="text-xs text-white/60 mt-1 max-w-[160px] truncate">
              {logo.alt}
            </p>
          )} */}
        </div>

        {/* decorative underline glow when hovered */}
        {/* <motion.div
          className="w-full h-0.5 rounded-full mt-2"
          initial={{ background: "rgba(255,255,255,0.06)" }}
          whileHover={{ background: "linear-gradient(90deg, rgba(251,146,60,0.9), rgba(236,72,153,0.9))" }}
          transition={{ duration: 0.25 }}
          style={{ marginTop: 6 }}
        /> */}

        {/* glow ring using absolutely positioned pseudo element via extra div */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: "0 30px 80px rgba(236,72,153,0.08), 0 6px 30px rgba(99,102,241,0.06)",
            mixBlendMode: "screen",
          }}
        />
      </div>

      {/* card hover effect: separate overlay (for stronger glow) */}
      <style>{`
        a.group:hover > div {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 18px 60px rgba(99,102,241,0.08);
        }
        a.group:hover img {
          filter: saturate(1.05) contrast(1.02);
        }
      `}</style>
    </motion.a>
  );
}