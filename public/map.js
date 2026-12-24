/* Living background: a dotted world map with routes from home to every region worked with.
   Top of the page: the whole world. Experience: the map travels to the region of the job being read. */
(() => {
  'use strict';
  const LAND = '00000000003f80000700000000ffffffff00000000000000000f0000003fffff000000000000000.00000000007f6861ce3ffc00007ffffffc00000000000000001c00300fffffffffff00000000000.00000000007dfff0e87ffe0000fffffffc00000000000000003c007bffffffffffff003fe000000.003f80000000fff81e3ffff0002ffffff600000000007e00000600f9fffffffffffffffffff0000.01fffff03fd87ffe670707fc0077fffff8000000000fff80000030fbfffffffffffffffffffb83f.0fffffffffffe0e027e781f8001fffffc0000000003ffffc0031bf3dfffffffffffffffffffffff.03ffffffffffffffffef867f803ffff80000000000ffffff11fffff9fffffffffffffffffffffff.0cfffffffffffffffff800fde03fffe0020c000001ffffce5ffffff7fffffffffffffffffffffff.1ffffffffffffffffff60ffc801ffe0001fe000007fe3fe1fffffffffffffffffffffffffffffff.007fffffffffffffffe7807f000ffc0001f000000ffcfff7fffffffffffffffffffffffffffffff.07ffffffffffffffff80003d0007f800000000007ff3fffffffffffffffffffffffffffffffffff.0ffffffffffffffffc002f800003f00000000000ffe1fffffffffffffffffffffffffffffffeffc.07ffbbfffffffffff8000ff00000700000000000ffe3ffffffffffffffffffffffffffffff89fe0.00ff601ffffffffff80007f08000000000000000fff007fffffffffffffffffffffffffffe07000.002e0003fffffffffc000ffbc000000000000200e7c0fffffffffffffffffffffffffff0000e000.000980007ffffffffe0007ffe0000000000003800bc17fffffffffffffffffffffffffc0003e000.002000001fffffffffe007ffe0000000000003803bc3ffffffffffffffffffffffffff00007e000.010000000ffffffffffc0ffff8000000000001c01403fffffffffffffffffffffffffe0000fc000.0000000007ffffffffff1ffffe00000000001ce01a7fffffffffffffffffffffffffff480078000.0000000003ffffffffff1fffff00000000001de1fffffffffffffffffffffffffffffff80070000.0000000001ffffffffff9fffff000000000033f1ffffffffffffffffffffffffffffffe80060000.0000000001fffffffffffffff9000000000001f7ffffffffffffffffffffffffffffffec0000000.0000000000bffffffffffffc030000000000001fffffffffffffffffffffffffffffffec0000000.00000000007ffffffffffff387c00000000001bfffffffffffffffffffffffffffffffc80000000.00000000002fffffffffffef02e00000000000ffffffffffffffffffffffffffffffffc80000000.00000000003fffffffffffff000000000000003ffffffee7ff1fffffffffffffffffff8c0000000.00000000003ffffffffffffff00000000000003ffdfffc77fc3fffffffffffffffffff000000000.00000000003ffffffffffff9800000000000003ffc7ff803fc7ffffffffffffffffffe0c0000000.00000000003fffffffffffe00000000000001ffc073ff000fc3ffffffffffffffffff81e0000000.00000000003fffffffffffe00000000000001ffc138ff0007e1fffffffffffffffff80300000000.00000000003fffffffffff400000000000001ff010e7f3ffff07ffffffffffffffff80300000000.00000000003fffffffffff000000000000001fe010471fffff0fffffffffffffff3e00300000000.00000000001ffffffffffa000000000000003fe000031ffffe0ffffffffffffffc0700300000000.00000000000ffffffffffc000000000000001fc003830fffff0ffffffffffffffe0300600000000.00000000000ffffffffffc00000000000000060ff80106dfffffffffffffffffff8381e00000000.000000000007fffffffffc00000000000000023ff800000fffffffffffffffffff038fe00000000.000000000003fffffffff80000000000000007fff000000fffffffffffffffffff0033000000000.000000000000ffffffffe0000000000000001ffff800001fffffffffffffffffff8070000000000.0000000000007fffffffc0000000000000001fffff87001fffffffffffffffffff8020000000000.0000000000006fffffff80000000000000003fffffc7fbbfffffffffffffffffffc000000000000.00000000000027ffffc580000000000000003ffffffffffffe7fffffffffffffffc000000000000.00000000000017fff000c0000000000000007fffffffffdffe7fffffffffffffffc000000000000.0000000000001bffe000c000000000000001ffffffffff9ffe3fffffffffffffff8000000000000.0000000000000dffe000d000000000000001ffffffffffcfff89ffffffffffffff0000000000000.00000000000004ffe0004000000000000003ffffffffffc7ffc0ffffffffffffff0000000000000.000000000000047fc0000000000000000007ffffffffffe7ffce00fffffffffffe4000000000000.000000000000013fc000000000000000000fffffffffffe3ffff807ffffffffff88000000000000.000000000000001fc002f00000000000000ffffffffffff1ffff803ffffbffffc00000000000000.000000000000001fe0700c0000000000000ffffffffffff9ffff801fffc1fff9000000000000000.000400000000001fe070070000000000000ffffffffffff8ffff0007ffc1fff0000000000000000.000400000000000ff0e0007000000000000ffffffffffff8ffff0007ff00ffe2000000000000000.0000000000000003ffe00c0000000000000ffffffffffffc7ffc0003fe007ff0004000000000000.0000000000000000ffe0000000000000000ffffffffffffe3ff00003fc007ff800c000000000000.000000000000000003fe000000000000000ffffffffffffe3fc00003f0000ffc00c000000000000.000000000000000001fe000000000000001fffffffffffff3f000001f0000ffc00c000000000000.0000000000000000003e000000000000000fffffffffffffbc000001f0000ffc003000000000000.0000000000000000000e000000000000000fffffffffffffc0000001f00004fc000800000000000.0000000000000000000600d8000000000007ffffffffffffe1800000f000047c002800000000000.0000000000000000000603fed00000000003ffffffffffffff800000e0000030001800000000000.0000000000000000000133fff00000000001ffffffffffffff80000068000c20020400000000000.000000000000000000004ffff80000000001ffffffffffffff80000008000400003c00000000000.000000000000000000000ffffc0000000000ffffffffffffff00000008000200040800000000000.0000000000000000000007ffffc0000000003ff1fffffffffe000000000003000c0000000000000.0000000000000000000007fffff0000000001800fffffffffe000000000033801e0000000000000.0000000000000000000007fffff80000000000000ffffffffc000000000019803c0000000000000.000000000000000000000ffffff80000000000000ffffffff800000000000c80fc0000000000000.000000000000000000001ffffffc0000000000000ffffffff000000000000743fe0900000000000.000000000000000000003ffffff80000000000001fffffffc000000000000783fc9100000000000.000000000000000000003fffffff0000000000001fffffff8000000000000383fc2138000000000.000000000000000000003fffffffc000000000001fffffff80000000000001c1f9c018800000000.000000000000000000003ffffffffe00000000000fffffff00000000000001e0f9419ff00000000.000000000000000000007fffffffff000000000007fffffe00000000000000e0002007fe0000000.000000000000000000007fffffffffe00000000003fffffe000000000000002000a000ff1800000.000000000000000000007fffffffffe00000000003fffffc00000000000000180000007f9080000.000000000000000000001fffffffffe00000000001fffffe000000000000000fc000007f8000000.000000000000000000001fffffffffe00000000001fffffe000000000000000016a60018c000000.000000000000000000000fffffffffe00000000001fffffe0000000000000000010800006008000.000000000000000000000fffffffffc00000000001ffffff0000000000000000000000000002000.0000000000000000000007ffffffff800000000001ffffff0000000000000000000000080000000.0000000000000000000007ffffffff000000000001ffffff010000000000000000003e0c0000000.0000000000000000000003ffffffff000000000003ffffff018000000000000000027e0c0000000.0000000000000000000003ffffffff000000000003ffffff03800000000000000007fc0e0000000.0000000000000000000000ffffffff000000000003fffffe0f00000000000000000fff0e0000000.00000000000000000000003ffffffe000000000003fffffc1f00000000000000003fffdf0000000.00000000000000000000001ffffffe000000000003fffff01f00000000000000003fffff0000000.00000000000000000000001ffffffe000000000001ffffe01f00000000000000007fffff8000000.00000000000000000000001ffffffc000000000001ffffe01e0000000000000003ffffffc000800.00000000000000000000001ffffffc000000000000ffffe03e000000000000000fffffffe000200.00000000000000000000001ffffff8000000000000ffffe03e000000000000003ffffffff000000.00000000000000000000001fffff80000000000000ffffe01c000000000000003ffffffff800000.00000000000000000000001fffff00000000000000ffffc01c000000000000003ffffffffc00000.00000000000000000000001ffffe000000000000007fff8000000000000000003ffffffffc00000.00000000000000000000001ffffe000000000000007fff8000000000000000001ffffffffc00000.00000000000000000000003ffffe000000000000003fff8000000000000000001ffffffffe00000.00000000000000000000003ffffc000000000000003fff0000000000000000000ffffffffc00000.00000000000000000000003ffff8000000000000001ffe0000000000000000000ffffffffc00000.00000000000000000000003ffff0000000000000000ffc0000000000000000000fff9ffffc00000.00000000000000000000003fffe0000000000000001ff80000000000000000000ff807fff800000.00000000000000000000003fffe0000000000000000f600000000000000000000ff003fff800000.00000000000000000000007ffc000000000000000000000000000000000000000600007ff000008.00000000000000000000007ffe000000000000000000000000000000000000000000003ff000004.00000000000000000000007ffe000000000000000000000000000000000000000000003fe000002.0000000000000000000000fffe000000000000000000000000000000000000000000001d8000003.0000000000000000000000ffe000000000000000000000000000000000000000000000000000007.0000000000000000000000ffc000000000000000000000000000000000000000000000000000003.0000000000000000000000ff000000000000000000000000000000000000000000000001c00001a.00000000000000000000007f800000000000000000000000000000000000000000000001c000018.00000000000000000000007f0000000000000000000000000000000000000000000000000000070.0000000000000000000001ff00000000000000000000000000000000000000000000000000001e0.0000000000000000000001fc00000000000000000000000000000000000000000000000000003c0.0000000000000000000000fc0000000000000000000000000000000000000000000000000000000.0000000000000000000001fe0000000000000000000000000000000000000000000000000000000.0000000000000000000003fc0000000000000000000000000000002000000000000000000000000.0000000000000000000003f80000000000000000000000000000000000000000000000000000000.0000000000000000000001f00c00000000000000000000000000000000000000000000000000000.0000000000000000000001f00000000000000000000000000000000000000000000000000000000.0000000000000000000000f80000000000000000000000000000000000000000000000000000000.00000000000000000000003f0000000000000000000000000000000000000000000000000000000'.split('.'), LON = -170, LAT = 74, STEP = 1.1, HOME = 'asia';
  // at: longitude, latitude. side: label above (-1) or below (1). near: map width in degrees when zoomed in.
  const REGION = {
    asia: { at: [73.05, 33.68], name: 'Asia', side: -1, near: 52 },
    gcc: { at: [55.27, 25.2], name: 'GCC', side: 1, near: 44 },
    africa: { at: [27.5, -11.7], name: 'Africa', side: 1, near: 62 },
    mexico: { at: [-99.13, 19.43], name: 'Mexico', side: 1, near: 50 },
    brazil: { at: [-46.63, -23.55], name: 'Brazil', side: 1, near: 60 },
    usa: { at: [-96.7, 40.8], name: 'USA', side: -1, near: 62 }
  };
  const dots = [];
  LAND.forEach((row, r) => { for (let c = 0; c < row.length * 4; c++) if (parseInt(row[c >> 2], 16) & (8 >> (c & 3))) dots.push([LON + c * STEP, LAT - r * STEP, r % 2 === 0 && c % 2 === 0]); });

  const canvas = document.querySelector('canvas.routes'), g = canvas.getContext('2d'), button = document.querySelector('.motion-toggle');
  const globe = document.querySelector('.globe'), stage = document.querySelector('.stage'), intro = document.querySelector('.hero .intro'), end = document.getElementById('projects');
  const jobs = [...document.querySelectorAll('[data-region]')].filter((el) => REGION[el.dataset.region]);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => still.matches || button.getAttribute('aria-pressed') === 'true';
  let W = 0, H = 0, small = false, cam = null, at = null, since = 0, clock = 0, last = 0, queued = 0;
  const mouse = { x: -999, y: -999, on: 0 };

  const target = () => {
    let now = null;
    for (const el of jobs) if (el.getBoundingClientRect().top < H * 0.62) now = el.dataset.region;
    if (now !== at) { at = now; since = clock; }
    if (!at) { const p = globe.getBoundingClientRect(); return { lon: -12, lat: 11, x: p.left + p.width / 2, y: p.top + p.height / 2, k: p.width / 236 }; }
    const s = stage.getBoundingClientRect(), r = REGION[at];
    return s.width ? { lon: r.at[0], lat: r.at[1], x: s.left + s.width * 0.52, y: H * 0.45, k: s.width / r.near } : { lon: r.at[0], lat: r.at[1], x: W * 0.6, y: H * 0.4, k: W / r.near };
  };
  const place = ([lon, lat]) => [cam.x + (lon - cam.lon) * cam.k, cam.y - (lat - cam.lat) * cam.k];

  const draw = (dt) => {
    const to = target(), move = !paused();
    if (!cam || !move) cam = to;
    else { const m = 1 - Math.exp(-(at ? 3 : 8) * dt); cam = { ...cam }; for (const k in to) cam[k] += (to[k] - cam[k]) * m; }
    g.clearRect(0, 0, W, H);
    const reading = small && at;               // on phones the text sits over the map, so only faint dots stay
    const edge = at && stage.getBoundingClientRect().right, text = at ? 0 : intro.getBoundingClientRect().bottom;

    // Land, with a ring spreading from the active region and from the pointer
    const heart = place(REGION[at || HOME].at), wave = move ? ((clock - since) % 6) * 190 : -999;
    const base = Math.max(0.8, Math.min(cam.k * 0.2, 2.1)), fine = Math.max(0, Math.min((cam.k - 6) / 4, 1));
    for (const [lon, lat, coarse] of dots) {
      if (!coarse && !fine) continue;
      const [x, y] = place([lon, lat]);
      if (x < -4 || y < -4 || x > W + 4 || y > H + 4) continue;
      const ring = Math.max(0, 1 - Math.abs(Math.hypot(x - heart[0], y - heart[1]) - wave) / 70) * Math.max(0, 1 - wave / 1140);
      const near = mouse.on * Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 130);
      const lift = Math.max(ring * 0.7, near), quiet = reading ? 0.4 : at ? (x > edge + 10 ? 0.25 : 1) : y < text + 6 ? 0.25 : 1;
      g.globalAlpha = (0.72 + lift * 0.28) * quiet * (coarse ? 1 : fine);
      g.fillStyle = lift > 0.3 ? '#e6f3b4' : '#8fa87a';
      g.beginPath(); g.arc(x, y, base * (1 + lift), 0, 7); g.fill();
    }
    if (reading) { g.globalAlpha = 1; return; }

    // Routes from home, with shipments moving along them
    if (at) { g.save(); g.beginPath(); g.rect(0, 0, edge + 24, H); g.clip(); } // never over the text
    const p = place(REGION[HOME].at), size = small ? 0.62 : 1;
    Object.keys(REGION).filter((id) => id !== HOME).forEach((id, i) => {
      const q = place(REGION[id].at), bend = id === 'gcc' ? 0.35 : id === 'africa' ? -0.2 : -0.24;
      const mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * bend, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * bend;
      const on = (t) => { const u = 1 - t; return [u * u * p[0] + 2 * u * t * mx + t * t * q[0], u * u * p[1] + 2 * u * t * my + t * t * q[1]]; };
      g.globalAlpha = 0.85; g.strokeStyle = '#dfedac'; g.lineWidth = 1.7 * size; g.setLineDash([2, 6]); g.lineCap = 'round';
      g.beginPath(); g.moveTo(...p); g.quadraticCurveTo(mx, my, ...q); g.stroke(); g.setLineDash([]);
      const far = Math.hypot(q[0] - p[0], q[1] - p[1]), n = far > 300 ? 2 : 1;
      for (let s = 0; s < n; s++) {
        const t = (clock * Math.min(0.16, 70 / far) + s / n + i * 0.19) % 1;
        for (let d = 0; d < 9; d++) {
          const [x, y] = on(Math.max(0, t - d * 5 / far));
          g.globalAlpha = (1 - d / 9) * Math.min(1, t * 12, (1 - t) * 12); g.fillStyle = '#fbffe6';
          g.beginPath(); g.arc(x, y, (4.2 - d * 0.36) * size, 0, 7); g.fill();
        }
      }
    });
    if (at) g.restore();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const id in REGION) {
      const r = REGION[id], [x, y] = place(r.at), big = id === at || (!at && id === HOME);
      if (at && x > edge - 20) continue;
      g.globalAlpha = 1; g.fillStyle = '#1c2d24'; g.beginPath(); g.arc(x, y, (big ? 13 : 9) * size, 0, 7); g.fill();
      g.fillStyle = '#dfedac'; g.beginPath(); g.arc(x, y, (big ? 8.5 : 5.5) * size, 0, 7); g.fill();
      g.font = `650 ${small ? 13 : big ? 20 : 17}px "DM Sans",system-ui,sans-serif`;
      const ly = y + r.side * (small ? 17 : 28);
      g.strokeStyle = '#1c2d24'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(r.name, x, ly);
      g.fillStyle = '#fbfaf0'; g.fillText(r.name, x, ly);
    }
  };

  // Runs only while it can be seen, at about 40 frames a second
  const frame = (now) => {
    queued = 0;
    if (document.hidden || end.getBoundingClientRect().top <= 0) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    if (dt > 0.024 || paused()) { last = now; if (!paused()) clock += dt; draw(dt); }
    if (!paused()) wake();
  };
  const wake = () => { if (!queued) queued = requestAnimationFrame(frame); };
  const size = () => {
    W = document.documentElement.clientWidth; H = canvas.clientHeight; small = W < 760;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); wake();
  };
  addEventListener('resize', size); addEventListener('scroll', wake, { passive: true });
  document.addEventListener('visibilitychange', wake);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = 1; } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.on = 0; });
  button.addEventListener('click', () => {
    const off = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', off); button.textContent = off ? 'Play map' : 'Pause map'; wake();
  });
  document.fonts?.ready.then(wake);
  size(); canvas.style.opacity = 1;
})();
