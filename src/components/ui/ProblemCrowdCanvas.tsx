"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion";

const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;

const PEEPS = [
  "381d6479-f5b5-49ca-82f3-474c87c62996",
  "9df39fca-20db-4273-bf7e-488d04a13321",
  "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5",
  "3ccafa92-f479-4885-a6fb-0af92993b7f6",
  "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0",
  "3f775475-8920-4f55-b7c1-16bf192a0b1f",
  "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca",
  "4bd0452d-b321-4488-b57a-0c52dc73ceb1",
  "5d3553c5-a46f-4238-bcb5-02ff60b0f907",
  "6669baf9-e6d8-476b-abd4-e3d52517aee8",
  "2a2fffcb-9e4e-4610-a2ec-c2c334e29001",
  "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8",
  "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1",
  "d9738cd5-9685-47c4-9eab-e004c4d83776",
  "706557e0-8408-4b07-bcab-2968cf4c493e",
  "45a054f3-181d-4746-983d-12be5078e2f0",
  "38ab3806-883c-4868-9198-a1db96941d06",
  "6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e",
  "25b3470e-e046-42f5-9b36-591d37e72d28",
].map(ASSET);

export type ReachItem = {
  tag: string;
  tc: "caution" | "route" | "plain" | "reject";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "caution" | "route" | "plain" | "reject";
  reply: string;
};

const DEFAULT_DATA: ReachItem[] = [
  {
    tag: "Cold call",
    tc: "plain",
    signal: "PI firm · 8 lawyers · Front desk",
    lab: "Gatekeeper",
    line: "Hi, is the managing partner available?",
    rtag: "Blocked",
    rc: "reject",
    reply: "We don't take vendor calls.",
  },
  {
    tag: "Cold email",
    tc: "caution",
    signal: "Managing partner · 15+ pitches/wk",
    lab: "Generic pitch",
    line: "Quick question about saving your firm hours —",
    rtag: "Deleted",
    rc: "reject",
    reply: "Reads like SaaS spam.",
  },
  {
    tag: "Agency",
    tc: "reject",
    signal: "Mass blast · Unverified list",
    lab: "Main domain",
    line: "Following up on my last 4 emails...",
    rtag: "Burned",
    rc: "reject",
    reply: "Domain flagged. Wrong buyer.",
  },
  {
    tag: "Verified owner",
    tc: "route",
    signal: "PI firm · 8 lawyers · Austin",
    lab: "CASE Method",
    line: "Plain-text note for your practice area —",
    rtag: "Booked",
    rc: "route",
    reply: "Meeting booked · Tue 10:00",
  },
];

