"use client";

import { useEffect, useRef } from "react";
import {
  geoDistance,
  geoGraticule10,
  geoInterpolate,
  geoOrthographic,
  geoPath,
  type GeoPermissibleObjects,
} from "d3-geo";
import { useMotionAllowed } from "@/hooks/use-motion";
import { site } from "@/content";

/**
 * Hero globe.
 * Plays once: the USA lights up, a line flies from Pennsylvania to Kosovo while the globe turns,
 * then it zooms right in on Kosovo. After that it settles into a calm view with both places in
 * sight and a dot travelling along the line. With motion off it shows the settled view.
 */

const S = 500; // viewBox size
const R = 212; // globe radius at zoom 1
const PA: [number, number] = [-77.19, 40.88];
const KS: [number, number] = [20.9, 42.6];
const C0: [number, number] = [-82, 34]; // start view: USA
const C1: [number, number] = [14, 38]; // where the line lands
const CB: [number, number] = [-28, 40]; // settled view: both places
const ZOOM = 18; // close-up on Kosovo

const COLORS = {
  water: "#eef2f5",
  waterEdge: "#d5dde3",
  grid: "#ffffff",
  land: "#c3cfc7",
  coast: "#a9b6ae",
  highlight: "#2F6BFF",
  state: "#0B2F8F",
  ink: "#15252D",
};