const CSS = `
.pcc{--base:#faf9fd;--c1:#ddd6fe;--c2:#c4b5fd;--c3:#ede9fe;--ac:109,40,217;--route:rgb(var(--ac));--route2:#5b21b6;--tint:#ede9fe;--panel:#ffffff;--ink:#14110f;--muted:#5b5570}
.pcc,.pcc *{box-sizing:border-box}
.pcc{position:relative;width:100%;height:390px;overflow:hidden;background:var(--base);color:var(--ink);font-family:var(--font-inter),system-ui,sans-serif;-webkit-font-smoothing:antialiased}
@media(min-width:768px){.pcc{height:430px}}
.pcc .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.pcc .bg i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.38;will-change:transform}
.pcc .b1{left:-12%;top:42%;width:54%;height:84%;background:var(--c1);animation:pcc-d1 24s ease-in-out infinite alternate}
.pcc .b2{left:26%;top:50%;width:52%;height:76%;background:var(--c2);animation:pcc-d2 28s ease-in-out infinite alternate}
.pcc .b3{right:-14%;top:36%;width:54%;height:88%;background:var(--c3);animation:pcc-d3 26s ease-in-out infinite alternate}
.pcc .dome{position:absolute;left:-28%;right:-28%;top:-65%;height:115%;border-radius:50%;background:radial-gradient(closest-side,#ffffff 62%,rgba(255,255,255,.88) 78%,rgba(255,255,255,0) 100%)}
@keyframes pcc-d1{to{transform:translate(8%,-6%) scale(1.07)}}
@keyframes pcc-d2{to{transform:translate(-7%,-4%) scale(1.09)}}
@keyframes pcc-d3{to{transform:translate(-6%,5%) scale(1.05)}}
.pcc .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
.pcc .beacon{position:absolute;z-index:5;left:50%;top:22px;transform:translateX(-50%)}
.pcc .btile{height:42px;padding:0 18px;border-radius:12px;background:var(--route);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-family:var(--font-inter-tight),var(--font-inter),sans-serif;font-weight:700;font-size:16px;letter-spacing:-0.02em;white-space:nowrap;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 0 0 5px rgba(255,255,255,.75),0 0 0 6px rgba(var(--ac),.16),0 14px 28px -10px rgba(var(--ac),.65)}
.pcc .compose{position:absolute;z-index:5;left:50%;top:82px;pointer-events:none}
.pcc .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content}
.pcc .cbox{display:flex;align-items:center;gap:8px;height:30px;padding:0 12px 0 5px;border-radius:999px;background:rgba(255,255,255,.95);border:1px solid rgba(109,40,217,.14);box-shadow:0 12px 26px -12px rgba(20,17,15,.22);font-size:12.5px;white-space:nowrap;transform:scale(0);transform-origin:50% 0}
.pcc .cbox .lab{height:20px;padding:0 8px;border-radius:999px;background:var(--tint);color:var(--route2);font:600 11px/20px var(--font-inter),sans-serif}
.pcc .caret{width:1.5px;height:14px;margin-left:-4px;background:var(--route);animation:pcc-blink 1s steps(1) infinite}
@keyframes pcc-blink{50%{opacity:0}}
.pcc .crowd{position:absolute;z-index:2;left:0;right:0;top:118px;bottom:0;pointer-events:none}
.pcc .pw{position:absolute;left:0}
.pcc .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.pcc .hp{position:relative;width:100%;height:100%}
.pcc .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.pcc .ok{position:absolute;left:64%;top:8%;width:22px;height:22px;border-radius:50%;background:var(--route);box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(var(--ac),.6);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
.pcc .ok svg{width:12px;height:12px}
.pcc .pw.done .ok{transform:scale(1)}
.pcc .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
.pcc .tip .cen{top:auto;bottom:0}
.pcc .tbox{position:relative;display:flex;align-items:center;gap:7px;height:34px;padding:0 12px 0 7px;border-radius:10px;background:var(--panel);border:1px solid rgba(20,17,15,.1);box-shadow:0 14px 32px -12px rgba(20,17,15,.24),0 2px 6px -2px rgba(20,17,15,.08);font-size:12.5px;font-weight:600;white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
.pcc .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--panel);border-right:1px solid rgba(20,17,15,.1);border-bottom:1px solid rgba(20,17,15,.1);transform:rotate(45deg)}
.pcc .tbox.reply{font-weight:500}
.pcc .tg{display:inline-flex;align-items:center;height:21px;padding:0 7px;border-radius:6px;font-size:11.5px;font-weight:600}
.pcc .tg.caution{color:#7a5a12;background:#fbf3db}
.pcc .tg.route{color:#0f7a4f;background:#e3f5ec}
.pcc .tg.reject{color:#b93124;background:#fdecea}
.pcc .tg.plain{color:#5b5570;background:#f3f0fa}
@media (prefers-reduced-motion:reduce){.pcc *{animation:none!important;transition:none!important}}
`;

interface Person {
  el: HTMLDivElement;
  pe: HTMLElement;
  hp: HTMLElement;
  img: HTMLImageElement;
  t: number;
  depth: number;
  w: number;
  h: number;
  dir: number;
  speed: number;
  x: number;
  v: number;
  state: "walk" | "locked" | "read";
  reached: boolean;
  ph: number;
  f: number;
  bob: number;
  px: number;
}

interface ReachSlot {
  tip: HTMLDivElement;
  box: HTMLDivElement;
  p: Person | null;
  d?: ReachItem;
  t0: number;
  st: number;
  ly: number;
  hx: number;
  hy?: number;
  ty: number;
}