// Timeline of the opening, in ms.
const T = { usIn: [0, 700], arc: [900, 4100], zoom: [4200, 5600], ksIn: [4300, 5200], settle: [7000, 8600] } as const;
const LOOP = 3600; // settled view: one dot trip
const PLAYED = "krio-globe-played";
function markPlayed() {
  try {
    sessionStorage.setItem(PLAYED, "1");
  } catch {
    /* ignore */
  }
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (t: number, [a, b]: readonly [number, number]) => clamp((t - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const along = geoInterpolate(PA, KS);
const turnA = geoInterpolate(C0, C1);
const toKs = geoInterpolate(C1, KS);
const back = geoInterpolate(KS, CB);

type Geo = {
  land: GeoPermissibleObjects;
  usa: GeoPermissibleObjects;
  pennsylvania: GeoPermissibleObjects;
  kosovo: GeoPermissibleObjects;
};

function arcTo(t: number): GeoPermissibleObjects {
  const n = Math.max(2, Math.ceil(90 * t));
  return { type: "LineString", coordinates: Array.from({ length: n + 1 }, (_, i) => along((t * i) / n)) };
}

export function HeroGlobe() {
  const motion = useMotionAllowed();
  const wrap = useRef<HTMLDivElement>(null);
  const { from, to } = site.hero.globe;

  useEffect(() => {
    let geo: Geo | null = null;
    let raf = 0;
    let visible = true;
    let start = 0;
    let cancelled = false;
    // The opening plays once per visit; after that (or after motion was paused) start in the settled view.
    let offset = 0;
    try {
      if (sessionStorage.getItem(PLAYED) === "1") offset = T.settle[1];
    } catch {
      /* storage blocked: play the opening */
    }

    const proj = geoOrthographic()
      .translate([S / 2, S / 2])
      .clipAngle(90)
      .clipExtent([
        [-10, -10],
        [S + 10, S + 10],
      ])
      .precision(0.4);
    const path = geoPath(proj);
    const grid = geoGraticule10();
    const r: Record<string, Element | null> = {};
    wrap.current?.querySelectorAll("[data-k]").forEach((el) => {
      r[(el as HTMLElement | SVGElement).dataset.k as string] = el;
    });
    const d = (k: string, obj: GeoPermissibleObjects | null) => r[k]?.setAttribute("d", obj ? (path(obj) ?? "") : "");
    const op = (k: string, v: number) => r[k]?.setAttribute("opacity", String(v));

    function chip(k: string, p: [number, number], center: [number, number], o: number, below = false) {
      const el = r[k] as HTMLDivElement | null;
      if (!el) return;
      // In the close-up the label sits under Kosovo so the shape stays visible.
      const label = el.lastElementChild as HTMLElement | null;
      if (label) label.style.top = below ? "70px" : "";
      const facing = geoDistance(p, center) < Math.PI / 2 - 0.08;
      const xy = proj(p);
      el.style.opacity = String(facing ? o : 0);
      if (xy) {
        el.style.left = `${(xy[0] / S) * 100}%`;
        el.style.top = `${(xy[1] / S) * 100}%`;
      }
    }

    function draw(e: number) {
      if (!geo) return;
      const settled = e >= T.settle[1];
      let center: [number, number];
      let zoom = 1;
      let arc = 1;
      let us = 1;
      let ks = 1;
      let dot = -1;

      if (!settled) {
        us = ease(seg(e, T.usIn));
        arc = ease(seg(e, T.arc));
        const z = ease(seg(e, T.zoom));
        const s = ease(seg(e, T.settle));
        ks = ease(seg(e, T.ksIn));
        center = s > 0 ? back(s) : z > 0 ? toKs(z) : turnA(arc);
        // Zoom on a log scale so the close-up feels like one smooth move.
        const zIn = Math.pow(ZOOM, z);
        zoom = s > 0 ? Math.pow(ZOOM, 1 - s) : zIn;
        if (arc > 0.001 && arc < 0.999) dot = arc;
      } else {
        const t = e - T.settle[1];
        const sway = Math.sin(t / 4200) * 5;
        center = [CB[0] + sway, CB[1]];
        dot = ease((t % LOOP) / LOOP);
      }

      proj.rotate([-center[0], -center[1]]).scale(R * zoom);
      d("sphere", { type: "Sphere" });
      d("grid", grid);
      d("land", geo.land);
      d("usa", geo.usa);
      d("pa", geo.pennsylvania);
      d("ks", geo.kosovo);
      d("ksGlow", geo.kosovo);
      d("guide", arcTo(1));
      d("arc", arc > 0.001 ? arcTo(arc) : null);
      op("usa", 0.25 + 0.75 * us);
      op("pa", us);
      op("ks", 0.4 + 0.6 * ks);
      op("ksGlow", ks * clamp((zoom - 2) / 6));
      op("guide", 0.8 * us);

      const head = r.head as SVGCircleElement | null;
      if (head) {
        const p = dot >= 0 ? along(dot) : null;
        const xy = p ? proj(p) : null;
        const show = !!(p && xy && geoDistance(p, center) < Math.PI / 2);
        head.setAttribute("opacity", show ? "1" : "0");
        if (xy) {
          head.setAttribute("cx", String(xy[0]));
          head.setAttribute("cy", String(xy[1]));
        }
      }
      chip("chipFrom", PA, center, us * (zoom > 3 ? 0 : 1));
      chip("chipTo", KS, center, ks, zoom > 4);
    }

    function frame(now: number) {
      if (!start) start = now - offset;
      const e = now - start;
      if (e >= T.settle[1]) markPlayed();
      draw(e);
      if (visible && !cancelled) raf = requestAnimationFrame(frame);
    }

    fetch("/geo/globe.json")
      .then((res) => res.json())
      .then((data: Geo) => {
        if (cancelled) return;
        geo = data;
        if (motion) {
          raf = requestAnimationFrame(frame);
        } else {
          markPlayed();
          draw(T.settle[1] + LOOP * 0.5); // settled view, still
        }
      })
      .catch(() => {
        /* the water circle stays; the page works without the map */
      });

    // Stop drawing while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (motion && visible && !was && geo && !cancelled) {
        // resume from where it was, without replaying the opening
        raf = requestAnimationFrame(frame);
      }
    });
    if (wrap.current) io.observe(wrap.current);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [motion]);

  const chipClass =
    "pointer-events-none absolute flex w-max max-w-none -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-[10px] border border-line bg-white py-1.5 pl-1.5 pr-3 shadow-[0_10px_24px_-14px_rgba(11,13,16,0.35)] transition-opacity duration-300";

  return (
    <div
      ref={wrap}
      role="img"
      aria-label={`Globe: a line from ${from.place}, USA (${from.label.toLowerCase()}) to ${to.place} (${to.label.toLowerCase()}).`}
      className="relative aspect-square w-full max-w-[260px] sm:max-w-[400px] md:max-w-[500px]"
    >
      <svg
        viewBox={`0 0 ${S} ${S}`}
        className="absolute inset-0 h-full w-full overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <circle cx={S / 2} cy={S / 2} r={R} fill={COLORS.water} />
        <path data-k="sphere" fill={COLORS.water} stroke={COLORS.waterEdge} strokeWidth={1.2} />
        <path data-k="grid" fill="none" stroke={COLORS.grid} strokeOpacity={0.55} strokeWidth={0.7} />
        <path data-k="land" fill={COLORS.land} stroke={COLORS.coast} strokeWidth={0.6} />
        <path data-k="usa" fill={COLORS.highlight} fillOpacity={0.85} stroke="#fff" strokeWidth={0.8} opacity={0} />
        <path data-k="pa" fill={COLORS.state} stroke="#fff" strokeWidth={1} opacity={0} />
        <path data-k="ks" fill={COLORS.highlight} stroke="#fff" strokeWidth={1.5} opacity={0} />
        <path
          data-k="ksGlow"
          fill="none"
          stroke={COLORS.highlight}
          strokeWidth={6}
          strokeOpacity={0.35}
          strokeLinejoin="round"
          opacity={0}
        />
        <path data-k="guide" fill="none" stroke="#fff" strokeWidth={1.4} strokeDasharray="2 6" opacity={0} />
        <path data-k="arc" fill="none" stroke={COLORS.ink} strokeWidth={2} strokeLinecap="round" />
        <circle data-k="head" r={5.5} fill={COLORS.highlight} stroke="#fff" strokeWidth={2} opacity={0} />
      </svg>

      <div
        data-k="chipFrom"
        aria-hidden="true"
        className="pointer-events-none absolute opacity-0"
        style={{ left: "30%", top: "40%" }}
      >
        <span className="bg-accent absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full ring-2 ring-white" />
        <span className={`${chipClass} -top-[58px]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/flags/us.svg"
            alt=""
            width={28}
            height={21}
            className="h-[21px] w-7 rounded-[3px] ring-1 ring-black/10"
          />
          <span className="leading-tight">
            <span className="text-ink block text-[13px] font-semibold">{from.place}</span>
            <span className="text-muted block text-[11px]">{from.label}</span>
          </span>
        </span>
      </div>

      <div
        data-k="chipTo"
        aria-hidden="true"
        className="pointer-events-none absolute opacity-0"
        style={{ left: "70%", top: "40%" }}
      >
        <span className="bg-accent absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full ring-2 ring-white" />
        <span className={`${chipClass} -top-[58px]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/flags/xk.svg"
            alt=""
            width={28}
            height={21}
            className="h-[21px] w-7 rounded-[3px] ring-1 ring-black/10"
          />
          <span className="leading-tight">
            <span className="text-ink block text-[13px] font-semibold">{to.place}</span>
            <span className="text-muted block text-[11px]">{to.label}</span>
          </span>
        </span>
      </div>
    </div>
  );
}