export function ProblemCrowdCanvas({
  data = DEFAULT_DATA,
  className = "",
}: {
  data?: ReachItem[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const $ = <T extends HTMLElement>(s: string) => root.querySelector(s) as T;
    const frozen =
      !!navigator.webdriver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $<HTMLCanvasElement>(".fx");
    const maybeG = fx.getContext("2d");
    if (!maybeG) return;
    const g: CanvasRenderingContext2D = maybeG;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = root.clientWidth;
    let H = root.clientHeight;

    const size = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);

    const AC = "109,40,217";
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC},${o})`;
    const BY = 46;
    const TOP = 118;
    const getBH = () => Math.max(220, H - TOP);

    const crowd = $<HTMLDivElement>(".crowd");
    const P: Person[] = [];
    crowd.innerHTML = "";

    const fade = (p: Person) =>
      `blur(${Math.max(0, (74 - p.t) * 0.04).toFixed(2)}px) contrast(${(
        0.38 +
        0.3 * p.depth
      ).toFixed(2)}) brightness(${(1 / (0.7 + 0.15 * p.depth)).toFixed(2)})`;

    function place(p: Person, anywhere: boolean) {
      p.t = 34 + rnd() * 52;
      p.depth = (p.t - 34) / 52;
      p.w = 110 + (p.t - 34) * 1.9;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 64 / (12 + rnd() * 24);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.5 + p.speed * 0.22;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = "pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(
        1
      )}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    for (let i = 0; i < 32; i++) {
      const el = document.createElement("div");
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector("img") as HTMLImageElement;
      img.onerror = () => {
        if (img.src !== PEEPS[0]) {
          img.src = PEEPS[0];
        }
      };
      const p: Person = {
        el,
        pe,
        hp,
        img,
        t: 0,
        depth: 0,
        w: 0,
        h: 0,
        dir: 1,
        speed: 1,
        x: 0,
        v: 1,
        state: "walk",
        reached: false,
        ph: 0,
        f: 1,
        bob: 0,
        px: 0,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: Person): [number, number] => [
      p.px,
      TOP + (getBH() * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    const S: ReachSlot[] = [0, 1].map(() => {
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>';
      root.appendChild(tip);
      return {
        tip,
        box: tip.querySelector(".tbox") as HTMLDivElement,
        p: null,
        t0: 0,
        st: 0,
        ly: 0,
        hx: 0,
        ty: 0,
      };
    });

    const btile = $<HTMLDivElement>(".btile");
    const cbox = $<HTMLDivElement>(".cbox");
    const clab = $<HTMLSpanElement>(".cbox .lab");
    const ctxt = $<HTMLSpanElement>(".cbox .txt");
    let comp: { d: ReachItem; t0: number; n: number } | null = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 420, damping: 22 }
            : { duration: 0.2 }
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const flip = (s: ReachSlot) => {
      const d = s.d;
      if (!d) return;
      const set = () => {
        s.box.className = "tbox reply";
        s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`;
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(
          () => {
            set();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: "spring", stiffness: 480, damping: 20 }
            );
          }
        );
      } else {
        set();
      }
    };

    const hop = (p: Person) => {
      if (A) {
        A(
          p.hp,
          { y: [0, -18, 0], scale: [1, 1.05, 1] },
          { duration: 0.55, ease: [0.3, 0, 0.3, 1] }
        );
      }
    };

    const bump = (k: number) => {
      if (A) {
        A(
          btile,
          { scale: [1, k, 1] },
          { duration: 0.45, ease: [0.3, 0, 0.2, 1] }
        );
      }
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const ok = (p: Person) => {
        if (p.state !== "walk" || p.reached || p.t < 46) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.2;
        return (
          p.px > W * 0.15 &&
          p.px < W * 0.85 &&
          f > W * 0.12 &&
          f < W * 0.88 &&
          Math.abs(p.px - cx) > 90 &&
          act.every((a) => Math.abs(a - p.px) > 280)
        );
      };
      let c = P.filter(ok);
      const pref = c.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) c = pref;
      if (!c.length) return null;
      side = -side;
      return c[(rnd() * c.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.2;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 4.2;
      p.state = "locked";
      p.el.style.zIndex = "200";
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }

    const envelope = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.5);
      g.shadowBlur = 14;
      g.fillStyle = "#fff";
      g.strokeStyle = COL;
      g.lineWidth = 2;
      g.lineJoin = "round";
      g.beginPath();
      g.roundRect(-14, -9.5, 28, 19, 4);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();
      g.beginPath();
      g.moveTo(-11.5, -6.5);
      g.lineTo(0, 2.5);
      g.lineTo(11.5, -6.5);
      g.stroke();
      g.restore();
    };

    function drawReach(
      s: ReachSlot,
      a: number,
      now: number,
      hx: number,
      hy: number
    ) {
      const p = s.p!;
      const P0 = [W / 2, BY];
      const P1 = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (20 + Math.abs(hx - P0[0]) * 0.06),
      ];
      const B = (u: number) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";

      if (a < 4.5) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.65);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 0.9);
        g.globalAlpha = 0.9 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 8.6) {
        g.save();
        g.lineWidth = 1.2;
        if (a < 4.5) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 20;
          seg(0, Math.min(1, a / 0.8), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (8.6 - a) / 0.5);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 3.5 && a < 4.5) {
        const u = ease((a - 3.5) / 1.0);
        g.save();
        g.shadowColor = al(0.75);
        g.shadowBlur = 12;
        for (let i = 0; i < 12; i++) {
          const u1 = u - (0.44 * i) / 12;
          const u0 = u - (0.44 * (i + 1)) / 12;
          if (u1 <= 0) break;
          const f = 1 - i / 12;
          g.globalAlpha = f * 0.2;
          g.lineWidth = 14 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.92;
          g.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        envelope(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
            (dx >= 0 ? 1 : -1) *
            0.6,
          Math.min(1, (a - 3.5) / 0.2)
        );
      }

      if (a >= 4.5 && a < 5.2) {
        const k = (a - 4.5) / 0.7;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.2;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.3, 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a >= 6.4 && a < 7.2) {
        const u = 1 - ease((a - 6.4) / 0.8);
        g.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.7;
          g.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.shadowColor = al(0.75);
        g.shadowBlur = 10;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 5.5, 0, 6.2832);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(q[0], q[1], 2.2, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      tmx = (e.clientX - root.getBoundingClientRect().left) / W - 0.5;
    };
    addEventListener("pointermove", onMove);

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.5 + 2.2 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(
            1
          )}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(
            s *
            0.7 *
            p.v
          ).toFixed(2)}deg)`;
        }
      }

      if (now >= nextAt) start(now);
      if (draw) g!.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p || !s.d) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;

        if (s.st < 1 && a >= 0.7) {
          s.st = 1;
          s.box.className = "tbox";
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`;
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.9) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 3.5) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.15);
        }
        if (s.st < 4 && a >= 4.5) {
          s.st = 4;
          p.state = "read";
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 12px ${al(0.55)})`;
          hop(p);
        }
        if (s.st < 5 && a >= 5.2) {
          s.st = 5;
          flip(s);
        }
        if (s.st < 6 && a >= 7.2) {
          s.st = 6;
          bump(1.08);
          if (d.rc === "route") {
            p.el.classList.add("done");
          }
        }
        if (s.st < 7 && a >= 8.9) {
          s.st = 7;
          pop(s.box, false);
          p.state = "walk";
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.4)})`;
        }
        if (a >= 9.4) {
          s.p = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.21 - 12;
          let lift = 0;
          for (const o of S) {
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 320 &&
              Math.abs(o.ty - s.ty) < 44
            ) {
              lift = -44;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          s.tip.style.transform = `translate(${hx.toFixed(1)}px,${(
            s.ty + s.ly
          ).toFixed(1)}px)`;
          drawReach(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 1.25) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }
    }

    let raf = 0;
    let visible = false;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    io.observe(root);

    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 0 &&
          S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
    } else {
      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        if (visible) {
          now += dt;
          tick(now, dt, true);
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, [data]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pcc rounded-2xl border border-[var(--line)] ${className}`.trim()}
    >
      <style>{CSS}</style>
      <div className="bg">
        <i className="b1" />
        <i className="b2" />
        <i className="b3" />
        <div className="dome" />
      </div>
      <div className="crowd" />
      <canvas className="fx" />
      <div className="beacon">
        <div className="btile gap-2">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <path
              d="M50 21.5L32 11L14 21.5V34.5L32 45L43 38.5"
              stroke="currentColor"
              strokeWidth="5.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <path
              d="M14 42.5L32 53L50 42.5V29.5L32 19L21 25.5"
              stroke="currentColor"
              strokeWidth="5.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <rect
              x="28.5"
              y="28.5"
              width="7"
              height="7"
              rx="2"
              transform="rotate(45 32 32)"
              fill="currentColor"
            />
          </svg>
          <span>
            <strong>SYS</strong>
            <span style={{ fontWeight: 500 }}>telligence</span>
          </span>
        </div>
      </div>
      <div className="compose">
        <div className="cen">
          <div className="cbox">
            <span className="lab" />
            <span className="txt" />
            <i className="caret" />
          </div>
        </div>
      </div>
    </div>
  );
}
