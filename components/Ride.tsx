// @ts-nocheck
'use client';
// Ported from "Portfolio Ride v5.dc.html". Scene + audio logic is kept as one class
// (it relies on setState callbacks); content lives in the `C` object below.

import React, { Fragment, useState } from 'react';
import * as T from 'three';

// Parse a CSS declaration string into a React style object.
const S = (css: string): React.CSSProperties => {
  const out: Record<string, string> = {};
  let depth = 0, quote = '', cur = '';
  const parts: string[] = [];
  for (const ch of css) {
    if (quote) { if (ch === quote) quote = ''; }
    else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (ch === ';' && !depth && !quote) { parts.push(cur); cur = ''; } else cur += ch;
  }
  parts.push(cur);
  for (const p of parts) {
    const i = p.indexOf(':');
    if (i < 0) continue;
    const k = p.slice(0, i).trim(), val = p.slice(i + 1).trim();
    if (k) out[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = val;
  }
  return out as React.CSSProperties;
};

// Element with a hover style (the design used `style-hover`).
function Hov({ as: Tag = 'button', s, h, children, ...rest }: any) {
  const [on, setOn] = useState(false);
  return (
    <Tag {...rest} style={{ ...S(s), ...(on ? S(h || '') : {}) }} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)}>
      {children}
    </Tag>
  );
}

class Ride extends React.Component {
  static defaultProps = { autoRide: false, rainIntensity: 0.8, dogCount: 4 };
  // ─────────────────────────────────────────────────────────────
  // EDIT YOUR CONTENT HERE. Empty strings ("") render as clearly
  // marked "To add" placeholders. Add URLs as full https:// links.
  // ─────────────────────────────────────────────────────────────
  C = {
    projects: {
      skin: {
        name: "Skinwise",
        tagline: "Know your skin. Stop guessing.",
        what: "Scan your face, answer a short quiz, get a skincare routine that actually fits.",
        how: "Skinwise maps your face in the browser, reads what your skin is doing, and builds a short morning and night routine from products that fit your budget. Then it tracks what changes, week by week.",
        menu: [
          { title: "Face scan", text: "An in-browser face map guides the shot and an AI model reads the photo. Falls back to quiz-only if AI is down." },
          { title: "Adaptive quiz", text: "Questions depend on what the scan saw. Photo and answers merge by tested rules." },
          { title: "Results and routine", text: "Plain-language findings, then an AI-planned routine picked only from vetted products." },
          { title: "Shop", text: "Filtered by fit and safety tags, each with store links." },
          { title: "Today and progress", text: "Daily check-ins, streaks and scan-to-scan comparison over 12 weeks." },
          { title: "Privacy first", text: "Consent before upload, private storage, JSON export, delete a scan or the account, daily purge." },
          { title: "The Breakout", text: "A scroll-driven pixel-art short film, rendered on canvas." }
        ],
        features: [],
        tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Prisma 7", "Postgres", "Auth.js v5", "Zod", "MediaPipe", "Gemini", "OpenRouter", "Vitest", "Vercel"],
        repo: "https://github.com/JOSH-cyber-tech/skinwise", demo: "https://skinwise-rosy.vercel.app/"
      },
      mood: {
        name: "MoodMenu",
        tagline: "Recipes that match how you feel.",
        what: "AI-powered recipe recommendations that match how you feel, powered by Gemini and Spoonacular.",
        problem: "Exists to make deciding what to eat easier by turning your mood and ingredients into personalized meal ideas.",
        features: ["Personalized recipe recommendations using Gemini and Spoonacular", "Secure JWT authentication", "Scalable REST APIs and backend data handling", "Optimized request handling, tested across multiple use cases"],
        tech: ["MongoDB", "Express.js", "React", "Node.js", "Gemini API", "Spoonacular API", "JWT", "REST APIs"],
        contribution: "Built the full-stack MERN application: integrated the Gemini and Spoonacular APIs, implemented JWT authentication and REST APIs on Node.js, Express.js and MongoDB, and optimized and tested request handling across multiple use cases.",
        repo: "https://github.com/JOSH-cyber-tech/Mood-Menu", demo: ""
      },
      pra: {
        name: "Prahari",
        tagline: "Citizen safety, on watch.",
        what: "AI fraud detection and citizen safety platform that flags scam messages and suspicious patterns.",
        problem: "Exists to help people spot potential scams before they fall for them and make the digital world a little safer.",
        how: "Modular workflows handle fraud classification, risk assessment and citizen safety. Gemini AI and REST APIs identify suspicious messages and scam patterns.",
        features: ["Identifies suspicious messages and scam patterns with Gemini AI", "Fraud classification and risk assessment workflows", "Responsive UI with dynamic GSAP animations", "Built for scalability and real-world usability"],
        tech: ["React", "Node.js", "Gemini AI", "REST APIs", "GSAP"],
        contribution: "Built the platform end to end: the AI-powered fraud detection with React, Node.js, Gemini AI and REST APIs; the responsive, GSAP-animated UI; and the modular classification and risk-assessment workflows.",
        repo: "", demo: "https://prahari-rust.vercel.app/"
      },
      study: {
        name: "StudySync",
        tagline: "Everything a study session needs, on one desk.",
        what: "Full-stack productivity platform for study planning, flashcards, quizzes and tasks, with Gemini AI, Spotify and OpenWeather built in.",
        problem: "Exists to make studying less chaotic by bringing planning, revision and productivity together in one place.",
        features: ["Study planning", "Flashcards", "Quizzes", "Task management", "Gemini AI, Spotify and OpenWeather integrations", "Secure REST APIs with JWT authentication", "Persistent data storage, deployed on Vercel and Render"],
        tech: ["Vue.js", "Node.js", "Express.js", "MongoDB", "JWT", "Gemini API", "Spotify API", "OpenWeather API", "Vercel", "Render"],
        contribution: "Engineered the full-stack app with Vue.js, Node.js, Express.js and MongoDB; designed the secure JWT-authenticated REST APIs; integrated the Gemini, Spotify and OpenWeather APIs; and built the responsive UI and cloud deployment.",
        repo: "https://github.com/JOSH-cyber-tech/StudySync", demo: ""
      }
    },
    // Storm: one beat at a time, in order. Story beats have text; challenge beats point into `challenges`.
    storm: [
      { label: "Where it started", text: "I started as a tech enthusiast, fascinated by what people could build with code." },
      { label: "The first roadblock", text: "Turning curiosity into working software was a different challenge altogether." },
      { challenge: 0 }, { challenge: 1 }, { challenge: 2 },
      { label: "The struggle", text: "Some approaches failed. Sometimes the hardest part was figuring out what I didn’t understand yet." },
      { label: "Clearing up", text: "Every bug I chased down taught me something I now carry into the next build." }
    ],
    challenges: [
      { project: "MoodMenu", challenge: "Turning a mood into a recipe that actually makes sense. Two APIs (Gemini and Spoonacular) had to agree on one answer.", why: "AI suggestions are open-ended while recipe data is strict. A mismatch meant empty results or odd combinations, and auth and request errors made it hard to tell which layer was failing.", tried: "Kept the backend as the single place that talks to both APIs, tightened what the AI is asked for, and tested the flows with many different inputs.", learned: "Treat AI output as a suggestion, not a guarantee. Validate it before it reaches the user." },
      { project: "Prahari", challenge: "Judging whether a message is a scam without crying wolf on normal ones.", why: "Scam messages are written to look ordinary, and a wrong call either misses a threat or alarms someone for nothing. Wording matters as much as the model.", tried: "Split the work into separate steps (classification, then risk assessment) and kept the interface clear about how sure the result is.", learned: "A useful safety tool explains its verdict and stays humble about it." },
      { project: "StudySync", challenge: "Making many features feel like one product, and getting it deployed across Vercel and Render.", why: "Planning, flashcards, quizzes and three outside APIs each worked alone but broke when combined. Moving to deployment surfaced environment, auth and CORS issues that never showed locally.", tried: "Secured the REST APIs with JWT, handled each integration failure on its own, and rechecked the deployed app after every change.", learned: "Working on my machine is only the halfway mark. Test the deployed version early." }
    ],
    about: {
      photo: "/assets/hrishita-photo.jpeg", // replace this file to change the photo (here + framed on the porch)
      paragraphs: [
        "I’m an ECE undergrad at GGSIPU who wandered into software and stayed, because building things turned out to be the fun part.",
        "Most of what I know, I learned by making something and then working out why it didn’t work. StudySync, MoodMenu and Prahari each started as a “what if” and turned into a full-stack app, plus a long list of things I now know not to do.",
        "This summer I interned in web development at InAmigos, building reusable components and contributing to production releases. At IEEE BPIT I’m the DSA coordinator: I’ve mentored 20+ students and organized 5+ coding events. Explaining a problem out loud is still the fastest way I’ve found to actually understand it.",
        "I’m an overthinker with a big heart, ambitious dreams and a playful side. Mostly, I want to keep becoming someone I can truly be proud of."
      ],
      offClock: "Right now I want to be on a team where I can build real products, ask a lot of questions, and get noticeably better every month." // a line about you outside code
    },
    contact: { linkedin: "https://www.linkedin.com/in/hrishita-joshi-8b39a5328/", github: "https://github.com/JOSH-cyber-tech", resume: "https://drive.google.com/file/d/1zi0aJHQExTb36SbBFieTRbpUBmFLCaR2/view?usp=sharing" }
  };
  // Scroll positions (0–1) of each stop and storm beat.
  Z = { garage: 0.07, skin: 0.16, mood: 0.25, pra: 0.34, study: 0.43, stormIn: 0.52, stormOut: 0.805, home: 0.94 };
  BEATS = [0.525, 0.565, 0.605, 0.645, 0.685, 0.725, 0.765];

  state = { active: 0, beat: -1, ready: false, open: null, audioStarted: false, audioOn: false, vol: 0.7, tw: 0, show: false, dip: 0 };
  mountRef = React.createRef();
  barRef = React.createRef(); grainRef = React.createRef(); markRef = React.createRef();

  componentDidMount() {
    this.dead = false; // reset in case of a StrictMode dev double-invoke (mount→unmount→mount)
    this.onKey = e => {
      if (e.key === 'Escape' && this.state.open) { this.close(); return; }
      if (this.state.open) return;
      if (e.key === 'e' || e.key === 'E' || (e.key === 'Enter' && e.target === document.body)) {
        const k = { 2: 'mood', 3: 'pra', 4: 'study', 7: 'skin' }[this.state.active];
        if (k) { e.preventDefault(); this.open(k); }
      }
    };
    window.addEventListener('keydown', this.onKey);
    const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gx = gc.getContext('2d'), gd = gx.createImageData(128, 128); for (let i = 0; i < gd.data.length; i += 4) { const v = Math.random() * 255; gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = v; gd.data[i + 3] = 255; } gx.putImageData(gd, 0, 0); if (this.grainRef.current) this.grainRef.current.style.backgroundImage = 'url(' + gc.toDataURL() + ')';
    this.gen = (this.gen || 0) + 1;
    this.init(this.gen).catch(e => this.fallback(e));
  }
  componentWillUnmount() {
    this.dead = true; this.disposeAudio();
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKey); clearInterval(this.twT);
    document.documentElement.style.overflow = '';
    if (this.renderer) { this.renderer.domElement.removeEventListener('click', this.onClick); this.renderer.dispose(); this.renderer.domElement.remove(); }
  }
  // Which panel (and storm beat) belongs to scroll position P.
  stopAt(P) {
    const Z = this.Z;
    let a = -1, bt = -1;
    if (P < 0.035) a = 0;
    else if (Math.abs(P - Z.garage) < 0.045) a = 1;
    else if (Math.abs(P - Z.skin) < 0.045) a = 7;
    else if (Math.abs(P - Z.mood) < 0.045) a = 2;
    else if (Math.abs(P - Z.pra) < 0.045) a = 3;
    else if (Math.abs(P - Z.study) < 0.045) a = 4;
    else if (P >= Z.stormIn && P < Z.stormOut) { a = 5; for (let i = 0; i < this.BEATS.length; i++) if (P >= this.BEATS[i]) bt = i; }
    else if (P > 0.885) a = 6;
    return { a, bt };
  }
  // No 3D (WebGL blocked or unsupported): keep every panel reachable by scrolling.
  fallback(err) {
    console.error(err);
    if (this.dead) return;
    cancelAnimationFrame(this.raf);
    if (this.renderer) { this.renderer.domElement.remove(); this.renderer = null; }
    this.onScroll = () => {
      const P = this.scrollP(), { a, bt } = this.stopAt(P);
      if (this.barRef.current) this.barRef.current.style.transform = 'scaleX(' + P.toFixed(4) + ')';
      if (this.markRef.current) this.markRef.current.style.left = (P * 100).toFixed(2) + '%';
      if (this.state.open) this.inside = false;
      this.setState({ active: a, beat: bt, ready: true, noGL: true });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }
  // Move focus into a project dialog when it appears, and back when it closes.
  componentDidUpdate(_, prev) {
    if (this.state.show && !prev.show) document.querySelector('[role="dialog"] button')?.focus();
    if (prev.open && !this.state.open) setTimeout(() => this.returnFocus?.focus?.({ preventScroll: true }), 30);
  }
  open(k) {
    this.returnFocus = document.activeElement;
    this.startTw(k); this.insideKey = k; clearTimeout(this.cutT); clearTimeout(this.showT); clearTimeout(this.backT);
    this.setState({ open: k, tw: 0, show: false, dip: 1 }, () => this.audioTick(this.scrollP(), null, k));
    this.cutT = setTimeout(() => { this.inside = true; this.justCut = true; this.setState({ dip: 0 }); }, 520);
    this.showT = setTimeout(() => this.setState({ show: true }), 1100);
    document.documentElement.style.overflow = 'hidden'; this.sfx(k);
  }
  startTw(k) {
    clearInterval(this.twT); const n = this.C.projects[k].what.length;
    this.twT = setTimeout(() => { this.twT = setInterval(() => this.setState(st => { if (st.tw >= n) { clearInterval(this.twT); return null; } return { tw: st.tw + 3 }; }), 26); }, 1500);
  }
  close() {
    clearInterval(this.twT); clearTimeout(this.cutT); clearTimeout(this.showT); clearTimeout(this.backT);
    document.documentElement.style.overflow = '';
    if (this.inside) { this.setState({ open: null, show: false, dip: 1 }, () => this.audioTick(this.scrollP(), null, null)); this.backT = setTimeout(() => { this.inside = false; this.justCut = true; this.setState({ dip: 0 }); }, 450); }
    else this.setState({ open: null, show: false, dip: 0 }, () => this.audioTick(this.scrollP(), null, null));
  }
  maxScroll() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }
  scrollP() { return Math.min(1, Math.max(0, scrollY / this.maxScroll())); }
  goTo(p) { this.autoY = null; window.scrollTo({ top: p * this.maxScroll(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  // ─────────────────────────────────────────────────────────────
  // AUDIO. All sound is synthesized live with Web Audio (no files, nothing to host).
  // Volumes: A.layers (0–1 each). Fade speed: A.fade (seconds). Master: A.master.
  // Zones: [fadeInStart, fullIn, fullOut, fadeOutEnd] as journey progress 0–1.
  // ─────────────────────────────────────────────────────────────
  A = {
    master: 0.8, fade: 1.6,
    layers: { birds: 0.67, wind: 0.36, leaves: 0, rain: 0.3, thunder: 0.4, cafe: 0, cyber: 0, library: 0, crickets: 0, ui: 0.5 },
    zones: { mood: [0.20, 0.23, 0.27, 0.31], pra: [0.29, 0.32, 0.36, 0.40], study: [0.38, 0.41, 0.45, 0.49], storm: [0.49, 0.62, 0.74, 0.86], home: [0.80, 0.92, 1.01, 1.02] }
  };
  zoneW(z, P) { const e = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / ((b - a) || 1e-6))); return t * t * (3 - 2 * t); }; return e(z[0], z[1], P) * (1 - e(z[2], z[3], P)); }

  startSound() {
    if (this.au) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx(); const au = this.au = { ctx, L: {}, timers: new Set(), nodes: [] };
      const p = ctx.resume(); if (p && p.catch) p.catch(() => {});
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 6; comp.knee.value = 12;
      const master = au.master = ctx.createGain(); master.gain.value = 0; master.connect(comp); comp.connect(ctx.destination);
      const len = ctx.sampleRate * 4, mkBuf = fn => { const b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0); fn(d); return b; };
      const white = mkBuf(d => { for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; });
      const brown = mkBuf(d => { let l = 0; for (let i = 0; i < len; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } });
      const noise = (buf) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(0, Math.random() * 3); au.nodes.push(s); return s; };
      const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
      const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
      const lfo = (hz, depth, target) => { const o = ctx.createOscillator(); o.frequency.value = hz; const g = gain(depth); o.connect(g); g.connect(target); o.start(); au.nodes.push(o); return g; };
      const layer = n => { const g = gain(0); g.connect(master); au.L[n] = g; return g; };
      au.noiseBuf = white;
      // wind: brown noise, slowly gusting; filter opens with intensity
      const wL = layer('wind'), wF = filt('lowpass', 380, 0.5), gust = gain(0.6);
      noise(brown).connect(wF); wF.connect(gust); gust.connect(wL); au.windF = wF;
      au.gustD = [lfo(0.11, 0.2, gust.gain), lfo(0.27, 0.12, gust.gain)];
      // leaves: airy high noise with slow swell
      const lL = layer('leaves'), lg = gain(0.5); noise(white).connect(filt('highpass', 3200)); const lb = filt('bandpass', 5200, 0.6);
      const ls = noise(white); ls.connect(lb); lb.connect(lg); lg.connect(lL); lfo(0.23, 0.3, lg.gain); lfo(0.61, 0.15, lg.gain);
      // rain: broad hiss + low body
      const rL = layer('rain'), rh = filt('highpass', 900), rl = filt('lowpass', 8500), rg = gain(0.5);
      noise(white).connect(rh); rh.connect(rl); rl.connect(rg); rg.connect(rL); lfo(0.17, 0.12, rg.gain);
      const rb = filt('bandpass', 400, 0.5), rbg = gain(0.5); noise(white).connect(rb); rb.connect(rbg); rbg.connect(rL);
      // café murmur: band-limited noise with syllabic wobble
      const cL = layer('cafe'); [[520, 0.9, 0.35], [900, 1.1, 0.22]].forEach(([f, q, a], i) => { const b = filt('bandpass', f, q), g = gain(a); noise(white).connect(b); b.connect(g); g.connect(cL); lfo(3.1 + i * 1.3, a * 0.5, g.gain); lfo(0.4 + i * 0.2, a * 0.3, g.gain); });
      // cyber: quiet vent noise + mains hum
      const yL = layer('cyber'), yb = filt('bandpass', 260, 0.6), yg = gain(0.5); noise(white).connect(yb); yb.connect(yg); yg.connect(yL);
      [100, 150].forEach((f, i) => { const o = ctx.createOscillator(); o.frequency.value = f; const g = gain(0.03 / (i + 1)); o.connect(g); g.connect(yL); o.start(); au.nodes.push(o); });
      // library: low room tone
      const bL = layer('library'), bf = filt('lowpass', 220), bg = gain(0.5); noise(brown).connect(bf); bf.connect(bg); bg.connect(bL);
      // crickets: two pulsing high tones
      const kL = layer('crickets'); [4300, 4700].forEach((f, i) => { const o = ctx.createOscillator(); o.frequency.value = f; const g = gain(0.04); o.connect(g); g.connect(kL); o.start(); au.nodes.push(o); lfo(13 + i * 2.3, 0.04, g.gain); lfo(0.3 + i * 0.1, 0.02, g.gain); });
      layer('birds'); layer('thunder'); layer('ui');
      // sporadic one-shots
      const later = (fn, lo, hi) => { const tick = () => { const id = setTimeout(() => { au.timers.delete(id); if (this.au !== au) return; if (ctx.state === 'running' && this.state.audioOn) fn(); tick(); }, (lo + Math.random() * (hi - lo)) * 1000); au.timers.add(id); }; tick(); };
      later(() => this.chirp(), 0.8, 4.5);
      later(() => { if (au.stI > 0.2 && Math.random() < 0.8) this.thunder(0, 0.35 + Math.random() * 0.25); }, 9, 20);
      later(() => { if ((au.w || {}).mood > 0.2 && !this.state.open) this.clink(); }, 6, 14);
      later(() => { if ((au.w || {}).study > 0.3) this.pageTurn(); }, 14, 28);
      document.addEventListener('visibilitychange', this.onVis = () => { if (!this.au) return; if (document.hidden) ctx.suspend().catch(() => {}); else if (this.state.audioOn) { const r = ctx.resume(); if (r && r.catch) r.catch(() => {}); } });
      au.vol = parseFloat(sessionStorage.getItem('ride-vol') ?? '0.7');
      this.setState({ audioStarted: true, audioOn: true, vol: au.vol }, () => { this.applyMaster(); this.audioTick(this.scrollP(), null, this.state.open, true); });
    } catch (e) { console.warn('Audio unavailable', e); this.au = null; }
  }
  applyMaster() { const au = this.au; if (!au) return; const on = this.state.audioOn; au.master.gain.setTargetAtTime(on ? this.A.master * au.vol * au.vol : 0, au.ctx.currentTime, 0.25); }
  toggleSound() {
    const au = this.au; if (!au) return this.startSound();
    const on = !this.state.audioOn;
    this.setState({ audioOn: on }, () => {
      this.applyMaster();
      if (on) { const r = au.ctx.resume(); if (r && r.catch) r.catch(() => {}); }
      else setTimeout(() => { if (this.au === au && !this.state.audioOn) au.ctx.suspend().catch(() => {}); }, 600);
    });
  }
  setVol(v) { const au = this.au; if (!au) return; au.vol = v; try { sessionStorage.setItem('ride-vol', v); } catch (e) {} this.setState({ vol: v }, () => this.applyMaster()); }
  audioTick(P, _w, open, force) {
    const au = this.au; if (!au || (!force && !this.state.audioOn)) return;
    const A = this.A, Lv = A.layers, Z = A.zones, z = {}, t = au.ctx.currentTime, tc = A.fade / 3;
    for (const k in Z) z[k] = this.zoneW(Z[k], P);
    if (open) { z.mood = open === 'mood' ? 1 : 0; z.pra = open === 'pra' ? 1 : 0; z.study = open === 'study' ? 1 : 0; }
    au.w = z; const st = z.storm, ind = Math.max(z.pra * 0.9, z.study), cf = z.mood * 0.5;
    au.stI = st;
    const e = (a, b, x) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
    const out = open ? 0.45 : 1; // quieter outdoors while a project is open
    const set = (n, v) => au.L[n].gain.setTargetAtTime(Math.max(0, v) * Lv[n], t, tc);
    const birds = (1 - e(0, 0.6, st)) * (1 - 0.7 * ind) * (1 - 0.3 * cf) * (1 - 0.2 * z.home);
    set('birds', birds * out);
    set('wind', (0.2 + 0.5 * st * (1 - 0.3 * z.home)) * (1 - 0.8 * ind) * out * (z.home > 0.5 ? 0.6 : 1));
    set('leaves', (0.3 + 0.7 * st * 0.6) * (1 - 0.85 * ind) * out * (z.home > 0.5 ? 0.8 : 1));
    set('rain', e(0.2, 1, st) * (1 - 0.6 * ind) * out * (open ? 0.7 : 1));
    set('thunder', st);
    set('cafe', z.mood); set('cyber', z.pra); set('library', z.study);
    set('crickets', z.home * (1 - st));
    set('ui', 1);
    au.windF.frequency.setTargetAtTime(380 + 900 * st, t, tc);
    au.gustD[0].gain.setTargetAtTime(0.1 + 0.45 * st, t, tc); au.gustD[1].gain.setTargetAtTime(0.06 + 0.3 * st, t, tc);
  }
  noteAt(au, bus, t0, f0, f1, dur, amp, pan) {
    const c = au.ctx, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null;
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(amp, t0 + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(bus); } else g.connect(bus);
    o.start(t0); o.stop(t0 + dur + 0.05); o.onended = () => { try { o.disconnect(); g.disconnect(); if (p) p.disconnect(); } catch (e) {} };
  }
  chirp() {
    const au = this.au; if (!au || au.L.birds.gain.value < 0.02) return;
    if (Math.random() < ((au.w || {}).home || 0) * 0.45) return; // near home: sparse, calm
    const c = au.ctx, t = c.currentTime + 0.02, pan = Math.random() * 1.6 - 0.8, far = Math.random() < 0.4;
    const bus = c.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = far ? 3600 : 7000; bus.connect(au.L.birds);
    const amp = (far ? 0.05 : 0.1) * (0.6 + Math.random() * 0.4), kind = Math.floor(Math.random() * 3), base = 2600 + Math.random() * 1600;
    if (kind === 0) { const n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) this.noteAt(au, bus, t + i * 0.13, base * (1 + (i % 2) * 0.18), base * 1.25, 0.09, amp, pan); }
    else if (kind === 1) { this.noteAt(au, bus, t, base * 1.3, base * 0.85, 0.32, amp, pan); if (Math.random() < 0.6) this.noteAt(au, bus, t + 0.4, base * 1.15, base * 0.8, 0.28, amp * 0.8, pan); }
    else { const n = 5 + Math.floor(Math.random() * 5); for (let i = 0; i < n; i++) this.noteAt(au, bus, t + i * 0.055, base, base * 1.12, 0.035, amp * 0.8, pan); }
    setTimeout(() => { try { bus.disconnect(); } catch (e) {} }, 2500);
  }
  burst(dest, t0, dur, type, f, q, amp, attack) {
    const au = this.au, c = au.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = au.noiseBuf; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(amp, t0 + attack); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl); fl.connect(g); g.connect(dest); s.start(t0, Math.random() * 3, dur + 0.1); s.onended = () => { try { s.disconnect(); fl.disconnect(); g.disconnect(); } catch (e) {} };
  }
  thunder(delay, strength) {
    const au = this.au; if (!au || au.ctx.state !== 'running' || !this.state.audioOn) return;
    const t = au.ctx.currentTime + delay, d = 2.5 + strength * 3;
    this.burst(au.L.thunder, t, d, 'lowpass', 110 + strength * 90, 0.5, 0.5 * strength, 0.35 + strength * 0.4);
    this.burst(au.L.thunder, t, d * 0.5, 'bandpass', 320, 0.7, 0.08 * strength, 0.5);
  }
  clink() { const au = this.au; if (!au) return; const t = au.ctx.currentTime + 0.02, f = 3000 + Math.random() * 900; this.noteAt(au, au.L.ui, t, f, f * 0.98, 0.35, 0.05, (Math.random() - 0.5) * 1.2); if (Math.random() < 0.5) this.noteAt(au, au.L.ui, t + 0.09, f * 1.5, f * 1.48, 0.25, 0.03, 0); }
  pageTurn() {}
  sfx(k) {
    const au = this.au; if (!au || !this.state.audioOn) return; const t = au.ctx.currentTime + 0.02;
    if (k === 'skin') { this.noteAt(au, au.L.ui, t, 520, 1040, 0.5, 0.05, 0); this.noteAt(au, au.L.ui, t + 0.45, 1320, 1320, 0.3, 0.04, 0); }
    else if (k === 'mood') this.clink();
    else if (k === 'pra') { this.noteAt(au, au.L.ui, t, 660, 660, 0.18, 0.05, 0); this.noteAt(au, au.L.ui, t + 0.1, 880, 880, 0.24, 0.05, 0); }
    else if (k === 'study') this.pageTurn();
  }
  disposeAudio() {
    const au = this.au; if (!au) return; this.au = null;
    au.timers.forEach(clearTimeout); au.nodes.forEach(n => { try { n.stop(); } catch (e) {} });
    document.removeEventListener('visibilitychange', this.onVis);
    try { au.ctx.close(); } catch (e) {}
  }

  async init(gen) {
    try { await document.fonts.ready; } catch (e) {}
    if (this.dead || gen !== this.gen) return;
    const host = this.mountRef.current, Z = this.Z;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const L = 700, tG = Z.garage * L, tK = Z.skin * L, tM = Z.mood * L, tP = Z.pra * L, tS = Z.study * L, tH = Z.home * L;
    const stopT = [tG, tK, tM, tP, tS, tH];
    const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
    const fbm = (x, y, o) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s / (1 - Math.pow(0.5, o)); };

    let dpr = Math.min(devicePixelRatio, 1.5);
    const r = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(dpr); r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    r.outputColorSpace = T.SRGBColorSpace;
    r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    r.domElement.style.display = 'block';
    host.appendChild(r.domElement); this.renderer = r;
    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 2200);
    scene.fog = new T.FogExp2(0xf0a189, 0.0026);
    this.onResize = () => { cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); };
    window.addEventListener('resize', this.onResize);

    const cx = t => Math.sin(t * 0.012) * 14 + Math.sin(t * 0.0045) * 18;
    const dcx = t => Math.cos(t * 0.012) * 0.168 + Math.cos(t * 0.0045) * 0.081;
    const roadPt = t => new T.Vector3(cx(t), 0, -t);
    const perp = t => { const d = dcx(t), n = Math.hypot(1, d); return new T.Vector3(1 / n, 0, d / n); };
    const heading = t => Math.atan2(-dcx(t), 1);
    const terrainH = (x, z) => {
      const t = -z, d = Math.abs(x - cx(t));
      let w = 0; for (const s of stopT) w = Math.max(w, 1 - ss(25, 55, Math.abs(t - s)));
      const st = 9 + 24 * w, near = ss(st, st + 35, d);
      const hills = fbm(x * 0.012 + 3.1, z * 0.012 - 1.7, 4) * 18;
      const rr = fbm(x * 0.0045 + 9, z * 0.0045 + 2, 5), ridge = 1 - Math.abs(2 * rr - 1);
      return near * hills * (0.35 + 0.65 * near) + ss(70, 240, d) * Math.pow(ridge, 2.2) * 190 - 0.12;
    };

    const M = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.8, ...o });
    const mesh = (geo, mat) => { const m = new T.Mesh(geo, typeof mat === 'number' ? M(mat) : mat); m.castShadow = true; m.receiveShadow = true; return m; };
    const box = (w, h, d, c) => mesh(new T.BoxGeometry(w, h, d), c);
    const cap = (rad, len, c) => mesh(new T.CapsuleGeometry(rad, len, 4, 12), c);
    const sph = (rad, c) => mesh(new T.SphereGeometry(rad, 18, 12), c);
    const cyl = (r1, r2, h, c, s = 16) => mesh(new T.CylinderGeometry(r1, r2, h, s), c);
    const plane = (w, h, mat) => new T.Mesh(new T.PlaneGeometry(w, h), mat);
    const rgb = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
    const shade = (h, k) => { const [a, b, c] = rgb(h); return `rgb(${Math.min(255, a * k) | 0},${Math.min(255, b * k) | 0},${Math.min(255, c * k) | 0})`; };
    const tex = (w, h, draw, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
    const speckle = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); } };
    const brickTex = (base, rx, ry) => tex(256, 256, (g, w, h) => { g.fillStyle = '#d8cec2'; g.fillRect(0, 0, w, h); for (let row = 0; row < h / 16; row++) for (let x = -(row % 2) * 24; x < w; x += 48) { g.fillStyle = shade(base, 0.82 + Math.random() * 0.3); g.fillRect(x + 1.5, row * 16 + 1.5, 45, 13); } speckle(g, w, h, 2500, 0.07); }, rx, ry);
    const stoneTex = (base, rx, ry) => tex(256, 256, (g, w, h) => { g.fillStyle = shade(base, 0.7); g.fillRect(0, 0, w, h); for (let row = 0; row < h / 32; row++) for (let x = -(row % 2) * 40; x < w; x += 80) { g.fillStyle = shade(base, 0.9 + Math.random() * 0.15); g.fillRect(x + 1.5, row * 32 + 1.5, 77, 29); } speckle(g, w, h, 3000, 0.06); }, rx, ry);
    const metalTex = (base, vertical, rx, ry) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 256; i += 16) { const gr = vertical ? g.createLinearGradient(i, 0, i + 16, 0) : g.createLinearGradient(0, i, 0, i + 16); gr.addColorStop(0, shade(base, 1.15)); gr.addColorStop(0.5, shade(base, 0.95)); gr.addColorStop(1, shade(base, 0.72)); g.fillStyle = gr; vertical ? g.fillRect(i, 0, 16, h) : g.fillRect(0, i, w, 16); } speckle(g, w, h, 1200, 0.05); }, rx, ry);
    const sidingTex = (base, rx, ry) => tex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 22) { g.fillStyle = shade(base, 0.96 + Math.random() * 0.06); g.fillRect(0, y, w, 22); g.fillStyle = shade(base, 0.7); g.fillRect(0, y + 19, w, 3); g.fillStyle = shade(base, 1.08); g.fillRect(0, y, w, 1); } speckle(g, w, h, 800, 0.04); }, rx, ry);
    const shingleTex = (base, rx, ry) => tex(256, 256, (g, w, h) => { g.fillStyle = shade(base, 0.5); g.fillRect(0, 0, w, h); for (let row = 0; row < h / 20; row++) for (let x = -(row % 2) * 16; x < w; x += 32) { g.fillStyle = shade(base, 0.8 + Math.random() * 0.35); g.fillRect(x + 1, row * 20 + 1, 30, 18); } speckle(g, w, h, 2000, 0.08); }, rx, ry);
    const woodTex = (base, rx, ry) => tex(128, 256, (g, w, h) => { for (let x = 0; x < w; x += 32) { g.fillStyle = shade(base, 0.85 + Math.random() * 0.25); g.fillRect(x, 0, 31, h); g.fillStyle = shade(base, 0.6); g.fillRect(x + 31, 0, 1, h); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + Math.random() * 30, 0, 1, h); } } }, rx, ry);
    const signTex = (txt, bg, fg, font) => tex(640, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = fg; g.font = font || '600 52px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 3); });
    const stripeTex = (a, b, n) => tex(256, 64, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w / n, 0, w / n + 1, h); } speckle(g, w, h, 300, 0.05); });
    const place = (obj, t, off) => { const c = roadPt(t), q = perp(t); obj.position.set(c.x + q.x * off, 0, c.z + q.z * off); const dir = q.clone().multiplyScalar(-Math.sign(off)); obj.rotation.y = Math.atan2(dir.x, dir.z); scene.add(obj); return obj; };
    const jitter = (geo, amt) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const hsh = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; const k = 1 + (hsh - Math.floor(hsh) - 0.5) * amt; p.setXYZ(i, x * k, y * k, z * k); } geo.computeVertexNormals(); return geo; };
    const chrome = M(0xd9d9de, { metalness: 1, roughness: 0.22 });
    const rubber = M(0x1c1a1f, { roughness: 0.95 });
    const glow = new T.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffc57a, emissiveIntensity: 1.6 });
    const frameM = M(0xfaf5ee, { roughness: 0.6 });
    const glassM = new T.MeshStandardMaterial({ color: 0x2b2c38, emissive: 0xffb766, emissiveIntensity: 0.5, roughness: 0.06, metalness: 0.7 });
    const win = (w, h, gm = glassM, fm = frameM) => { const g = new T.Group(); g.add(box(w + 0.24, h + 0.24, 0.1, fm)); const gl = plane(w, h, gm); gl.position.z = 0.06; g.add(gl); const m1 = box(0.07, h, 0.05, fm); m1.position.z = 0.08; g.add(m1); const m2 = box(w, 0.07, 0.05, fm); m2.position.z = 0.08; g.add(m2); const sill = box(w + 0.5, 0.1, 0.28, fm); sill.position.set(0, -h / 2 - 0.15, 0.12); g.add(sill); return g; };

    // sky + palettes (sunset → cyber dusk → library dusk → storm → clear)
    const sunDir = new T.Vector3(-0.12, 0.1, -1).normalize();
    const skyMat = new T.ShaderMaterial({
      uniforms: { top: { value: new T.Color() }, hor: { value: new T.Color() }, bot: { value: new T.Color() }, sunCol: { value: new T.Color(0xffb070) }, uSun: { value: 1 }, sunDir: { value: sunDir } },
      side: T.BackSide, depthWrite: false, fog: false, toneMapped: false,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 hor; uniform vec3 bot; uniform vec3 sunCol; uniform float uSun; uniform vec3 sunDir; varying vec3 vP;\nvoid main(){ vec3 d = normalize(vP); float h = d.y; vec3 c = h > 0.0 ? mix(hor, top, pow(clamp(h*1.6,0.0,1.0),0.6)) : mix(hor, bot, clamp(-h*6.0,0.0,1.0)); float sd = max(dot(d, sunDir), 0.0); c += sunCol * (pow(sd, 5.0)*0.3 + pow(sd, 60.0)*0.7) * uSun; c = mix(c, vec3(1.0,0.96,0.88)*1.4, smoothstep(0.9991, 0.9995, sd) * uSun); gl_FragColor = vec4(c, 1.0);\n#include <colorspace_fragment>\n}'
    });
    const sky = new T.Mesh(new T.SphereGeometry(1000, 32, 16), skyMat); sky.renderOrder = -1; scene.add(sky);
    const P_ = {
      sunset: { top: 0x4e4a9a, hor: 0xff9068, bot: 0xffc290, fog: 0xe9a28c, hs: 0xffc6a8, hg: 0x6a5a4a, sun: 0xffa060, cloud: 0xffd6c8, glow: 0xffa860 },
      cyber: { top: 0x060a1c, hor: 0x2a2f62, bot: 0x1c2040, fog: 0x20254a, hs: 0x6070b0, hg: 0x1a1a28, sun: 0x7078d0, cloud: 0x3c406c, glow: 0x4a4090 },
      library: { top: 0x312e6a, hor: 0xd88a74, bot: 0xb88a78, fog: 0xa47e88, hs: 0xd8b4ac, hg: 0x4a3e44, sun: 0xff9a6a, cloud: 0xd2a2aa, glow: 0xff9060 },
      storm: { top: 0x1f2333, hor: 0x535b70, bot: 0x454b5c, fog: 0x575e70, hs: 0x8a93ad, hg: 0x3a3a40, sun: 0x9aa3bd, cloud: 0x4a4f60, glow: 0x000000 },
      clear: { top: 0x4c86dc, hor: 0xffb478, bot: 0xffd29e, fog: 0xf4b896, hs: 0xffe8d4, hg: 0x766c50, sun: 0xffb96c, cloud: 0xfff0e4, glow: 0xffa65c }
    };
    const pal = {}; for (const k in P_) { pal[k] = {}; for (const c in P_[k]) pal[k][c] = new T.Color(P_[k][c]); }
    const pmrem = new T.PMREMGenerator(r);
    const envScene = new T.Scene(); const envMat = skyMat.clone(); envScene.add(new T.Mesh(new T.SphereGeometry(100, 32, 16), envMat));
    const envs = {};
    for (const k in P_) { envMat.uniforms.top.value.copy(pal[k].top); envMat.uniforms.hor.value.copy(pal[k].hor); envMat.uniforms.bot.value.copy(pal[k].hg); envMat.uniforms.sunCol.value.copy(pal[k].glow); envMat.uniforms.uSun.value = k === 'storm' ? 0 : 1; envs[k] = pmrem.fromScene(envScene, 0.04).texture; }
    pmrem.dispose(); scene.environment = envs.sunset; let envKey = 'sunset';

    const hemi = new T.HemisphereLight(0xffc6a8, 0x6a5a4a, 0.6); scene.add(hemi);
    const sunL = new T.DirectionalLight(0xffa060, 2.6);
    sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024);
    Object.assign(sunL.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 320 });
    sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.04;
    scene.add(sunL, sunL.target);

    // terrain
    const tg = new T.PlaneGeometry(1000, L + 1000, 200, 340); tg.rotateX(-Math.PI / 2); tg.translate(0, 0, -L / 2);
    const tp = tg.attributes.position;
    for (let i = 0; i < tp.count; i++) tp.setY(i, terrainH(tp.getX(i), tp.getZ(i)));
    tg.computeVertexNormals();
    const tn = tg.attributes.normal, cols = new Float32Array(tp.count * 3), tc = new T.Color();
    const gA = new T.Color(0x6f7f42), gB = new T.Color(0xa2915a), dirt = new T.Color(0xa47e62), rock = new T.Color(0x76686a), snow = new T.Color(0xf4eee8);
    for (let i = 0; i < tp.count; i++) {
      const x = tp.getX(i), y = tp.getY(i), z = tp.getZ(i), ny = tn.getY(i), d = Math.abs(x - cx(-z));
      tc.copy(gA).lerp(gB, fbm(x * 0.03, z * 0.03, 3));
      tc.lerp(dirt, 1 - ss(7, 11, d));
      tc.lerp(rock, Math.max(ss(0.86, 0.66, ny), ss(35, 90, y) * 0.75));
      tc.lerp(snow, ss(100, 130, y) * ss(0.5, 0.75, ny));
      cols.set([tc.r, tc.g, tc.b], i * 3);
    }
    tg.setAttribute('color', new T.BufferAttribute(cols, 3));
    const terrain = new T.Mesh(tg, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    terrain.receiveShadow = true; scene.add(terrain);

    // road
    const asphalt = tex(256, 512, (g, w, h) => { g.fillStyle = '#34303a'; g.fillRect(0, 0, w, h); speckle(g, w, h, 9000, 0.12); g.fillStyle = '#efe9e0'; g.fillRect(10, 0, 8, h); g.fillRect(w - 18, 0, 8, h); g.fillStyle = '#f2cf7a'; g.fillRect(w / 2 - 4, 0, 8, h * 0.38); });
    const gravel = tex(128, 128, (g, w, h) => { g.fillStyle = '#a7826a'; g.fillRect(0, 0, w, h); speckle(g, w, h, 3000, 0.18); });
    const ribbon = (w, y, mat, vs) => {
      const p = [], uv = [], idx = []; let k = 0;
      for (let t = -80; t <= L + 140; t += 2) {
        const c = roadPt(t), q = perp(t);
        p.push(c.x - q.x * w / 2, y, c.z - q.z * w / 2, c.x + q.x * w / 2, y, c.z + q.z * w / 2); uv.push(0, t / vs, 1, t / vs);
        if (k > 0) { const a = (k - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } k++;
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      const m = new T.Mesh(g, mat); m.receiveShadow = true; scene.add(m); return m;
    };
    ribbon(12.5, 0.03, new T.MeshStandardMaterial({ map: gravel, roughness: 1 }), 5);
    const roadMat = new T.MeshStandardMaterial({ map: asphalt, roughness: 0.85, metalness: 0 });
    ribbon(8, 0.06, roadMat, 8);
    const wetCol = new T.Color(0x8a8a96), dryCol = new T.Color(0xffffff);

    // trees (instanced)
    const blobG = jitter(new T.SphereGeometry(1, 14, 10), 0.22);
    const pineG = jitter(new T.ConeGeometry(1, 1, 14, 4), 0.08); pineG.translate(0, 0.5, 0);
    const trunkG = new T.CylinderGeometry(0.12, 0.2, 1, 7); trunkG.translate(0, 0.5, 0);
    const trunkM = [], blobM = [], pineM = [], blobC = [], pineC = [];
    const leafCols = [0x4d6a34, 0x5f7a3a, 0x3c5a34, 0x7a7a36, 0x9a6a34, 0x4a6a44].map(h => new T.Color(h));
    const mx = new T.Matrix4(), qq = new T.Quaternion(), sv = new T.Vector3(), pv = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    const mat4 = (x, y, z, sx, sy, sz, ry) => { qq.setFromAxisAngle(up, ry); return mx.compose(pv.set(x, y, z), qq, sv.set(sx, sy, sz)).clone(); };
    for (let i = 0; i < 620; i++) {
      const t = rnd() * (L + 200) - 60, side = rnd() < 0.5 ? -1 : 1, d = 9.5 + Math.pow(rnd(), 1.6) * 120;
      if (d < 38 && stopT.some(s => Math.abs(t - s) < 28)) continue;
      const c = roadPt(t), q = perp(t), x = c.x + q.x * d * side, z = c.z + q.z * d * side, y = terrainH(x, z) - 0.1;
      if (y > 55) continue;
      const s = 0.75 + rnd() * 0.8, ry = rnd() * 6, col = leafCols[Math.floor(rnd() * leafCols.length)];
      if (rnd() < 0.55) {
        trunkM.push(mat4(x, y, z, s, 2.4 * s, s, ry));
        const n = 2 + Math.floor(rnd() * 2);
        for (let j = 0; j < n; j++) { const a = ry + j * 2.1; blobM.push(mat4(x + Math.cos(a) * 0.6 * s, y + (2.6 + j * 0.6) * s, z + Math.sin(a) * 0.6 * s, (1.3 + rnd() * 0.4) * s, (1.1 + rnd() * 0.3) * s, (1.3 + rnd() * 0.4) * s, rnd() * 6)); blobC.push(col.clone().multiplyScalar(0.85 + rnd() * 0.3)); }
      } else {
        trunkM.push(mat4(x, y, z, s * 0.8, 1.4 * s, s * 0.8, ry));
        pineM.push(mat4(x, y + 1.0 * s, z, 1.6 * s, 3.4 * s, 1.6 * s, ry)); pineC.push(leafCols[2].clone().multiplyScalar(0.8 + rnd() * 0.3));
        pineM.push(mat4(x, y + 2.8 * s, z, 1.15 * s, 2.8 * s, 1.15 * s, ry)); pineC.push(leafCols[2].clone().multiplyScalar(0.85 + rnd() * 0.3));
      }
    }
    const inst = (geo, mat, ms, cs) => { const im = new T.InstancedMesh(geo, mat, ms.length); ms.forEach((m, i) => { im.setMatrixAt(i, m); if (cs) im.setColorAt(i, cs[i]); }); im.castShadow = true; im.receiveShadow = true; scene.add(im); return im; };
    inst(trunkG, M(0x5a4236), trunkM);
    inst(blobG, M(0xffffff, { roughness: 0.9 }), blobM, blobC);
    inst(pineG, M(0xffffff, { roughness: 0.9 }), pineM, pineC);

    // clouds
    const cloudTex = [0, 1, 2].map(v => tex(512, 256, (g, w, h) => { for (let i = 0; i < 22; i++) { const x = w * (0.18 + Math.random() * 0.64), y = h * (0.42 + Math.random() * 0.28) - (Math.abs(x - w / 2) < w * 0.2 ? h * 0.12 : 0), rr = 40 + Math.random() * 70; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }));
    const cloudMats = cloudTex.map(t => new T.SpriteMaterial({ map: t, color: 0xffd6c8, transparent: true, depthWrite: false, fog: true }));
    const stormMats = cloudTex.map(t => new T.SpriteMaterial({ map: t, color: 0x3a3f50, transparent: true, depthWrite: false, fog: true, opacity: 0 }));
    for (let i = 0; i < 46; i++) { const t = rnd() * (L + 600) - 80, c = roadPt(t); const sp = new T.Sprite(cloudMats[i % 3]); const s = 140 + rnd() * 180; sp.scale.set(s, s * 0.45, 1); sp.position.set(c.x + (rnd() - 0.5) * 700, 90 + rnd() * 90, c.z - rnd() * 200); scene.add(sp); }
    for (let i = 0; i < 70; i++) { const t = L * (0.5 + rnd() * 0.34), c = roadPt(t); const sp = new T.Sprite(stormMats[i % 3]); const s = 60 + rnd() * 70; sp.scale.set(s, s * 0.5, 1); sp.position.set(c.x + (rnd() - 0.5) * 120, 26 + rnd() * 18, c.z); scene.add(sp); }

    // vehicle + people
    const buildScooter = (col) => {
      const g = new T.Group(), paint = M(col, { roughness: 0.25, metalness: 0.3 }), leather = M(0x3a2a24, { roughness: 0.7 });
      const rear = sph(1, paint); rear.scale.set(0.42, 0.36, 0.7); rear.position.set(0, 0.74, 0.42); g.add(rear);
      const seat = cap(0.16, 0.55, leather); seat.rotation.x = Math.PI / 2; seat.scale.set(1.35, 1, 0.8); seat.position.set(0, 1.08, 0.38); g.add(seat);
      const floor = box(0.5, 0.08, 0.8, rubber); floor.position.set(0, 0.44, -0.32); g.add(floor);
      const shield = cap(0.3, 0.5, paint); shield.scale.set(1.05, 1, 0.35); shield.rotation.x = -0.25; shield.position.set(0, 0.92, -0.8); g.add(shield);
      const fender = sph(1, paint); fender.scale.set(0.2, 0.14, 0.36); fender.position.set(0, 0.6, -0.9); g.add(fender);
      const column = cyl(0.05, 0.05, 0.75, chrome, 8); column.position.set(0, 1.5, -0.9); column.rotation.x = -0.25; g.add(column);
      const hb = cap(0.04, 0.8, chrome); hb.rotation.z = Math.PI / 2; hb.position.set(0, 1.84, -0.82); g.add(hb);
      const lampH = cyl(0.13, 0.13, 0.14, chrome); lampH.rotation.x = Math.PI / 2; lampH.position.set(0, 1.62, -1.0); g.add(lampH);
      const lens = new T.Mesh(new T.CircleGeometry(0.11, 16), glow); lens.position.set(0, 1.62, -1.075); lens.rotation.y = Math.PI; g.add(lens);
      [-1, 1].forEach(s => { const st = cyl(0.015, 0.015, 0.3, chrome, 5); st.position.set(s * 0.32, 1.98, -0.8); g.add(st); const mr = sph(0.07, chrome); mr.position.set(s * 0.33, 2.14, -0.8); g.add(mr); });
      const wheels = [];
      [-0.9, 0.78].forEach(z => { const w = new T.Group(); const tire = mesh(new T.TorusGeometry(0.25, 0.09, 10, 24), rubber); tire.rotation.y = Math.PI / 2; w.add(tire); const hub = cyl(0.14, 0.14, 0.15, chrome); hub.rotation.z = Math.PI / 2; w.add(hub); w.position.set(0, 0.34, z); g.add(w); wheels.push(w); });
      return { g, wheels };
    };
    const skin = M(0xd99c78, { roughness: 0.6 });
    const buildRider = () => {
      const g = new T.Group(), jacket = M(0x2b3a5c, { roughness: 0.7 }), jeans = M(0x384560, { roughness: 0.85 });
      const torso = cap(0.23, 0.42, jacket); torso.position.set(0, 1.62, 0.3); torso.rotation.x = -0.3; g.add(torso);
      const hg = new T.Group(); hg.position.set(0, 0, 0.2); g.add(hg);
      const neck = cyl(0.08, 0.08, 0.15, skin, 8); neck.position.set(0, 2.0, 0); hg.add(neck);
      const head = sph(0.2, skin); head.position.set(0, 2.18, -0.03); hg.add(head);
      const helm = mesh(new T.SphereGeometry(0.26, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), M(0xf6f1ea, { roughness: 0.2, metalness: 0.1 })); helm.position.set(0, 2.2, -0.01); hg.add(helm);
      const hair = cap(0.1, 0.3, M(0x1e1614)); hair.position.set(0, 1.95, 0.22); hair.rotation.x = 0.4; hg.add(hair);
      let armR = null;
      [-1, 1].forEach(s => {
        const piv = new T.Group(); piv.position.set(s * 0.3, 1.8, -0.05); g.add(piv);
        const arm = cap(0.07, 0.5, jacket); arm.rotation.x = 1.1; arm.position.set(0, -0.08, -0.17); piv.add(arm);
        const hand = sph(0.07, skin); hand.position.set(s * 0.03, 0.04, -0.57); piv.add(hand);
        if (s === 1) armR = piv;
        const thigh = cap(0.1, 0.42, jeans); thigh.rotation.x = Math.PI / 2; thigh.position.set(s * 0.16, 1.22, 0.06); g.add(thigh);
        const shin = cap(0.085, 0.42, jeans); shin.position.set(s * 0.16, 0.84, -0.22); shin.rotation.x = 0.2; g.add(shin);
        const shoe = cap(0.08, 0.16, M(0xf2ede6)); shoe.rotation.x = Math.PI / 2; shoe.position.set(s * 0.16, 0.54, -0.32); g.add(shoe);
      });
      g.userData = { hg, arm: armR };
      return g;
    };
    // little Hrishita at home: black top, wavy dark hair, red hibiscus, pale-blue bag
    const buildPerson = () => {
      const g = new T.Group(), top = M(0x1f1c24, { roughness: 0.75 }), pants = M(0x9fb4cc), hairM = M(0x1e1614, { roughness: 0.9 });
      [-1, 1].forEach(s => { const l = cap(0.1, 0.62, pants); l.position.set(s * 0.12, 0.42, 0); g.add(l); });
      const torso = cap(0.24, 0.42, top); torso.position.y = 1.18; g.add(torso);
      const head = sph(0.2, skin); head.position.y = 1.78; g.add(head);
      const hair = sph(0.23, hairM); hair.scale.set(1.08, 0.95, 1); hair.position.set(0, 1.84, -0.05); g.add(hair);
      const back = cap(0.2, 0.22, hairM); back.scale.set(1.2, 1, 0.7); back.position.set(0, 1.6, -0.1); g.add(back);
      const flower = sph(0.08, M(0xd8262e, { roughness: 0.5 })); flower.scale.set(1, 1, 0.6); flower.position.set(-0.2, 1.88, 0.08); g.add(flower);
      const bag = box(0.18, 0.32, 0.34, M(0x8fb3bd, { roughness: 0.5 })); bag.position.set(-0.4, 0.98, 0); g.add(bag);
      const left = cap(0.07, 0.5, skin); left.position.set(-0.33, 1.15, 0); left.rotation.z = -0.1; g.add(left);
      const pivot = new T.Group(); pivot.position.set(0.3, 1.45, 0); const arm = cap(0.07, 0.5, skin); arm.position.y = -0.3; pivot.add(arm); const hand = sph(0.07, skin); hand.position.y = -0.62; pivot.add(hand); g.add(pivot);
      return { g, pivot };
    };
    const rider = new T.Group(); const sc = buildScooter(0xf2c14e); const rg = buildRider(); rider.add(sc.g, rg); rider.scale.setScalar(1.15); scene.add(rider);

    // ── Stop 1: garage
    const gar = new T.Group();
    const gw = box(11, 6, 8, M(0xffffff, { map: metalTex(0x4f8a8b, true, 5, 1), roughness: 0.5, metalness: 0.3 })); gw.position.y = 3; gar.add(gw);
    const gbase = box(11.15, 0.9, 8.15, M(0xffffff, { map: brickTex(0x9a4e3c, 4, 0.4) })); gbase.position.y = 0.45; gar.add(gbase);
    const groof = box(12, 0.35, 9.4, M(0x2b3a3c, { roughness: 0.6, metalness: 0.4 })); groof.position.y = 6.18; gar.add(groof);
    const door = plane(6.2, 4.4, M(0xffffff, { map: metalTex(0xb8b3ba, false, 1, 3), roughness: 0.45, metalness: 0.5 })); door.position.set(-1.6, 2.2, 4.08); gar.add(door);
    [-4.75, 1.55].forEach(x => { const p = box(0.25, 4.6, 0.2, 0x2b3a3c); p.position.set(x, 2.3, 4.1); gar.add(p); });
    const gwin = win(2.4, 1.6); gwin.position.set(3.4, 3.4, 4.02); gar.add(gwin);
    const gsb = box(8.4, 1.9, 0.3, 0x2a1f2e); gsb.position.set(0, 7.3, 3.4); gar.add(gsb);
    const gs = plane(8, 1.6, new T.MeshBasicMaterial({ map: signTex('GARAGE · SKILLS', '#f2c14e', '#2a1f2e'), toneMapped: false })); gs.position.set(0, 7.3, 3.56); gar.add(gs);
    [-3, 0, 3].forEach(x => { const l = sph(0.12, glow); l.position.set(x, 8.4, 3.7); gar.add(l); });
    const tireG = new T.TorusGeometry(0.55, 0.24, 12, 24);
    [0.25, 0.75, 1.25].forEach((y, i) => { const t = mesh(tireG, rubber); t.rotation.x = Math.PI / 2; t.position.set(4.3 + i * 0.05, y, 6); gar.add(t); });
    [[4.9, 4.6], [3.7, 5.0]].forEach(([x, z]) => { const d = cyl(0.55, 0.55, 1.5, M(0xb8443a, { roughness: 0.4, metalness: 0.4 }), 20); d.position.set(x, 0.75, z + 0.4); gar.add(d); });
    const tb = box(1.3, 0.8, 0.6, M(0xd2463f, { roughness: 0.35, metalness: 0.3 })); tb.position.set(-5.8, 0.4, 5.4); gar.add(tb);
    const parked = buildScooter(0x7fb3e0); parked.g.position.set(-1.6, 0, 6.3); parked.g.rotation.y = 1.2; gar.add(parked.g);
    place(gar, tG + 6, 15);

    // ── Stop 2: Skinwise beauty parlour (blush pink)
    const spa = new T.Group();
    const pw = box(11, 5.4, 8, M(0xffffff, { map: sidingTex(0xf7b6c8, 2, 2) })); pw.position.y = 2.7; spa.add(pw);
    const pr0 = box(11.6, 0.5, 8.6, 0x9c2f5c); pr0.position.y = 5.6; spa.add(pr0);
    const pawn = box(11.2, 0.08, 2.2, M(0xffffff, { map: stripeTex('#e0457b', '#fff4f7', 20), roughness: 0.9 })); pawn.position.set(0, 3.9, 4.95); pawn.rotation.x = 0.34; spa.add(pawn);
    for (let i = 0; i < 15; i++) { const sc0 = sph(0.37, M(i % 2 ? 0xfff4f7 : 0xe0457b)); sc0.scale.set(1, 0.7, 0.25); sc0.position.set(-5.22 + i * 0.746, 3.5, 6.0); spa.add(sc0); }
    const vanity = tex(256, 192, (g, w, h) => { g.fillStyle = '#ffd7c2'; g.fillRect(0, 0, w, h); [64, 192].forEach(x => { g.fillStyle = '#fff7ee'; g.beginPath(); g.ellipse(x, 78, 38, 52, 0, 0, 7); g.fill(); g.fillStyle = '#c76a8c'; g.fillRect(x - 46, 146, 92, 9); for (let k = 0; k < 5; k++) { g.fillStyle = ['#e0457b', '#8a5ad0', '#f2c14e'][k % 3]; g.fillRect(x - 38 + k * 17, 124, 9, 22); } g.fillStyle = '#ffe08a'; for (let a = 0; a < 6.28; a += 0.52) { g.beginPath(); g.arc(x + Math.cos(a) * 48, 78 + Math.sin(a) * 62, 4, 0, 7); g.fill(); } }); });
    const vanityGlass = new T.MeshStandardMaterial({ color: 0x2b1a22, emissiveMap: vanity, emissive: 0xffffff, emissiveIntensity: 0.85, roughness: 0.1, metalness: 0.4 });
    [-3.3, 3.3].forEach(x => { const w = win(3, 2.2, vanityGlass); w.position.set(x, 2.1, 4.02); spa.add(w); });
    const pdoor = plane(1.7, 3.0, M(0x6e2342, { roughness: 0.25, metalness: 0.4 })); pdoor.position.set(0, 1.5, 4.03); spa.add(pdoor);
    const porthole = new T.Mesh(new T.CircleGeometry(0.42, 24), glow); porthole.position.set(0, 2.2, 4.05); spa.add(porthole);
    const psb = box(8.4, 1.9, 0.3, 0x6e2342); psb.position.set(0, 6.8, 3.4); spa.add(psb);
    const ps = plane(8, 1.6, new T.MeshBasicMaterial({ map: signTex('Skinwise', '#fff0f4', '#a8285a', 'italic 400 80px "DM Serif Display", serif'), toneMapped: false })); ps.position.set(0, 6.8, 3.56); spa.add(ps);
    const mir = mesh(new T.TorusGeometry(0.9, 0.12, 12, 36), M(0xf2c14e, { metalness: 0.8, roughness: 0.25 })); mir.position.set(0, 8.7, 3.4); spa.add(mir);
    const mirG = new T.Mesh(new T.CircleGeometry(0.82, 32), new T.MeshStandardMaterial({ color: 0xcfe8ff, metalness: 0.9, roughness: 0.05 })); mirG.position.set(0, 8.7, 3.42); spa.add(mirG);
    const stand = plane(1.4, 1.8, new T.MeshBasicMaterial({ map: tex(256, 320, (g, w, h) => { g.fillStyle = '#a8285a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 34px Manrope, sans-serif'; g.fillText('SKIN SCAN', w / 2, 54); g.strokeStyle = '#7ff0ff'; g.lineWidth = 4; g.beginPath(); g.ellipse(w / 2, 168, 62, 80, 0, 0, 7); g.stroke(); g.fillStyle = '#7ff0ff'; g.fillRect(40, 166, w - 80, 4); g.fillStyle = '#fff'; g.font = '22px "JetBrains Mono", monospace'; g.fillText('step inside', w / 2, 292); }), toneMapped: false, side: T.DoubleSide })); stand.position.set(-1.9, 1.15, 5.8); stand.rotation.y = 0.25; spa.add(stand);
    [[1.6, 0xd8263e], [2.3, 0xe0457b]].forEach(([x, c], i) => { const base = cyl(0.26, 0.26, 0.9, M(0xf2c14e, { metalness: 0.8, roughness: 0.25 }), 18); base.position.set(x, 0.45, 5.4); spa.add(base); const stick = cyl(0.19, 0.2, 0.7 - i * 0.15, M(c, { roughness: 0.3 }), 18); stick.position.set(x, 1.25 - i * 0.08, 5.4); spa.add(stick); const tip = mesh(new T.ConeGeometry(0.19, 0.28, 18), M(c, { roughness: 0.3 })); tip.position.set(x, 1.74 - i * 0.2, 5.4); spa.add(tip); });
    [-4.8, 4.8].forEach(x => { const pot = cyl(0.4, 0.3, 0.7, 0xfff0f4); pot.position.set(x, 0.35, 5.0); spa.add(pot); const bsh = mesh(blobG, M(0x4f8a4a)); bsh.scale.setScalar(0.6); bsh.position.set(x, 1.1, 5.0); spa.add(bsh); for (let k = 0; k < 6; k++) { const f = sph(0.09, M(0xff7aa8)); f.position.set(x + Math.cos(k) * 0.45, 1.1 + (k % 3) * 0.2, 5.0 + Math.sin(k) * 0.45); spa.add(f); } });
    place(spa, tK + 6, -15);

    // ── Stop 3: MoodMenu café (warm)
    const cafe = new T.Group();
    const cw = box(11, 5, 8, M(0xffffff, { map: brickTex(0xb8644e, 5, 2.5) })); cw.position.y = 2.5; cafe.add(cw);
    const cr = box(11.4, 0.6, 8.4, 0x5a3430); cr.position.y = 5.3; cafe.add(cr);
    const awn = box(11.2, 0.08, 2.8, M(0xffffff, { map: stripeTex('#c4566b', '#fff3e6', 18), roughness: 0.9 })); awn.position.set(0, 3.95, 5.25); awn.rotation.x = 0.32; cafe.add(awn);
    const bulbs = [];
    for (let i = 0; i < 13; i++) { const x = -5.2 + i * 0.866; const l = sph(0.07, glow); l.castShadow = false; l.position.set(x, 3.4 - Math.sin((i / 12) * Math.PI) * 0.2, 6.55); cafe.add(l); bulbs.push(l); }
    const cafeGlass = new T.MeshStandardMaterial({ color: 0x2b2420, emissiveMap: tex(256, 192, (g, w, h) => { g.fillStyle = '#ffb066'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a4a2a'; for (let i = 0; i < 3; i++) { g.fillRect(20 + i * 80, 120, 56, 10); g.fillRect(44 + i * 80, 130, 8, 50); } g.fillStyle = '#fff0c8'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(30 + i * 65, 30, 10, 0, 7); g.fill(); } }), emissive: 0xffffff, emissiveIntensity: 0.85, roughness: 0.08, metalness: 0.5 });
    [-3.3, 3.3].forEach(x => { const w = win(3, 2.2, cafeGlass); w.position.set(x, 2.2, 4.02); cafe.add(w); });
    const cd = plane(1.6, 2.9, M(0xffffff, { map: woodTex(0x7a4e36, 1, 1) })); cd.position.set(0, 1.45, 4.03); cafe.add(cd);
    const csb = box(8.4, 1.9, 0.3, 0x2a1f2e); csb.position.set(0, 6.6, 3.4); cafe.add(csb);
    const cafeSignM = new T.MeshBasicMaterial({ map: signTex('MoodMenu', '#2a1810', '#ffc98a', 'italic 400 76px "DM Serif Display", serif'), toneMapped: false });
    const cs = plane(8, 1.6, cafeSignM); cs.position.set(0, 6.6, 3.56); cafe.add(cs);
    const chalk = tex(256, 320, (g, w, h) => { g.fillStyle = '#22302a'; g.fillRect(0, 0, w, h); speckle(g, w, h, 1500, 0.05); g.fillStyle = '#f3eee4'; g.textAlign = 'center'; g.font = '600 36px "JetBrains Mono", monospace'; g.fillText('MENU', w / 2, 56); g.font = '22px "JetBrains Mono", monospace'; ['how are', 'you feeling', 'today?'].forEach((t, i) => g.fillText(t, w / 2, 118 + i * 34)); g.fillStyle = '#f6c27a'; g.font = '28px "JetBrains Mono", monospace'; g.fillText(':)  :|  :(', w / 2, 262); });
    const easel = new T.Group();
    const eb = box(1.3, 1.65, 0.06, M(0x6b4430)); eb.position.y = 1.35; easel.add(eb);
    const ebf = plane(1.15, 1.5, M(0xffffff, { map: chalk, roughness: 0.95 })); ebf.position.set(0, 1.35, 0.035); easel.add(ebf);
    [-0.5, 0.5].forEach(x => { const lg = box(0.07, 1.4, 0.07, 0x6b4430); lg.position.set(x, 0.65, -0.12); lg.rotation.x = 0.12; easel.add(lg); });
    easel.position.set(-1.6, 0, 5.2); easel.rotation.y = 0.25; cafe.add(easel);
    const umbM = M(0xffffff, { map: stripeTex('#fff3e6', '#e08a5a', 12), side: T.DoubleSide });
    [-3.6, 0, 3.6].forEach(x => {
      const top = cyl(0.8, 0.8, 0.08, M(0xf3ede4, { roughness: 0.4 }), 24); top.position.set(x, 0.95, 7.9); cafe.add(top);
      const leg = cyl(0.05, 0.05, 3, chrome, 8); leg.position.set(x, 1.5, 7.9); cafe.add(leg);
      const um = mesh(new T.ConeGeometry(1.7, 0.7, 16, 1, true), umbM); um.position.set(x, 3.1, 7.9); cafe.add(um);
      const cup = cyl(0.08, 0.06, 0.14, 0xffffff, 10); cup.position.set(x + 0.2, 1.06, 7.8); cafe.add(cup);
      [-1, 1].forEach(s => { const seat = cyl(0.3, 0.3, 0.08, M(0x6b4a3a), 16); seat.position.set(x + s * 1.1, 0.55, 7.9); cafe.add(seat); const cl = cyl(0.04, 0.04, 0.55, chrome, 6); cl.position.set(x + s * 1.1, 0.27, 7.9); cafe.add(cl); });
    });
    [-1.4, 1.4].forEach(x => { const pot = cyl(0.35, 0.28, 0.6, 0x8a5a44); pot.position.set(x + 2.8, 0.3, 4.6); cafe.add(pot); const b = mesh(blobG, M(0x4d6a34)); b.scale.setScalar(0.55); b.position.set(x + 2.8, 0.95, 4.6); cafe.add(b); });
    place(cafe, tM + 6, 15);

    // ── Stop 4: Prahari cyber cell (navy, restrained cyan/green)
    const cyb = new T.Group();
    const cyan = new T.MeshBasicMaterial({ color: 0x46d8ea, toneMapped: false });
    const green = new T.MeshBasicMaterial({ color: 0x5fe39a, toneMapped: false });
    const panelM = M(0xffffff, { map: metalTex(0x2a3142, true, 6, 1), roughness: 0.45, metalness: 0.6 });
    const cbody = box(12, 5.6, 8, panelM); cbody.position.y = 2.8; cyb.add(cbody);
    const cbase = box(12.3, 0.5, 8.3, 0x161a24); cbase.position.y = 0.25; cyb.add(cbase);
    const croof = box(12.6, 0.3, 8.6, 0x161a24); croof.position.y = 5.75; cyb.add(croof);
    const upper = box(5.5, 1.7, 5, panelM); upper.position.set(-2.6, 6.75, -0.8); cyb.add(upper);
    [[12.1, 5.45], [12.1, 0.62]].forEach(([w, y]) => { const s = new T.Mesh(new T.BoxGeometry(w, 0.07, 0.05), cyan); s.position.set(0, y, 4.04); cyb.add(s); });
    const net = tex(512, 288, (g, w, h) => { g.fillStyle = '#06111d'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(70,216,234,.12)'; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } const pts = [...Array(16)].map(() => [30 + Math.random() * (w - 60), 40 + Math.random() * (h - 70)]); g.strokeStyle = 'rgba(70,216,234,.5)'; g.lineWidth = 1.5; pts.forEach((p, i) => { const q = pts[(i * 7 + 3) % pts.length]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }); pts.forEach((p, i) => { g.fillStyle = i === 5 ? '#ff6a5a' : (i % 4 === 0 ? '#5fe39a' : '#46d8ea'); g.beginPath(); g.arc(p[0], p[1], i === 5 ? 6 : 4, 0, 7); g.fill(); }); g.fillStyle = '#46d8ea'; g.font = '16px "JetBrains Mono", monospace'; g.fillText('NETWORK · LIVE', 14, 24); });
    const diag = tex(512, 288, (g, w, h) => { g.fillStyle = '#06111d'; g.fillRect(0, 0, w, h); g.fillStyle = '#46d8ea'; g.font = '16px "JetBrains Mono", monospace'; g.fillText('SIGNALS · 24H', 14, 24); for (let i = 0; i < 22; i++) { const bh = 30 + Math.random() * 170; g.fillStyle = i === 15 ? '#ff6a5a' : 'rgba(70,216,234,.75)'; g.fillRect(20 + i * 22, h - 24 - bh, 14, bh); } g.strokeStyle = '#5fe39a'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x < w; x += 8) g.lineTo(x, 70 + Math.sin(x * 0.04) * 18 + Math.random() * 6); g.stroke(); });
    const scans = [];
    [[-3.9, net], [3.9, diag]].forEach(([x, m]) => {
      const fr = box(3.1, 1.95, 0.1, 0x10151f); fr.position.set(x, 3.2, 4.03); cyb.add(fr);
      const sc2 = plane(2.9, 1.75, new T.MeshBasicMaterial({ map: m, toneMapped: false })); sc2.position.set(x, 3.2, 4.09); cyb.add(sc2);
      const bar = plane(2.9, 0.05, new T.MeshBasicMaterial({ color: 0x9ff0ff, transparent: true, opacity: 0.55, toneMapped: false })); bar.position.set(x, 3.2, 4.1); cyb.add(bar); scans.push(bar);
    });
    const cdoor = plane(1.9, 3.1, M(0x0c1824, { roughness: 0.1, metalness: 0.8 })); cdoor.position.set(0, 2.05, 4.03); cyb.add(cdoor);
    [[-1.0, 2.05, 0.06, 3.2], [1.0, 2.05, 0.06, 3.2], [0, 3.65, 2.06, 0.06]].forEach(([x, y, w, h]) => { const f = new T.Mesh(new T.BoxGeometry(w, h, 0.05), cyan); f.position.set(x, y, 4.06); cyb.add(f); });
    const praSign = plane(5, 1, new T.MeshBasicMaterial({ map: signTex('PRAHARI', '#0b1424', '#46d8ea', '700 64px Manrope, sans-serif'), toneMapped: false })); praSign.position.set(0, 4.65, 4.06); cyb.add(praSign);
    const stream = tex(64, 512, (g, w, h) => { g.fillStyle = '#04101a'; g.fillRect(0, 0, w, h); g.font = '12px "JetBrains Mono", monospace'; for (let y = 10; y < h; y += 14) for (let x = 4; x < w; x += 12) { g.fillStyle = `rgba(95,227,154,${0.15 + Math.random() * 0.6})`; g.fillText(Math.random() < 0.5 ? '0' : '1', x, y); } }, 1, 1);
    [-5.6, 5.6].forEach(x => { const s = plane(0.55, 4.4, new T.MeshBasicMaterial({ map: stream, toneMapped: false })); s.position.set(x, 3, 4.06); cyb.add(s); });
    const mast = cyl(0.06, 0.08, 4, M(0x8a92a0, { metalness: 0.8, roughness: 0.3 }), 8); mast.position.set(3.4, 7.9, -1.2); cyb.add(mast);
    const dish = mesh(new T.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.32), M(0xd9dde4, { side: T.DoubleSide, roughness: 0.4 })); dish.position.set(-2.6, 8.0, -0.4); dish.rotation.x = -0.9; cyb.add(dish);
    const beaconM = new T.MeshBasicMaterial({ color: 0xff4a4a, toneMapped: false });
    const beacon = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), beaconM); beacon.position.set(3.4, 9.95, -1.2); cyb.add(beacon);
    [-3, -1.6, 1.6, 3].forEach(x => { const b = cyl(0.14, 0.16, 0.8, 0x1a1e28, 10); b.position.set(x, 0.4, 7.2); cyb.add(b); const t = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 0.06, 10), green); t.position.set(x, 0.82, 7.2); cyb.add(t); });
    const pad = plane(5, 3.4, M(0x262a34, { roughness: 0.7 })); pad.rotation.x = -Math.PI / 2; pad.position.set(0, 0.07, 5.8); pad.receiveShadow = true; cyb.add(pad);
    place(cyb, tP + 6, -15);

    // ── Stop 5: StudySync library (stone, columns, glowing shelves)
    const lib = new T.Group();
    const stoneM = M(0xffffff, { map: stoneTex(0xe2d6bd, 3, 3), roughness: 0.85 });
    const podium = box(14, 0.9, 11, stoneM); podium.position.set(0, 0.45, 1.5); lib.add(podium);
    [[0.6, 7.25], [0.3, 7.75]].forEach(([h, z]) => { const s = box(7, h, 0.5, stoneM); s.position.set(0, h / 2, z); lib.add(s); });
    const lbody = box(13, 6.2, 8, stoneM); lbody.position.y = 0.9 + 3.1; lib.add(lbody);
    const colM = M(0xf1e8d6, { roughness: 0.6 });
    for (let x = -5; x <= 5.01; x += 2) { const c = cyl(0.32, 0.36, 5.2, colM, 18); c.position.set(x, 3.5, 6.2); lib.add(c); const cp = box(0.85, 0.28, 0.85, colM); cp.position.set(x, 6.2, 6.2); lib.add(cp); const bs = box(0.85, 0.2, 0.85, colM); bs.position.set(x, 1.0, 6.2); lib.add(bs); }
    const ent = box(13.4, 1.0, 1.2, colM); ent.position.set(0, 6.8, 6.2); lib.add(ent);
    const slab = box(13.4, 0.25, 2.8, stoneM); slab.position.set(0, 7.35, 5.2); lib.add(slab);
    const ped = new T.Shape(); ped.moveTo(-6.7, 0); ped.lineTo(6.7, 0); ped.lineTo(0, 2.0); ped.lineTo(-6.7, 0);
    const pedG = new T.ExtrudeGeometry(ped, { depth: 1.2, bevelEnabled: false }); const pm = mesh(pedG, colM); pm.position.set(0, 7.45, 5.6); lib.add(pm);
    const libSign = plane(4.6, 0.92, new T.MeshBasicMaterial({ map: signTex('STUDYSYNC', '#f1e8d6', '#3a2a22', '600 58px "DM Serif Display", serif'), toneMapped: false })); libSign.position.set(0, 6.8, 6.81); lib.add(libSign);
    const shelf = tex(256, 256, (g, w, h) => { g.fillStyle = '#4a2c1a'; g.fillRect(0, 0, w, h); const sp = ['#8a2b2b', '#2f4a6a', '#c9a24a', '#3e5a3a', '#e8d6b4', '#6a3a5a', '#b8643e']; for (let row = 0; row < 4; row++) { const by = row * 64 + 60; g.fillStyle = '#2a170c'; g.fillRect(0, by, w, 4); for (let x = 4; x < w - 8;) { const bw = 6 + Math.random() * 10, bh = 34 + Math.random() * 20; g.fillStyle = sp[Math.floor(Math.random() * sp.length)]; g.fillRect(x, by - bh, bw, bh); x += bw + 1; } } g.fillStyle = 'rgba(255,200,120,.25)'; g.fillRect(0, 0, w, h); });
    const shelfGlass = new T.MeshStandardMaterial({ color: 0x1a120c, emissiveMap: shelf, emissive: 0xffd8a8, emissiveIntensity: 0.9, roughness: 0.1, metalness: 0.4 });
    const libFrame = M(0x3a2a22, { roughness: 0.6 });
    [-5.3, -3, 3, 5.3].forEach(x => { const w = win(1.4, 3.0, shelfGlass, libFrame); w.position.set(x, 3.6, 4.02); lib.add(w); });
    const ldoor = plane(2.0, 3.4, M(0xffffff, { map: woodTex(0x5a3424, 1, 1) })); ldoor.position.set(0, 2.6, 4.03); lib.add(ldoor);
    const fan = plane(2.0, 0.7, shelfGlass); fan.position.set(0, 4.75, 4.03); lib.add(fan);
    [-4.2, 4.2].forEach(x => { const p = cyl(0.07, 0.09, 3.2, M(0x2a2a2e, { metalness: 0.7, roughness: 0.4 }), 8); p.position.set(x, 1.6, 9.2); lib.add(p); const lmp = sph(0.22, glow); lmp.position.set(x, 3.35, 9.2); lib.add(lmp); });
    const bench = box(2.2, 0.12, 0.6, M(0xffffff, { map: woodTex(0x7a4e36, 1, 1) })); bench.position.set(-2.6, 0.55, 9.0); lib.add(bench);
    [-1, 1].forEach(s => { const l = box(0.1, 0.5, 0.5, 0x2a2a2e); l.position.set(-2.6 + s * 0.95, 0.27, 9.0); lib.add(l); });
    [[0, '#8a2b2b'], [0.14, '#2f4a6a'], [0.26, '#c9a24a']].forEach(([y, c], i) => { const bk = box(0.7, 0.12, 0.5, M(new T.Color(c).getHex())); bk.position.set(-2.4 + i * 0.05, 0.67 + y, 9.0); bk.rotation.y = i * 0.3; lib.add(bk); });
    const DN = 140, dp = new Float32Array(DN * 3); for (let i = 0; i < DN; i++) dp.set([(rnd() - 0.5) * 12, 1 + rnd() * 5, 4.5 + rnd() * 4.5], i * 3);
    const dgeo = new T.BufferGeometry(); dgeo.setAttribute('position', new T.BufferAttribute(dp, 3));
    const dust = new T.Points(dgeo, new T.PointsMaterial({ color: 0xffe2b0, size: 0.07, transparent: true, opacity: 0.75, depthWrite: false })); lib.add(dust);
    place(lib, tS + 6, 15);

    // ── Storm props
    const signPost = (txt, t, off, mat) => { const g = new T.Group(); [-1.3, 1.3].forEach(x => { const p = cyl(0.06, 0.06, 2.6, chrome, 8); p.position.set(x, 1.3, 0); g.add(p); }); const b = plane(3.4, 1.2, mat || new T.MeshBasicMaterial({ map: signTex(txt, '#f2c14e', '#2a1f2e'), toneMapped: false, side: T.DoubleSide })); b.position.y = 2.9; g.add(b); place(g, t, off); return b.material; };
    signPost('ROUGH WEATHER', Z.stormIn * L + 6, 6.2);
    const beatSigns = [];
    this.BEATS.forEach((p, i) => { const b = this.C.storm[i]; if (b.challenge == null) return; const nm = this.C.challenges[b.challenge].project.toUpperCase(); const m = new T.MeshBasicMaterial({ map: signTex(nm, '#1a1d28', '#f2c14e'), toneMapped: false, side: T.DoubleSide }); signPost(nm, p * L + 9, beatSigns.length % 2 ? -6.4 : 6.4, m); beatSigns.push({ i, m }); });
    const coneM = M(0xff6a2a, { roughness: 0.5 }), bandM = M(0xf4f4f4, { roughness: 0.4 });
    for (let t = L * 0.535; t < L * 0.565; t += 4) { const p = roadPt(t), q = perp(t); const g = new T.Group(); const c = mesh(new T.ConeGeometry(0.32, 0.85, 16), coneM); c.position.y = 0.48; g.add(c); const band = cyl(0.19, 0.22, 0.12, bandM); band.position.y = 0.5; g.add(band); const base = box(0.6, 0.06, 0.6, coneM); base.position.y = 0.03; g.add(base); g.position.set(p.x + q.x * 4.6, 0, p.z + q.z * 4.6); scene.add(g); }
    const bar = new T.Group(); const bb = box(3.4, 0.4, 0.15, M(0xffffff, { map: stripeTex('#ffffff', '#d2463f', 10) })); bb.position.y = 1; bar.add(bb);
    [-1.4, 1.4].forEach(x => { const l = box(0.1, 1.1, 0.5, 0x3a3040); l.position.set(x, 0.55, 0); bar.add(l); });
    place(bar, L * 0.71, -5.8);
    const puddleM = new T.MeshStandardMaterial({ color: 0x7a8296, metalness: 1, roughness: 0.04 });
    for (let i = 0; i < 20; i++) { const t = L * (0.58 + rnd() * 0.2), p = roadPt(t), q = perp(t), o = (rnd() - 0.5) * 6; const pd = new T.Mesh(jitter(new T.CircleGeometry(0.8 + rnd() * 1.2, 20), 0.25), puddleM); pd.rotation.x = -Math.PI / 2; pd.scale.y = 0.6; pd.position.set(p.x + q.x * o, 0.075, p.z + q.z * o); scene.add(pd); }

    // ── Stop 6: home
    const house = new T.Group();
    const lawn = plane(18, 13, M(0xffffff, { map: tex(128, 128, (g, w, h) => { g.fillStyle = '#7aa646'; g.fillRect(0, 0, w, h); speckle(g, w, h, 4000, 0.12); }, 6, 4), roughness: 1 })); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.04, 4); lawn.receiveShadow = true; house.add(lawn);
    const hw = box(10, 7, 8, M(0xffffff, { map: sidingTex(0xf6d6b6, 1, 3) })); hw.position.y = 3.5; house.add(hw);
    const hbase = box(10.4, 0.5, 8.4, M(0xffffff, { map: brickTex(0x8a7a72, 4, 0.3) })); hbase.position.y = 0.25; house.add(hbase);
    const gable = new T.Shape(); gable.moveTo(-5, 0); gable.lineTo(5, 0); gable.lineTo(0, 3.2); gable.lineTo(-5, 0);
    const gg = new T.ExtrudeGeometry(gable, { depth: 8, bevelEnabled: false }); gg.translate(0, 0, -4);
    const gm = mesh(gg, M(0xf6d6b6)); gm.position.y = 7; house.add(gm);
    const roofM = M(0xffffff, { map: shingleTex(0x8e3852, 3, 4), roughness: 0.85 });
    [-1, 1].forEach(s => { const rp = box(6.4, 0.22, 9, roofM); rp.position.set(s * 2.55, 8.72, 0); rp.rotation.z = -s * 0.569; house.add(rp); });
    const ridge = cyl(0.14, 0.14, 9, 0x5a2e3a, 8); ridge.rotation.x = Math.PI / 2; ridge.position.y = 10.3; house.add(ridge);
    const chim = box(1, 2.6, 1, M(0xffffff, { map: brickTex(0x9a4e3c, 1, 1.5) })); chim.position.set(2.8, 10, -1.5); house.add(chim);
    const hd = plane(1.6, 2.8, M(0xffffff, { map: woodTex(0x743a28, 1, 1) })); hd.position.set(0, 1.9, 4.03); house.add(hd);
    const knob = sph(0.06, chrome); knob.position.set(0.55, 1.8, 4.1); house.add(knob);
    [[-3, 2.6], [3, 2.6], [-3.3, 5.6], [3.3, 5.6]].forEach(([x, y]) => { const w = win(1.8, 1.5); w.position.set(x, y, 4.02); house.add(w); });
    const att = win(1.2, 1.0); att.position.set(0, 8.3, 4.02); house.add(att);
    const bd = win(1.8, 2.3); bd.position.set(0, 5.35, 4.02); house.add(bd);
    // framed portrait by the door (uses the same photo as the About panel)
    const photoTex = new T.TextureLoader().load(this.C.about.photo, t => { const im = t.image, A = im.width / im.height, ry = 0.62, rx = Math.min(1, 0.8 * ry / A); t.repeat.set(rx, ry); t.offset.set(Math.max(0, Math.min(1 - rx, 0.45 - rx / 2)), 0.2); t.needsUpdate = true; });
    photoTex.colorSpace = T.SRGBColorSpace;
    const pf = box(1.1, 1.34, 0.08, M(0x3a2a22, { roughness: 0.5 })); pf.position.set(-1.48, 2.3, 4.05); house.add(pf);
    const pp = plane(0.92, 1.15, new T.MeshStandardMaterial({ map: photoTex, roughness: 0.55 })); pp.position.set(-1.48, 2.3, 4.1); house.add(pp);
    const hslab = box(5.6, 0.3, 2.3, 0xe8d6c6); hslab.position.set(0, 4.05, 5.15); house.add(hslab);
    const rail = box(5.6, 0.12, 0.14, frameM); rail.position.set(0, 5.15, 6.25); house.add(rail);
    [-1, 1].forEach(s => { const sr = box(0.12, 0.12, 2.3, frameM); sr.position.set(s * 2.74, 5.15, 5.15); house.add(sr); const sup = cyl(0.12, 0.12, 3.9, frameM, 12); sup.position.set(s * 2.5, 1.95, 6.1); house.add(sup); });
    for (let x = -2.5; x <= 2.51; x += 0.36) { const p = cyl(0.035, 0.035, 0.95, frameM, 6); p.position.set(x, 4.68, 6.25); house.add(p); }
    for (let x = -4.5; x <= 4.5; x += 1.5) { if (Math.abs(x) < 1.5) continue; const b = mesh(blobG, M(0x4a6a34)); b.scale.set(0.8, 0.65, 0.6); b.position.set(x, 0.55, 4.6); house.add(b); }
    const flowerCols = [0xe61e2a, 0xffc32e, 0xff94b0];
    for (let i = 0; i < 18; i++) { const fl = sph(0.09, M(flowerCols[i % 3], { roughness: 0.6 })); fl.castShadow = false; fl.position.set((i < 9 ? -1 : 1) * (1.4 + (i % 9) * 0.38), 0.9 + (i % 2) * 0.12, 4.95 + (i % 3) * 0.1); house.add(fl); }
    const me = buildPerson(); me.g.position.set(0.9, 4.2, 5.4); house.add(me.g);
    const fenceGeo = new T.BoxGeometry(0.14, 1, 0.08), tipGeo = new T.ConeGeometry(0.1, 0.18, 4);
    const fencePost = (x, z, ry) => { const p = mesh(fenceGeo, frameM); p.position.set(x, 0.5, z); p.rotation.y = ry; house.add(p); const tp2 = mesh(tipGeo, frameM); tp2.position.set(x, 1.09, z); tp2.rotation.y = Math.PI / 4 + ry; house.add(tp2); };
    for (let x = -8.5; x <= 8.51; x += 0.5) if (Math.abs(x) > 1.2) fencePost(x, 10.3, 0);
    for (let z = 0; z <= 10.3; z += 0.5) { fencePost(-8.5, z, Math.PI / 2); fencePost(8.5, z, Math.PI / 2); }
    [[-4.85, 7.3], [4.85, 7.3]].forEach(([x, w]) => { [0.4, 0.8].forEach(y => { const r1 = box(w, 0.08, 0.06, frameM); r1.position.set(x, y, 10.25); house.add(r1); }); });
    [-8.5, 8.5].forEach(x => [0.4, 0.8].forEach(y => { const r1 = box(0.06, 0.08, 10.3, frameM); r1.position.set(x, y, 5.15); house.add(r1); }));
    [-1.25, 1.25].forEach(x => { const gp = cyl(0.08, 0.08, 2.3, frameM, 8); gp.position.set(x, 1.15, 10.3); house.add(gp); });
    const nameplate = plane(2.3, 0.46, new T.MeshBasicMaterial({ map: signTex('HRISHITA', '#fff3e6', '#7a3e4e', 'italic 400 70px "DM Serif Display", serif'), toneMapped: false, side: T.DoubleSide })); nameplate.position.set(0, 2.05, 10.34); house.add(nameplate);
    const path = plane(1.8, 6.1, M(0xffffff, { map: brickTex(0xc9b29a, 2, 6) })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.06, 7.2); house.add(path);
    const mb = mesh(new T.CapsuleGeometry(0.28, 0.5, 4, 12), M(0xc4566b, { roughness: 0.4, metalness: 0.3 })); mb.rotation.x = Math.PI / 2; mb.position.set(2.4, 1.25, 10.9); house.add(mb); const mbp = box(0.1, 1, 0.1, 0x3a3040); mbp.position.set(2.4, 0.5, 10.9); house.add(mbp);
    const porchLamp = sph(0.15, glow); porchLamp.position.set(1.2, 3.0, 4.2); house.add(porchLamp);
    const porch = new T.PointLight(0xffc27a, 0, 22, 1.5); porch.position.set(0, 3.2, 5.5); house.add(porch);
    const buildDog = (c, dk) => {
      const g = new T.Group(), legs = [], fur = M(c, { roughness: 0.9 }), dark = M(dk, { roughness: 0.9 });
      const body = cap(0.24, 0.62, fur); body.rotation.z = Math.PI / 2; body.position.y = 0.72; g.add(body);
      const chest = sph(0.26, fur); chest.position.set(0.3, 0.78, 0); g.add(chest);
      const neck = cap(0.13, 0.2, fur); neck.position.set(0.48, 0.92, 0); neck.rotation.z = -0.7; g.add(neck);
      const head = sph(0.22, fur); head.scale.set(1.05, 0.95, 0.95); head.position.set(0.62, 1.08, 0); g.add(head);
      const snout = cap(0.1, 0.12, dark); snout.rotation.z = Math.PI / 2; snout.position.set(0.86, 1.02, 0); g.add(snout);
      const nose = sph(0.045, M(0x111111, { roughness: 0.3 })); nose.position.set(0.99, 1.05, 0); g.add(nose);
      [-1, 1].forEach(s => { const e = sph(0.1, dark); e.scale.set(0.5, 1.4, 0.8); e.position.set(0.56, 1.24, s * 0.15); e.rotation.x = s * 0.4; g.add(e); const eye = sph(0.03, M(0x111111, { roughness: 0.2 })); eye.position.set(0.8, 1.13, s * 0.09); g.add(eye); });
      const tail = new T.Group(); tail.position.set(-0.52, 0.86, 0); const tm = cap(0.05, 0.32, fur); tm.position.set(-0.12, 0.12, 0); tm.rotation.z = 0.8; tail.add(tm); g.add(tail);
      [[0.32, 0.12], [0.32, -0.12], [-0.32, 0.12], [-0.32, -0.12]].forEach(([x, z]) => { const p = new T.Group(); p.position.set(x, 0.6, z); const l = cap(0.065, 0.36, fur); l.position.y = -0.28; p.add(l); const paw = sph(0.075, dark); paw.position.y = -0.52; p.add(paw); g.add(p); legs.push(p); });
      g.scale.setScalar(1.4); house.add(g); return { g, legs, tail };
    };
    const dogs = [[0x8a5a3c, 0x4a2e22], [0x2a2430, 0x15131a], [0xeedcc0, 0xa8825f], [0x9a9aa6, 0x55555f], [0xd28a4a, 0x7a4a2a], [0x5a4a3a, 0x2a1f1a]].map(([c, d]) => buildDog(c, d));
    place(house, tH, 17);
    house.updateMatrixWorld(true);

    // rain (GPU animated)
    const RN = 3000, rp0 = new Float32Array(RN * 6), rEnd = new Float32Array(RN * 2);
    for (let i = 0; i < RN; i++) { const x = (rnd() - 0.5) * 90, y = rnd() * 40, z = (rnd() - 0.5) * 90; rp0.set([x, y, z, x, y, z], i * 6); rEnd[i * 2 + 1] = 1; }
    const rgeo = new T.BufferGeometry(); rgeo.setAttribute('position', new T.BufferAttribute(rp0, 3)); rgeo.setAttribute('aEnd', new T.BufferAttribute(rEnd, 1));
    const rmat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOp: { value: 0 } },
      vertexShader: 'attribute float aEnd; uniform float uTime; varying float vE; void main(){ float y = mod(position.y - uTime*42.0, 40.0); vec3 p = vec3(position.x + aEnd*0.08, y + aEnd*1.1, position.z); vE = aEnd; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }',
      fragmentShader: 'uniform float uOp; varying float vE; void main(){ gl_FragColor = vec4(0.85,0.88,0.95, uOp * (0.35 + vE*0.65)); }' });
    const rain = new T.LineSegments(rgeo, rmat); rain.frustumCulled = false; scene.add(rain);

    // click a building to enter it
    const ray = new T.Raycaster(), ndc = new T.Vector2(), targets = [[spa, 'skin'], [cafe, 'mood'], [cyb, 'pra'], [lib, 'study']];
    this.pick = (x, y) => {
      const rc = r.domElement.getBoundingClientRect();
      ndc.set((x - rc.left) / rc.width * 2 - 1, -(y - rc.top) / rc.height * 2 + 1);
      ray.setFromCamera(ndc, cam); ray.far = 90;
      let best = null, bd2 = Infinity;
      for (const [g, k] of targets) { const h = ray.intersectObject(g, true)[0]; if (h && h.distance < bd2) { bd2 = h.distance; best = k; } }
      return best;
    };
    this.onClick = e => { if (this.state.open) return; const k = this.pick(e.clientX, e.clientY); if (k) this.open(k); };
    r.domElement.addEventListener('click', this.onClick);

    const glowTex = tex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    glowTex.wrapS = glowTex.wrapT = T.ClampToEdgeWrapping;
    const glows = [];
    const addGlow = (par, x, y, z, sw, sh, col, o) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); sp.scale.set(sw, sh, 1); sp.position.set(x, y, z); par.add(sp); glows.push({ s: sp, o }); return sp; };
    addGlow(gar, 0, 7.3, 3.9, 10, 4.5, 0xffc860, 0.55);
    addGlow(spa, 0, 6.8, 3.9, 10, 4.5, 0xff8fb8, 0.55); [-3.3, 3.3].forEach(x => addGlow(spa, x, 2.1, 4.4, 5.2, 4, 0xffa8c4, 0.45));
    addGlow(cafe, 0, 6.6, 3.9, 10, 4.5, 0xffb070, 0.6); addGlow(cafe, -3.3, 2.2, 4.4, 5.5, 4.2, 0xffa050, 0.5); addGlow(cafe, 3.3, 2.2, 4.4, 5.5, 4.2, 0xffa050, 0.5); addGlow(cafe, 0, 3.3, 6.7, 13, 2.6, 0xffc070, 0.5);
    addGlow(cyb, 0, 4.65, 4.4, 8, 3, 0x46d8ea, 0.5); addGlow(cyb, -3.9, 3.2, 4.4, 5.4, 3.8, 0x46d8ea, 0.4); addGlow(cyb, 3.9, 3.2, 4.4, 5.4, 3.8, 0x46d8ea, 0.4); addGlow(cyb, 3.4, 9.95, -1.2, 3, 3, 0xff4a4a, 0.8);
    [-5.3, -3, 3, 5.3].forEach(x => addGlow(lib, x, 3.6, 4.4, 3, 4.4, 0xffc070, 0.4)); [-4.2, 4.2].forEach(x => addGlow(lib, x, 3.35, 9.2, 4, 4, 0xffd8a0, 0.6));
    addGlow(house, 1.2, 3.0, 4.4, 3.2, 3.2, 0xffc27a, 0.6); [-3, 3].forEach(x => addGlow(house, x, 2.6, 4.4, 3.4, 2.8, 0xffc27a, 0.35));
    const head = new T.SpotLight(0xffe2b0, 0, 60, 0.5, 0.7, 1.2); head.position.set(0, 1.62, -1.0); head.target.position.set(0, 0.1, -16); rider.add(head, head.target);
    const beamG = new T.ConeGeometry(2.4, 13, 24, 1, true); beamG.translate(0, -6.5, 0); beamG.rotateX(Math.PI / 2);
    const beamM = new T.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false });
    const beam = new T.Mesh(beamG, beamM); beam.position.set(0, 1.62, -1.1); beam.rotation.x = -0.09; rider.add(beam);
    const riderGlow = addGlow(rider, 0, 1.62, -1.15, 2.2, 2.2, 0xffe2b0, 0.9);
    const SN = 700, sp3 = new Float32Array(SN * 3); for (let i = 0; i < SN; i++) { const th = rnd() * 6.2832, ph = Math.acos(0.04 + rnd() * 0.96), R = 900; sp3.set([R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th)], i * 3); }
    const starM = new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
    const sgeo = new T.BufferGeometry(); sgeo.setAttribute('position', new T.BufferAttribute(sp3, 3)); const stars = new T.Points(sgeo, starM); stars.frustumCulled = false; scene.add(stars);
    const FN = 110, ffp = new Float32Array(FN * 3), ffs = new Float32Array(FN); for (let i = 0; i < FN; i++) { ffp.set([(rnd() - 0.5) * 44, 0.6 + rnd() * 5, 8 - rnd() * 60], i * 3); ffs[i] = rnd(); }
    const ffG = new T.BufferGeometry(); ffG.setAttribute('position', new T.BufferAttribute(ffp, 3)); ffG.setAttribute('aSeed', new T.BufferAttribute(ffs, 1));
    const ffM = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uTime: { value: 0 }, uOp: { value: 0 }, uPx: { value: dpr } },
      vertexShader: 'attribute float aSeed; uniform float uTime; uniform float uPx; varying float vA; void main(){ vec3 p = position; p.x += sin(uTime*0.6+aSeed*20.0)*1.6; p.y += sin(uTime*0.9+aSeed*13.0)*0.8; p.z += cos(uTime*0.5+aSeed*17.0)*1.6; vA = 0.5+0.5*sin(uTime*2.0+aSeed*40.0); vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = (5.0+5.0*vA)*(40.0/max(-mv.z,1.0))*uPx; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform float uOp; varying float vA; void main(){ float d = length(gl_PointCoord-vec2(0.5)); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(1.0,0.9,0.5,a*vA*uOp); }' });
    const ff = new T.Points(ffG, ffM); ff.frustumCulled = false; ff.visible = false; scene.add(ff);
    const SPN = 160, sps = new Float32Array(SPN); for (let i = 0; i < SPN; i++) sps[i] = rnd();
    const spG = new T.BufferGeometry(); spG.setAttribute('position', new T.BufferAttribute(new Float32Array(SPN * 3), 3)); spG.setAttribute('aSeed', new T.BufferAttribute(sps, 1));
    const spM = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOp: { value: 0 }, uPx: { value: dpr } },
      vertexShader: 'attribute float aSeed; uniform float uTime; uniform float uPx; varying float vP; float h(float x){ return fract(sin(x*12.9898)*43758.5453); } void main(){ float t = uTime*1.7+aSeed*9.0; float cyc = floor(t); vP = fract(t); vec3 p = vec3((h(cyc+aSeed*91.0)-0.5)*26.0, 0.12, 6.0-h(cyc*1.7+aSeed*57.0)*40.0); vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = (3.0+vP*20.0)*(30.0/max(-mv.z,1.0))*uPx; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform float uOp; varying float vP; void main(){ float d = length(gl_PointCoord-vec2(0.5)); float ring = smoothstep(0.5,0.42,d)-smoothstep(0.36,0.28,d); gl_FragColor = vec4(0.85,0.9,1.0,ring*(1.0-vP)*uOp); }' });
    const splash = new T.Points(spG, spM); splash.frustumCulled = false; splash.visible = false; scene.add(splash);
    const puffTex = tex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    puffTex.wrapS = puffTex.wrapT = T.ClampToEdgeWrapping;
    const puffs = []; for (let i = 0; i < 28; i++) { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, transparent: true, opacity: 0, depthWrite: false, color: 0xcccccc })); sp.visible = false; scene.add(sp); puffs.push({ s: sp, on: false, life: 0, dur: 1, v: new T.Vector3(), s0: 0.2, grow: 1, a: 0.3 }); }
    let puffAcc = 0, puffI = 0; const tmpV = new T.Vector3(), dustC = new T.Color(0xb59a7a), smokeC = new T.Color(0xd8d8e0), pushA = new T.Vector3(), pushB = new T.Vector3();
    const spawnPuff = wetF => { for (let n = 0; n < puffs.length; n++) { const p = puffs[(puffI + n) % puffs.length]; if (p.on) continue; puffI = (puffI + n + 1) % puffs.length; const ex = Math.random() < 0.5; rider.updateMatrixWorld(); if (ex) tmpV.set(0.24, 0.42, 1.38); else tmpV.set((Math.random() - 0.5) * 0.3, 0.1, 0.85); rider.localToWorld(tmpV); p.s.position.copy(tmpV); p.s.material.color.copy(ex ? smokeC : dustC); p.v.set((Math.random() - 0.5) * 0.7, ex ? 0.35 : 0.18 + Math.random() * 0.2, 0.9 + Math.random() * 0.8); p.s0 = ex ? 0.18 : 0.3; p.grow = ex ? 0.8 : 1.5; p.a = ex ? 0.3 : (wetF ? 0.12 : 0.28); p.dur = ex ? 0.9 : 1.2; p.life = 0; p.on = true; p.s.visible = true; return; } };

    const sunGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xffb870, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); sunGlow.scale.set(460, 460, 1); scene.add(sunGlow);
    const sunCore = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xfff0d0, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); sunCore.scale.set(130, 130, 1); scene.add(sunCore);
    const PNN = 170, petB = new Float32Array(PNN * 3), petS = new Float32Array(PNN); for (let i = 0; i < PNN; i++) { petB.set([(rnd() - 0.5) * 34, rnd() * 22, -(3 + rnd() * 26)], i * 3); petS[i] = rnd(); }
    const petG = new T.BufferGeometry(); petG.setAttribute('position', new T.BufferAttribute(petB, 3)); petG.setAttribute('aSeed', new T.BufferAttribute(petS, 1));
    const petM = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOp: { value: 0 }, uPx: { value: dpr } },
      vertexShader: 'attribute float aSeed; uniform float uTime; uniform float uPx; varying float vS; void main(){ vec3 p = position; p.y = mod(p.y - uTime*(0.9+aSeed*0.8), 22.0) - 6.0; p.x += sin(uTime*0.8+aSeed*30.0)*2.0; p.z += cos(uTime*0.6+aSeed*20.0)*1.5; vS = aSeed; vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = (9.0+8.0*aSeed)*(30.0/max(-mv.z,1.0))*uPx; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform float uOp; uniform float uTime; varying float vS; void main(){ vec2 p = gl_PointCoord-vec2(0.5); float a = uTime*1.2+vS*20.0; float c = cos(a); float sn = sin(a); p = vec2(c*p.x - sn*p.y, sn*p.x + c*p.y); float e = p.x*p.x + p.y*p.y*4.0; float al = smoothstep(0.14,0.08,e); vec3 col = vS<0.33 ? vec3(0.96,0.45,0.58) : (vS<0.66 ? vec3(1.0,0.78,0.82) : vec3(1.0,0.82,0.35)); gl_FragColor = vec4(col, al*uOp); }' });
    const petals = new T.Points(petG, petM); petals.frustumCulled = false; petals.visible = false; scene.add(petals);

    // ── interiors (far below the world; camera cuts in when a project opens)
    const interiors = {}; const iL1 = new T.PointLight(0xffffff, 0, 26, 2), iL2 = new T.PointLight(0xffffff, 0, 26, 2); scene.add(iL1, iL2); let lightsKey = null;
    const pmat = (map, rough = 0.85, extra = {}) => new T.MeshStandardMaterial({ map, roughness: rough, ...extra });
    const iGlow = (par, x, y, z, sw, sh, col, o) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); sp.scale.set(sw, sh, 1); sp.position.set(x, y, z); par.add(sp); return sp; };
    const mkRoom = (ox, w, h, d, wallM, floorM, ceilM) => {
      const g = new T.Group(); g.position.set(ox, -300, 0);
      const fl = plane(w, d, floorM); fl.rotation.x = -Math.PI / 2; g.add(fl);
      const ce = plane(w, d, ceilM); ce.rotation.x = Math.PI / 2; ce.position.y = h; g.add(ce);
      [[0, -d / 2, 0, w], [0, d / 2, Math.PI, w], [-w / 2, 0, Math.PI / 2, d], [w / 2, 0, -Math.PI / 2, d]].forEach(([x, z, ry, len]) => { const wl = plane(len, h, wallM); wl.position.set(x, h / 2, z); wl.rotation.y = ry; g.add(wl); });
      scene.add(g); return g;
    };
    { // café
      const g = mkRoom(0, 12, 5, 14, pmat(brickTex(0xb8644e, 4, 2)), pmat(woodTex(0x8a5a3c, 5, 6), 0.55), M(0x2a1810));
      const R = interiors.mood = { g, ox: 0, p: [0.6, -298, 6.4], l: [1.8, -298.4, -4], hc: [0xffe0c0, 0x4a3020], lc: [0xffb878, 0xffa860], l1: [0, 3.7, -1.5], l2: [0, 3.5, 3.5], li: 150 };
      const ct = box(8, 1.1, 1.3, M(0x5a3a2a)); ct.position.set(0, 0.55, -3.6); g.add(ct);
      const cTop = box(8.4, 0.1, 1.5, M(0xe8d6c0, { roughness: 0.3 })); cTop.position.set(0, 1.15, -3.6); g.add(cTop);
      const mach = box(1.3, 0.75, 0.7, chrome); mach.position.set(-2.4, 1.58, -3.6); g.add(mach);
      const steam = [0, 1, 2].map(() => { const sp = new T.Sprite(new T.SpriteMaterial({ map: puffTex, transparent: true, opacity: 0, depthWrite: false, color: 0xffffff })); g.add(sp); return sp; });
      for (let r = 0; r < 3; r++) { const sh = box(10, 0.08, 0.5, M(0x3a2418)); sh.position.set(0, 2 + r * 0.8, -6.7); g.add(sh); for (let i = 0; i < 15; i++) { const j = cyl(0.16, 0.16, 0.45 + ((i * 7 + r) % 3) * 0.1, M([0xc4566b, 0xf2c14e, 0x4d8a6a, 0xe8d6b4][(i + r) % 4], { roughness: 0.3 }), 10); j.position.set(-4.4 + i * 0.63, 2.28 + r * 0.8, -6.7); g.add(j); } }
      const neon = plane(6, 1.2, new T.MeshBasicMaterial({ map: signTex('how are you feeling today?', '#2a1810', '#ffc98a', '600 40px "JetBrains Mono", monospace'), toneMapped: false })); neon.position.set(0, 4.45, -6.95); g.add(neon);
      const cbf = box(0.1, 4.3, 3.5, 0x5a3a2a); cbf.position.set(5.94, 2.5, -1); g.add(cbf);
      const cb = plane(3.2, 4, new T.MeshStandardMaterial({ map: chalk, roughness: 0.9 })); cb.position.set(5.88, 2.5, -1); cb.rotation.y = -Math.PI / 2; g.add(cb);
      const wf = box(0.1, 2.9, 3.5, frameM); wf.position.set(-5.96, 2.5, 1); g.add(wf);
      const wn = plane(3.2, 2.6, new T.MeshBasicMaterial({ color: 0xffc890, toneMapped: false })); wn.position.set(-5.9, 2.5, 1); wn.rotation.y = Math.PI / 2; g.add(wn);
      const wm = box(0.06, 2.6, 0.08, frameM); wm.position.set(-5.88, 2.5, 1); g.add(wm);
      [[-3, 2.2], [2.8, 2.8], [-0.8, -0.4]].forEach(([x, z]) => { const tp2 = cyl(0.7, 0.7, 0.06, M(0xf3ede4, { roughness: 0.4 }), 24); tp2.position.set(x, 0.95, z); g.add(tp2); const st2 = cyl(0.05, 0.05, 0.95, chrome, 8); st2.position.set(x, 0.47, z); g.add(st2); const cu = cyl(0.09, 0.07, 0.12, 0xffffff, 10); cu.position.set(x + 0.2, 1.04, z + 0.1); g.add(cu); [-1, 1].forEach(sd => { const se = cyl(0.3, 0.3, 0.08, M(0x6b4a3a), 16); se.position.set(x + sd * 1.1, 0.55, z); g.add(se); const sl = cyl(0.04, 0.04, 0.55, chrome, 6); sl.position.set(x + sd * 1.1, 0.27, z); g.add(sl); }); });
      [[-2.6, -1], [2.6, -1], [-2.6, 3.8], [2.6, 3.8]].forEach(([x, z]) => { const cord = cyl(0.012, 0.012, 1.3, M(0x222222), 4); cord.position.set(x, 4.35, z); g.add(cord); const sh2 = new T.Mesh(new T.SphereGeometry(0.3, 16, 10, 0, 6.2832, 0, 1.9), new T.MeshStandardMaterial({ color: 0x2a1810, emissive: 0xffb060, emissiveIntensity: 1.2, side: T.DoubleSide })); sh2.position.set(x, 3.6, z); g.add(sh2); iGlow(g, x, 3.45, z, 2.6, 2.6, 0xffb870, 0.55); });
      [[5.2, 5.5], [-5.2, -5.8], [5.2, -5.8]].forEach(([x, z]) => { const pt = cyl(0.35, 0.28, 0.6, 0x8a5a44); pt.position.set(x, 0.3, z); g.add(pt); const bb = mesh(blobG, M(0x4d6a34)); bb.scale.setScalar(0.75); bb.position.set(x, 1.1, z); g.add(bb); });
      R.tick = t => steam.forEach((sp, i) => { const ph = (t * 0.4 + i / 3) % 1; sp.position.set(-2.4 + Math.sin(t + i) * 0.1, 2.1 + ph * 1.2, -3.6); sp.scale.setScalar(0.3 + ph * 0.7); sp.material.opacity = 0.35 * (1 - ph); });
    }
    { // cyber cell
      const gridT = tex(256, 256, (g, w, h) => { g.fillStyle = '#0a101c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(70,216,234,.3)'; g.lineWidth = 2; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, 4, 4);
      const g = mkRoom(40, 14, 5, 16, M(0xffffff, { map: metalTex(0x2a3246, true, 6, 1), roughness: 0.5, metalness: 0.5 }), pmat(gridT, 0.35, { metalness: 0.5 }), M(0x0c1018));
      const R = interiors.pra = { g, ox: 40, p: [0.6, -297.9, 7.3], l: [1.8, -297.8, -4], hc: [0x7a9ac8, 0x141a28], lc: [0x46d8ea, 0x5fe39a], l1: [0, 3.6, 0], l2: [0, 3.2, -5], li: 170 };
      const fr = box(10.2, 3.5, 0.1, 0x10151f); fr.position.set(0, 2.3, -7.95); g.add(fr);
      [[-2.5, net], [2.5, diag]].forEach(([x, m]) => { const sc3 = plane(4.9, 3.3, new T.MeshBasicMaterial({ map: m, toneMapped: false })); sc3.position.set(x, 2.3, -7.88); g.add(sc3); });
      const hdr = plane(4.4, 0.85, new T.MeshBasicMaterial({ map: signTex('PRAHARI // OPS', '#0b1424', '#46d8ea', '700 56px Manrope, sans-serif'), toneMapped: false })); hdr.position.set(0, 4.5, -7.9); g.add(hdr);
      const scr = [net, diag, diag, net, net, diag];
      [1.5, -2.2].forEach((z, ri) => [-4, 0, 4].forEach((x, ci) => { const dk2 = box(2.6, 0.08, 1.1, M(0x1a2030, { metalness: 0.5, roughness: 0.4 })); dk2.position.set(x, 0.85, z); g.add(dk2); [-1.2, 1.2].forEach(lx => { const lg = box(0.08, 0.85, 1.0, 0x10151f); lg.position.set(x + lx, 0.42, z); g.add(lg); }); const mon = box(1.15, 0.68, 0.05, 0x10151f); mon.position.set(x, 1.4, z - 0.2); g.add(mon); const ms2 = plane(1.05, 0.58, new T.MeshBasicMaterial({ map: scr[ri * 3 + ci], toneMapped: false })); ms2.position.set(x, 1.4, z - 0.17); g.add(ms2); const ch = cyl(0.28, 0.28, 0.08, 0x1a1e28, 14); ch.position.set(x, 0.55, z + 1.1); g.add(ch); const chs = cyl(0.04, 0.04, 0.5, chrome, 6); chs.position.set(x, 0.27, z + 1.1); g.add(chs); const chb = box(0.5, 0.55, 0.07, 0x1a1e28); chb.position.set(x, 0.95, z + 1.4); g.add(chb); }));
      const ledC = [0x5fe39a, 0xff5a4a, 0x46d8ea].map(c => new T.MeshBasicMaterial({ color: c, toneMapped: false })), leds = [], ledG = new T.BoxGeometry(0.07, 0.07, 0.07);
      [-1, 1].forEach(sd => { for (let k = 0; k < 6; k++) { const z = -5.6 + k * 2.2; const rk = box(1.0, 3.4, 1.7, M(0x141922, { metalness: 0.7, roughness: 0.4 })); rk.position.set(sd * 6.3, 1.7, z); g.add(rk); for (let j = 0; j < 9; j++) { const led = new T.Mesh(ledG, ledC[(j + k) % 3]); led.position.set(sd * 5.78, 0.5 + j * 0.3, z + (((j * 5) % 7) - 3) * 0.2); g.add(led); leds.push(led); } } });
      const ico = new T.Mesh(new T.IcosahedronGeometry(1, 1), new T.MeshBasicMaterial({ color: 0x46d8ea, wireframe: true, toneMapped: false })); ico.position.set(0, 2.2, -1.2); g.add(ico);
      const oct = new T.Mesh(new T.OctahedronGeometry(0.55), new T.MeshBasicMaterial({ color: 0x5fe39a, wireframe: true, toneMapped: false })); oct.position.copy(ico.position); g.add(oct);
      const ring = new T.Mesh(new T.TorusGeometry(1.6, 0.015, 6, 64), new T.MeshBasicMaterial({ color: 0x46d8ea, toneMapped: false })); ring.position.copy(ico.position); ring.rotation.x = Math.PI / 2; g.add(ring);
      const pad2 = cyl(0.9, 1.1, 0.12, 0x10151f, 24); pad2.position.set(0, 0.06, -1.2); g.add(pad2);
      iGlow(g, 0, 2.2, -1.2, 5, 5, 0x46d8ea, 0.35);
      [-3, 3].forEach(x => { const st3 = box(0.25, 0.04, 14, new T.MeshBasicMaterial({ color: 0x9ff0ff, toneMapped: false })); st3.position.set(x, 4.95, 0); g.add(st3); });
      R.tick = t => { ico.rotation.y = t * 0.5; ico.rotation.x = t * 0.3; oct.rotation.y = -t * 0.8; ring.rotation.z = t * 0.6; ico.position.y = oct.position.y = ring.position.y = 2.2 + Math.sin(t * 1.2) * 0.12; if (Math.random() < 0.3) leds[(Math.random() * leds.length) | 0].visible = Math.random() < 0.6; };
    }
    { // beauty parlour
      const tiles = tex(256, 256, (g, w, h) => { for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? '#f6c4d3' : '#fff2f5'; g.fillRect(x * 64, y * 64, 64, 64); } }, 3, 4);
      const g = mkRoom(120, 14, 5, 16, M(0xf4b3c6), pmat(tiles, 0.3), M(0xfff0f3));
      const R = interiors.skin = { g, ox: 120, p: [0.2, -297.5, 7.6], l: [1.4, -298.3, -3], hc: [0xfff0f0, 0x8a5a6a], lc: [0xffd0dc, 0xfff0e0], l1: [-2, 3.8, 0], l2: [1, 3.8, -5], li: 110 };
      const gold = M(0xf2c14e, { metalness: 0.8, roughness: 0.25 }), white = M(0xfff7f8, { roughness: 0.4 }), plum = M(0x9c2f5c, { roughness: 0.5 });
      const put = (obj, x, y, z, par = g) => { obj.position.set(x, y, z); par.add(obj); return obj; };
      // a little person; seat = hip height
      const figure = (x, z, ry, shirt, hairC, sitting) => {
        const f = new T.Group(); f.position.set(x, 0, z); f.rotation.y = ry; g.add(f);
        const hip = sitting ? 0.7 : 0.85, hm = M(hairC, { roughness: 0.9 });
        put(cap(0.23, 0.4, M(shirt)), 0, hip + 0.42, 0, f);
        put(sph(0.2, skin), 0, hip + 1.02, 0, f);
        const hr = put(sph(0.23, hm), 0, hip + 1.1, -0.05, f); hr.scale.set(1.05, 0.9, 1);
        put(cap(0.15, 0.25, hm), 0, hip + 0.9, -0.14, f);
        [-1, 1].forEach(s => {
          if (sitting) { const th = put(cap(0.1, 0.35, M(0x4a5a80)), s * 0.13, hip, 0.25, f); th.rotation.x = Math.PI / 2; put(cap(0.09, 0.45, M(0x4a5a80)), s * 0.13, hip - 0.32, 0.5, f); }
          else put(cap(0.1, 0.62, M(0x4a3a58)), s * 0.12, 0.42, 0, f);
        });
        const arms = [-1, 1].map(s => { const piv = new T.Group(); piv.position.set(s * 0.29, hip + 0.64, 0); f.add(piv); put(cap(0.065, 0.45, skin), 0, -0.28, 0, piv); piv.rotation.x = sitting ? -0.5 : -1.15; return piv; });
        return { f, arms };
      };
      const chair = (x, z, ry) => { const c = new T.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); put(cyl(0.34, 0.4, 0.08, chrome, 18), 0, 0.04, 0, c); put(cyl(0.07, 0.07, 0.5, chrome, 8), 0, 0.3, 0, c); put(box(0.75, 0.16, 0.7, plum), 0, 0.6, 0, c); put(box(0.75, 0.9, 0.14, plum), 0, 1.1, -0.34, c); };

      // 1. skin-scan station with a live face map
      const scanT = tex(384, 480, (g2, w, h) => { g2.fillStyle = '#1c0c16'; g2.fillRect(0, 0, w, h); });
      const sx = scanT.image.getContext('2d');
      const pts = [[192, 96], [138, 122], [246, 122], [110, 190], [158, 182], [226, 182], [274, 190], [192, 218], [126, 256], [258, 256], [192, 262], [158, 304], [226, 304], [192, 338]];
      const links = [[0, 1], [0, 2], [1, 3], [2, 6], [1, 4], [2, 5], [4, 7], [5, 7], [3, 4], [5, 6], [3, 8], [6, 9], [4, 8], [5, 9], [8, 10], [9, 10], [7, 10], [8, 11], [9, 12], [10, 11], [10, 12], [11, 13], [12, 13]];
      const drawScan = t => {
        const k = (t % 5) / 5, y = 60 + (k < 0.5 ? k * 2 : 2 - k * 2) * 320;
        sx.fillStyle = '#1c0c16'; sx.fillRect(0, 0, 384, 480);
        sx.fillStyle = '#e7ab8c'; sx.beginPath(); sx.ellipse(192, 220, 108, 148, 0, 0, 7); sx.fill();
        sx.fillStyle = '#2a1a1c'; sx.beginPath(); sx.ellipse(192, 108, 112, 58, 0, Math.PI, 0); sx.fill(); [158, 226].forEach(x => { sx.beginPath(); sx.arc(x, 204, 8, 0, 7); sx.fill(); });
        sx.strokeStyle = '#b03a5c'; sx.lineWidth = 8; sx.beginPath(); sx.arc(192, 286, 36, 0.5, 2.64); sx.stroke();
        sx.strokeStyle = 'rgba(127,240,255,.65)'; sx.lineWidth = 2; links.forEach(([a, b]) => { sx.beginPath(); sx.moveTo(pts[a][0], pts[a][1]); sx.lineTo(pts[b][0], pts[b][1]); sx.stroke(); });
        pts.forEach(([x, py]) => { sx.fillStyle = Math.abs(py - y) < 34 ? '#ffffff' : '#7ff0ff'; sx.beginPath(); sx.arc(x, py, Math.abs(py - y) < 34 ? 7 : 4, 0, 7); sx.fill(); });
        sx.fillStyle = 'rgba(127,240,255,.22)'; sx.fillRect(40, y - 22, 304, 44); sx.fillStyle = '#7ff0ff'; sx.fillRect(40, y - 2, 304, 4);
        sx.strokeStyle = '#ff9fc0'; sx.lineWidth = 7; [[30, 30, 1, 1], [354, 30, -1, 1], [30, 400, 1, -1], [354, 400, -1, -1]].forEach(([x, py, dx, dy]) => { sx.beginPath(); sx.moveTo(x + dx * 44, py); sx.lineTo(x, py); sx.lineTo(x, py + dy * 44); sx.stroke(); });
        sx.fillStyle = '#fff'; sx.font = '600 26px "JetBrains Mono", monospace'; sx.textAlign = 'center'; sx.fillText('SCANNING ' + Math.min(100, Math.round(k * 112)) + '%', 192, 448);
        scanT.needsUpdate = true;
      };
      drawScan(0);
      put(box(2.7, 3.3, 0.12, gold), -1.4, 2.55, -4.2);
      put(plane(2.45, 3.06, new T.MeshBasicMaterial({ map: scanT, toneMapped: false })), -1.4, 2.55, -4.13);
      put(box(0.14, 1.0, 0.14, chrome), -1.4, 0.5, -4.2);
      const halo = put(new T.Mesh(new T.TorusGeometry(2.05, 0.05, 8, 64), new T.MeshBasicMaterial({ color: 0xfff2dc, toneMapped: false })), -1.4, 2.55, -4.25);
      iGlow(g, -1.4, 2.6, -4, 5.4, 5.4, 0xffb8d0, 0.3);
      chair(-1.4, -2.2, Math.PI); figure(-1.4, -2.2, Math.PI, 0xf2c14e, 0x2a1a14, true);

      // 2. facial: client on a bed with a mask and cucumber slices
      put(box(1.1, 0.5, 2.5, plum), -4.5, 0.45, 0.4);
      put(box(1.2, 0.18, 2.6, white), -4.5, 0.79, 0.4);
      const body = put(cap(0.27, 1.25, M(0xbfe3d8)), -4.5, 1.06, 0.65); body.rotation.x = Math.PI / 2;
      put(sph(0.23, skin), -4.5, 1.12, -0.55);
      const mask = put(sph(0.2, M(0x8fcf7a, { roughness: 0.9 })), -4.5, 1.2, -0.55); mask.scale.set(0.95, 0.75, 0.95);
      [-0.08, 0.08].forEach(dx => { put(cyl(0.065, 0.065, 0.03, 0xcdeea0, 14), -4.5 + dx, 1.36, -0.6); });
      put(cyl(0.16, 0.16, 0.16, white, 16), -4.5, 0.98, -0.85);
      const facialist = figure(-4.5, -1.35, 0, 0xfff7f8, 0x5a3424, false);

      // 3. hair: styling chair, stylist with a dryer, hood dryer and wash basin
      chair(-5, -4.6, 0.6); figure(-5, -4.6, 0.6, 0x8a5ad0, 0x7a3418, true);
      const stylist = figure(-4.1, -5.4, -0.9, 0x24101c, 0x14100f, false);
      put(cyl(0.09, 0.12, 0.34, M(0x2a2a30, { metalness: 0.6 }), 12), 0.29, 0.94, 0.55, stylist.f).rotation.x = Math.PI / 2;
      const hood = put(new T.Mesh(new T.SphereGeometry(0.48, 20, 12, 0, 6.2832, 0, 1.75), new T.MeshStandardMaterial({ color: 0xff7aa8, side: T.DoubleSide, roughness: 0.3, metalness: 0.3 })), -6.0, 1.95, -2.4);
      put(cyl(0.05, 0.05, 1.9, chrome, 8), -6.45, 0.95, -2.4); chair(-6.0, -2.4, Math.PI / 2); figure(-6.0, -2.4, Math.PI / 2, 0x2f9e9a, 0x2a1a14, true);
      put(cyl(0.42, 0.3, 0.28, white, 20), 4.6, 1.05, -5.2); put(cyl(0.1, 0.14, 0.9, chrome, 10), 4.6, 0.45, -5.2); chair(4.6, -4.4, 0);

      // 4. manicure table with two people and nail polish
      put(cyl(0.75, 0.75, 0.08, white, 28), 0.7, 0.98, 0.2); put(cyl(0.07, 0.07, 0.95, gold, 8), 0.7, 0.48, 0.2);
      [0xd8263e, 0xff7aa8, 0x8a5ad0, 0xff8a1f, 0x2f9e9a].forEach((c, i) => { put(cyl(0.055, 0.065, 0.16, M(c, { roughness: 0.15 }), 10), 0.36 + i * 0.17, 1.1, 0.05); put(cyl(0.028, 0.028, 0.1, 0x14100f, 8), 0.36 + i * 0.17, 1.23, 0.05); });
      chair(-0.35, 0.2, Math.PI / 2); figure(-0.35, 0.2, Math.PI / 2, 0xff8a6a, 0x14100f, true);
      chair(1.75, 0.2, -Math.PI / 2); const manicurist = figure(1.75, 0.2, -Math.PI / 2, 0xfff7f8, 0x3a2418, true);

      // makeup counters with bulb mirrors, shelves, towels and signs
      const bulbM = new T.MeshBasicMaterial({ color: 0xfff0c8, toneMapped: false });
      [-4.9, 1.9].forEach(x => {
        put(box(2.2, 0.1, 0.7, white), x, 1.1, -7.55); put(box(2.0, 1.05, 0.6, plum), x, 0.52, -7.58);
        put(box(1.7, 2.1, 0.06, gold), x, 2.55, -7.93); put(plane(1.5, 1.9, M(0xdcefff, { metalness: 0.9, roughness: 0.06 })), x, 2.55, -7.89);
        for (let i = 0; i < 6; i++) [-0.92, 0.92].forEach(dx => put(new T.Mesh(new T.SphereGeometry(0.07, 10, 8), bulbM), x + dx, 1.7 + i * 0.34, -7.86));
        for (let i = 0; i < 6; i++) put(cyl(0.07, 0.07, 0.2 + (i % 3) * 0.08, M([0xd8263e, 0xf2c14e, 0x8a5ad0, 0xff7aa8][i % 4], { roughness: 0.2 }), 10), x - 0.75 + i * 0.3, 1.28, -7.45);
      });
      for (let row = 0; row < 3; row++) { put(box(2.8, 0.07, 0.4, gold), 5.2, 1.5 + row * 0.8, -7.75); for (let i = 0; i < 9; i++) put(cyl(0.1, 0.1, 0.3 + ((i + row) % 3) * 0.09, M([0xff7aa8, 0xfff7f8, 0x9fd8cf, 0xf2c14e][(i + row) % 4], { roughness: 0.25 }), 12), 4.0 + i * 0.3, 1.73 + row * 0.8, -7.75); }
      for (let i = 0; i < 6; i++) { const tw = put(cyl(0.13, 0.13, 0.6, M(i % 2 ? 0xfff7f8 : 0xff9fc0), 14), -6.7, 0.9 + Math.floor(i / 3) * 0.26, 1.6 + (i % 3) * 0.28); tw.rotation.z = Math.PI / 2; }
      put(box(0.7, 0.75, 1.1, white), -6.7, 0.38, 1.88);
      put(plane(4.2, 0.84, new T.MeshBasicMaterial({ map: signTex('glow studio', '#a8285a', '#fff0f4', 'italic 400 72px "DM Serif Display", serif'), toneMapped: false })), -1.4, 4.55, -7.9);
      [[-3.5, -1], [1.5, -1], [-3.5, 3.8], [1.5, 3.8]].forEach(([x, z]) => { put(cyl(0.012, 0.012, 0.8, M(0x6e2342), 4), x, 4.6, z); put(sph(0.2, glow), x, 4.1, z); iGlow(g, x, 4.1, z, 2, 2, 0xffd8c0, 0.45); });

      let fc = 0;
      R.tick = t => {
        if (fc++ % 2 === 0) drawScan(t);
        halo.scale.setScalar(1 + Math.sin(t * 2) * 0.02);
        facialist.arms.forEach((a, i) => { a.rotation.x = -1.2 + Math.sin(t * 2.4 + i * Math.PI) * 0.18; a.rotation.z = Math.cos(t * 2.4 + i * Math.PI) * 0.18; });
        stylist.arms[1].rotation.x = -1.5 + Math.sin(t * 5) * 0.2; stylist.arms[0].rotation.x = -1.3 + Math.sin(t * 2) * 0.12;
        manicurist.arms[1].rotation.x = -1.1 + Math.sin(t * 6) * 0.07;
        hood.position.y = 1.95 + Math.sin(t * 1.5) * 0.015;
      };
    }
    { // library
      const shelfT = shelf.clone(); shelfT.needsUpdate = true; shelfT.wrapS = shelfT.wrapT = T.RepeatWrapping; shelfT.repeat.set(3, 1.4);
      const g = mkRoom(80, 14, 6.5, 16, pmat(woodTex(0x4a2c1a, 4, 2)), pmat(woodTex(0x7a4a2c, 5, 6), 0.5), M(0x2a1a12));
      const R = interiors.study = { g, ox: 80, p: [0.6, -297.7, 7.6], l: [1.8, -297.5, -4], hc: [0xffe0c0, 0x4a3020], lc: [0xffc888, 0xffd8a0], l1: [0, 4.2, 0.5], l2: [0, 3.6, -4.5], li: 170 };
      [-1, 1].forEach(sd => { const sp = plane(15.5, 5.8, pmat(shelfT, 0.8)); sp.position.set(sd * 6.96, 3.0, 0); sp.rotation.y = -sd * Math.PI / 2; g.add(sp); });
      const tt = box(8, 0.14, 1.8, M(0xffffff, { map: woodTex(0x7a4e36, 2, 1), roughness: 0.5 })); tt.position.set(0, 0.95, -0.5); g.add(tt);
      [[-3.7, -1.2], [3.7, -1.2], [-3.7, 0.2], [3.7, 0.2]].forEach(([x, z]) => { const lg = box(0.18, 0.9, 0.18, 0x3a2418); lg.position.set(x, 0.45, z); g.add(lg); });
      [-3, 0, 3].forEach(x => { [-1.5, 0.5].forEach((z, zi) => { const se = box(0.6, 0.08, 0.6, 0x3a2418); se.position.set(x, 0.55, z + (zi ? 1.0 : -0.9) + 0.4); g.add(se); const bk = box(0.6, 0.7, 0.06, 0x3a2418); bk.position.set(x, 0.95, z + (zi ? 1.3 : -1.2) + 0.4); g.add(bk); }); });
      [-3, 0, 3].forEach(x => { const lb = cyl(0.12, 0.15, 0.08, M(0x2a2a2e, { metalness: 0.7 }), 10); lb.position.set(x, 1.05, -0.5); g.add(lb); const ls = cyl(0.02, 0.02, 0.4, chrome, 6); ls.position.set(x, 1.25, -0.5); g.add(ls); const sh2 = new T.Mesh(new T.SphereGeometry(0.22, 16, 8, 0, 6.2832, 0, 1.57), new T.MeshStandardMaterial({ color: 0x2f6a48, emissive: 0x2a5a3a, emissiveIntensity: 0.8, side: T.DoubleSide })); sh2.position.set(x, 1.5, -0.5); g.add(sh2); iGlow(g, x, 1.4, -0.5, 2.4, 2.4, 0xffd8a0, 0.8); [0, 0.12].forEach((y, i) => { const b2 = box(0.5, 0.08, 0.36, M([0x8a2b2b, 0x2f4a6a][i])); b2.position.set(x + 1.1, 1.06 + y, -0.3); b2.rotation.y = i * 0.4; g.add(b2); }); });
      const moon = tex(256, 320, (g2, w, h) => { const gr = g2.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#141a44'); gr.addColorStop(1, '#4a5a9a'); g2.fillStyle = gr; g2.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g2.fillStyle = 'rgba(255,255,255,' + (0.3 + Math.random() * 0.6) + ')'; g2.fillRect(Math.random() * w, Math.random() * h * 0.7, 2, 2); } g2.fillStyle = '#f4f0e0'; g2.beginPath(); g2.arc(w * 0.68, h * 0.28, 24, 0, 7); g2.fill(); });
      const wnd = plane(4, 5, new T.MeshBasicMaterial({ map: moon, toneMapped: false })); wnd.position.set(0, 3.2, -7.9); g.add(wnd);
      [[0, 5.75, 4.4, 0.4], [0, 0.65, 4.4, 0.4]].forEach(([x, y, w, h]) => { const f = box(w, h, 0.2, stoneM); f.position.set(x, y, -7.88); g.add(f); });
      [-2.1, 2.1, 0].forEach(x => { const f = box(x === 0 ? 0.1 : 0.4, 5.4, 0.2, stoneM); f.position.set(x, 3.2, -7.88); g.add(f); });
      iGlow(g, 0, 3.4, -7.4, 8, 8, 0x6a7ac8, 0.3);
      const fb = [0, 1, 2, 3, 4].map(i => { const b3 = box(0.5, 0.09, 0.36, M([0x8a2b2b, 0x2f4a6a, 0xc9a24a, 0x3e5a3a, 0x6a3a5a][i])); b3.position.set(-3 + i * 1.5, 3.4, -2.6 - (i % 2)); g.add(b3); return b3; });
      const DN2 = 140, dp2 = new Float32Array(DN2 * 3); for (let i = 0; i < DN2; i++) dp2.set([(rnd() - 0.5) * 12, 0.5 + rnd() * 5.5, (rnd() - 0.5) * 14], i * 3);
      const dg2 = new T.BufferGeometry(); dg2.setAttribute('position', new T.BufferAttribute(dp2, 3));
      const dust2 = new T.Points(dg2, new T.PointsMaterial({ color: 0xffe2b0, size: 0.06, transparent: true, opacity: 0.7, depthWrite: false })); g.add(dust2);
      R.tick = t => { fb.forEach((b3, i) => { b3.position.y = 3.4 + Math.sin(t * 0.8 + i * 1.3) * 0.25; b3.rotation.y = t * 0.4 + i; b3.rotation.z = Math.sin(t * 0.6 + i) * 0.3; }); dust2.position.y = Math.sin(t * 0.3) * 0.2; dust2.rotation.y = t * 0.02; };
    }

    const mixC = (key, w, out) => out.copy(pal.sunset[key]).lerp(pal.cyber[key], w.cy).lerp(pal.library[key], w.lb).lerp(pal.storm[key], w.s).lerp(pal.clear[key], w.c);
    const white = new T.Color(0xeef0ff);
    const camPos = new T.Vector3(), camLook = new T.Vector3(), tPos = new T.Vector3(), tLook = new T.Vector3();
    const vPos = roadPt(tH - 3).add(perp(tH).multiplyScalar(-6)).setY(5.4);
    const vLook = house.localToWorld(new T.Vector3(0, 3.8, 6));
    const clock = new T.Clock(), BE = this.BEATS;
    let P = this.scrollP(), prevRT = P * L, flash = 0, first = true, ftAcc = 0, ftN = 0, frame = 0, spdS = 0, prevSp = 0, accS = 0, idleT = 0, wv = 0, nextFlick = 4, flickEnd = 0;

    const loop = () => {
      if (this.dead) return;
      this.raf = requestAnimationFrame(loop);
      const rawDt = clock.getDelta(), dt = Math.min(rawDt, 0.05), time = clock.elapsedTime;
      frame++;
      ftAcc += rawDt; ftN++;
      if (ftN === 90) { const avg = ftAcc / ftN; if (avg > 0.024 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.25); r.setPixelRatio(dpr); } ftAcc = 0; ftN = 0; }
      const open = this.state.open, ins = this.inside;
      if (open && frame % 2) return; // half-rate while a project is open; scroll is locked
      const props = this.props || {};
      if (props.autoRide && !open) {
        const max = this.maxScroll();
        if (this.autoY == null || Math.abs(scrollY - this.autoY) > 6) this.autoY = scrollY;
        if (this.autoY < max) { this.autoY = Math.min(max, this.autoY + max / 70 * dt); window.scrollTo(0, this.autoY); }
      }
      const target = this.scrollP();
      P += (target - P) * (1 - Math.exp(-dt * 3));
      if (Math.abs(target - P) < 1e-4) P = target;

      const rT = Math.min(P, 0.95) * L;
      const speed = (rT - prevRT) / Math.max(dt, 1e-3); prevRT = rT;
      const spd = Math.min(1, Math.abs(speed) / 26); spdS += (spd - spdS) * (1 - Math.exp(-dt * 4));
      const acc = (speed - prevSp) / Math.max(dt, 1e-3); prevSp = speed; accS += (Math.max(-1, Math.min(1, acc / 80)) - accS) * (1 - Math.exp(-dt * 6));
      const rp = roadPt(rT);
      rider.position.copy(rp); rider.position.y = 0.04 + Math.sin(time * 22) * 0.015 * Math.min(1, Math.abs(speed) / 10) + Math.abs(Math.sin(time * 9)) * 0.02 * spdS;
      rider.rotation.order = 'YXZ'; rider.rotation.y = heading(rT); rider.rotation.x = -accS * 0.05;
      const curv = dcx(rT + 1) - dcx(rT);
      rider.rotation.z = -Math.max(-0.3, Math.min(0.3, curv * 260)) * Math.min(1, Math.abs(speed) / 15);
      sc.wheels.forEach(w => w.rotation.x -= speed * dt / 0.34);

      const intro = 1 - ss(0, 0.06, P);
      const boot = 1 - ss(0.2, 4.2, time); tPos.copy(roadPt(rT - 11)).setY(5.0 + intro * 5 + boot * 16); tPos.z += intro * 8 + boot * 26; tPos.x += boot * 14;
      tLook.copy(roadPt(rT + 10)).setY(1.6 + intro * 5 + boot * 4);
      const b = ss(0.87, 0.97, P);
      tPos.lerp(vPos, b); tLook.lerp(vLook, b);
      if (ins) { if (this.justCut) this.cutAt = time; const R = interiors[this.insideKey], it = time - (this.cutAt || time); tPos.set(R.ox + R.p[0] + Math.sin(time * 0.35) * 0.35, R.p[1] + Math.sin(time * 0.5) * 0.05, R.p[2] - Math.min(1.6, it * 0.5)); tLook.set(R.ox + R.l[0], R.l[1], R.l[2]); } else if (open) { const bg = open === 'skin' ? spa : open === 'mood' ? cafe : open === 'pra' ? cyb : lib; tPos.copy(bg.localToWorld(pushA.set(0, 3.2, 15))); tLook.copy(bg.localToWorld(pushB.set(0, 3.4, 2))); }
      if (first || this.justCut) { camPos.copy(tPos); camLook.copy(tLook); first = false; this.justCut = false; }
      const k = 1 - Math.exp(-dt * (open ? 3.2 : 5 - 3.4 * boot)); camPos.lerp(tPos, k); camLook.lerp(tLook, k);
      cam.position.copy(camPos); cam.lookAt(camLook);
      if (!open && !ins && !reduce) { cam.rotateZ(-Math.max(-0.3, Math.min(0.3, curv * 260)) * 0.14 * spdS + Math.sin(time * 1.3) * 0.012 * spdS); cam.position.y += Math.sin(time * 17) * 0.025 * spdS; }
      cam.fov += ((ins ? 56 : open ? 40 : 52 + 9 * spdS) - cam.fov) * (1 - Math.exp(-dt * 4)); cam.updateProjectionMatrix();

      // atmosphere weights
      const w = {
        cy: ss(0.28, 0.325, P) * (1 - ss(0.365, 0.40, P)),
        lb: ss(0.39, 0.42, P) * (1 - ss(0.465, 0.51, P)),
        s: ss(0.49, 0.60, P) * (1 - ss(0.775, 0.85, P)),
        c: ss(0.80, 0.90, P)
      };
      const s = w.s, storm2 = s * ss(0.55, 0.68, P);
      if (!reduce && storm2 > 0.4 && Math.random() < dt * 0.5 * storm2) { flash = 1; this.thunder(0.4 + Math.random() * 1.2, 0.5 + 0.5 * storm2); }
      flash *= Math.exp(-dt * 7);
      if (frame % 4 === 0) this.audioTick(P, null, open);
      { const rs = 0, hx = vLook.x - vPos.x, hz = vLook.z - vPos.z, hl = Math.hypot(hx, hz) || 1, ca = Math.cos(-0.55), sa = Math.sin(-0.55); const dx = (hx * ca + hz * sa) / hl, dz = (-hx * sa + hz * ca) / hl; sunDir.set(-0.12 * (1 - rs) + dx * rs, 0.1 + 0.2 * rs, -(1 - rs) + dz * rs).normalize(); }
      const U = skyMat.uniforms;
      mixC('top', w, U.top.value).lerp(white, flash * 0.5);
      mixC('hor', w, U.hor.value).lerp(white, flash * 0.6);
      mixC('bot', w, U.bot.value);
      mixC('glow', w, U.sunCol.value); U.uSun.value = 1 - Math.max(s, w.cy * 0.7);
      mixC('fog', w, scene.fog.color).lerp(white, flash * 0.3);
      scene.fog.density = 0.0026 + 0.0012 * w.cy + 0.0055 * s - 0.0006 * w.c;
      mixC('hs', w, hemi.color); mixC('hg', w, hemi.groundColor);
      hemi.intensity = 0.6 + flash * 2.5;
      mixC('sun', w, sunL.color); sunL.intensity = 2.6 * (1 - 0.55 * w.cy - 0.2 * w.lb - 0.85 * s);
      mixC('cloud', w, cloudMats[0].color); cloudMats[1].color.copy(cloudMats[0].color); cloudMats[2].color.copy(cloudMats[0].color);
      const so = ss(0.47, 0.6, P) * (1 - ss(0.78, 0.86, P)); stormMats.forEach(m => m.opacity = so);
      const wet = Math.max(s, ss(0.55, 0.65, P) * (1 - ss(0.8, 0.88, P)));
      roadMat.color.copy(dryCol).lerp(wetCol, wet); roadMat.roughness = 0.85 - 0.6 * wet; roadMat.metalness = 0.35 * wet;
      let ek = 'sunset', ev = 0.5; for (const [kk, vv] of [['cyber', w.cy], ['library', w.lb], ['storm', s], ['clear', w.c]]) if (vv > ev) { ek = kk; ev = vv; }
      if (ek !== envKey) { envKey = ek; scene.environment = envs[ek]; }
      r.toneMappingExposure = 1.0 - 0.1 * w.cy - 0.15 * s + flash * 0.3;
      sky.position.copy(cam.position);
      const focus = b > 0.01 ? pv.copy(rp).lerp(house.position, b) : rp;
      sunL.target.position.copy(focus); sunL.position.copy(focus).addScaledVector(sunDir, 160);

      rmat.uniforms.uOp.value = (0.15 + 0.85 * ss(0.53, 0.68, P)) * s * 0.75 * (props.rainIntensity ?? 0.8) * (reduce ? 0.5 : 1);
      rain.visible = rmat.uniforms.uOp.value > 0.01;
      if (rain.visible) { rmat.uniforms.uTime.value = reduce ? time * 0.5 : time; rain.position.set(cam.position.x, 0, cam.position.z - 10); }

      const nf = Math.max(0.22 * (1 - w.c), w.cy, w.lb * 0.75, s * 0.7), dk = Math.max(w.cy, w.lb * 0.6, s * 0.8);
      if (time > nextFlick) { flickEnd = time + 0.4; nextFlick = time + 5 + Math.random() * 8; }
      const fl = (dk > 0.25 && time < flickEnd) ? (Math.sin(time * 90) > 0 ? 1 : 0.2) : 1;
      head.intensity = 320 * dk * fl; beamM.opacity = 0.15 * nf * fl;
      glows.forEach(g => g.s.material.opacity = g.o * Math.min(1, nf * 1.6)); riderGlow.material.opacity *= fl;
      glassM.emissiveIntensity = 0.4 + 1.1 * nf; cafeGlass.emissiveIntensity = 0.7 + 0.9 * nf; shelfGlass.emissiveIntensity = 0.7 + 0.8 * nf; glow.emissiveIntensity = 1.4 + 1.6 * nf;
      starM.opacity = Math.min(1, Math.max(w.cy, w.lb * 0.6) * 1.3) * (1 - s); stars.visible = starM.opacity > 0.01; stars.position.copy(cam.position);
      const ffo = Math.max(w.cy, w.lb * 0.8) * (1 - s); ff.visible = ffo > 0.02;
      if (ff.visible) { ffM.uniforms.uOp.value = ffo; ffM.uniforms.uTime.value = time; ffM.uniforms.uPx.value = dpr; ff.position.copy(rp); ff.rotation.y = heading(rT); }
      splash.visible = false;
      if (splash.visible) { spM.uniforms.uOp.value = rmat.uniforms.uOp.value * 0.8; spM.uniforms.uTime.value = time; spM.uniforms.uPx.value = dpr; splash.position.copy(rp); splash.rotation.y = heading(rT); }
      if (this.markRef.current) this.markRef.current.style.left = (P * 100).toFixed(2) + '%';
      if (!open && spdS > 0.05) { puffAcc += dt * (8 + 28 * spdS); while (puffAcc > 1) { puffAcc -= 1; spawnPuff(wet > 0.4); } }
      puffs.forEach(p => { if (!p.on) return; p.life += dt / p.dur; if (p.life >= 1) { p.on = false; p.s.visible = false; return; } p.s.position.addScaledVector(p.v, dt); p.s.scale.setScalar(p.s0 + p.life * p.grow); p.s.material.opacity = p.a * (1 - p.life); });

      sunGlow.position.copy(cam.position).addScaledVector(sunDir, 850); sunCore.position.copy(sunGlow.position);
      const sunV = 0;
      sunGlow.material.opacity = 0.5 * sunV; sunCore.material.opacity = 0.85 * sunV;
      idleT = spdS < 0.04 ? idleT + dt : 0; const idleW = ss(0.8, 1.6, idleT) * (open ? 0 : 1);
      wv += (idleW - wv) * (1 - Math.exp(-dt * 4));
      rg.userData.arm.rotation.x = wv * (1.35 + Math.sin(time * 9) * 0.15); rg.userData.arm.rotation.z = wv * Math.sin(time * 9) * 0.3;
      let lk = 0; [[Z.garage, -0.7], [Z.skin, 0.7], [Z.mood, -0.7], [Z.pra, 0.7], [Z.study, -0.7]].forEach(([zz, vv]) => { lk += vv * (1 - ss(0.012, 0.05, Math.abs(P - zz))); });
      rg.userData.hg.rotation.y += (lk + Math.sin(time * 0.7) * 0.6 * wv - rg.userData.hg.rotation.y) * (1 - Math.exp(-dt * 5));
      if (idleT > 0.5 && !open && Math.random() < dt * 4) spawnPuff(wet > 0.4);
      const po = 0; petals.visible = po > 0.01 && !ins;
      if (petals.visible) { petM.uniforms.uOp.value = po * 0.95; petM.uniforms.uTime.value = time; petM.uniforms.uPx.value = dpr; petals.position.copy(cam.position); petals.rotation.y = Math.atan2(-(camLook.x - camPos.x), -(camLook.z - camPos.z)); }
      if (ins) {
        const R = interiors[this.insideKey];
        if (lightsKey !== this.insideKey) { lightsKey = this.insideKey; iL1.color.setHex(R.lc[0]); iL2.color.setHex(R.lc[1]); iL1.position.set(R.ox + R.l1[0], -300 + R.l1[1], R.l1[2]); iL2.position.set(R.ox + R.l2[0], -300 + R.l2[1], R.l2[2]); iL1.intensity = iL2.intensity = R.li; }
        R.tick(time); sunL.intensity = 0; hemi.color.setHex(R.hc[0]); hemi.groundColor.setHex(R.hc[1]); hemi.intensity = 0.6; r.toneMappingExposure = 1.15; scene.environment = null;
      } else { if (lightsKey) { lightsKey = null; iL1.intensity = iL2.intensity = 0; } scene.environment = envs[envKey]; }

      // per-destination ambient animation (only near each stop)
      if (Math.abs(P - Z.mood) < 0.08) bulbs.forEach((l, i) => l.scale.setScalar(0.9 + 0.15 * Math.sin(time * 2 + i)));
      if (Math.abs(P - Z.pra) < 0.08 && !reduce) {
        stream.offset.y = (stream.offset.y - dt * 0.12) % 1;
        scans.forEach((sb, i) => sb.position.y = 3.2 + Math.sin(time * 1.3 + i * 1.7) * 0.82);
        beaconM.color.setScalar(0).setRGB(0.3 + 0.7 * (Math.sin(time * 4) > 0.6 ? 1 : 0), 0.1, 0.1);
      }
      if (Math.abs(P - Z.study) < 0.08 && !reduce) { dust.position.y = Math.sin(time * 0.35) * 0.25; dust.rotation.y = Math.sin(time * 0.1) * 0.05; }
      const beat = this.state.beat;
      beatSigns.forEach(({ i, m }) => { const on = beat === i; m.color.setScalar(on ? (reduce || Math.random() > 0.08 ? 1 : 0.35) : 0.4); });

      porch.intensity = 20 * b;
      const dc = Math.max(0, Math.min(6, Math.round(props.dogCount ?? 4))), meet = ss(0.9, 0.975, P);
      dogs.forEach((d, i) => {
        d.g.visible = i < dc; if (!d.g.visible) return;
        const sp = 0.9 + (i % 3) * 0.05, a = time * sp + i * 0.55, rx = 5.6 - (i % 2) * 0.6, rz = 2.3;
        const cxp = Math.cos(a) * rx, czp = 6.4 + Math.sin(a) * rz, gx = -3.4 + i * 1.35, gz = 9.0 + (i % 2) * 0.7;
        d.g.position.set(cxp + (gx - cxp) * meet, Math.abs(Math.sin(time * (13 + 5 * meet) + i)) * (0.14 + 0.3 * meet), czp + (gz - czp) * meet);
        const yawC = Math.atan2(-(Math.cos(a) * rz), -Math.sin(a) * rx); let dyw = -Math.PI / 2 - yawC; dyw = Math.atan2(Math.sin(dyw), Math.cos(dyw)); d.g.rotation.y = yawC + dyw * meet;
        d.legs.forEach((l, j) => l.rotation.z = Math.sin(time * 13 + i + (j < 2 ? 0 : Math.PI) + (j % 2) * 0.4) * 0.7);
        d.tail.rotation.x = Math.sin(time * (18 + 14 * meet) + i) * (0.6 + 0.3 * meet);
      });
      me.pivot.rotation.z = 2.6 + Math.sin(time * 6) * 0.35;

      if (this.barRef.current) this.barRef.current.style.transform = 'scaleX(' + P.toFixed(4) + ')';
      const { a, bt } = this.stopAt(P);
      if (a !== this.state.active || bt !== this.state.beat || !this.state.ready) this.setState({ active: a, beat: bt, ready: true });
      r.render(scene, cam);
    };
    loop();
  }

  renderVals() {
    const C = this.C, Z = this.Z, a = this.state.active, beat = this.state.beat, v = {};
    for (let i = 0; i <= 7; i++) { const on = a === i; v['o' + i] = on ? 1 : 0; v['y' + i] = on ? 0 : 24; v['pe' + i] = on ? 'auto' : 'none'; }
    if (this.state.open) for (const i of [2, 3, 4, 7]) { v['o' + i] = 0; v['pe' + i] = 'none'; }
    const ph = (t, hint) => ({ text: t || 'To add — ' + hint, filled: !!t, missing: !t });
    const lk = u => ({ url: u || '', has: !!u, none: !u });
    const typed = k => { const w = C.projects[k].what, n = this.state.open === k ? Math.min(this.state.tw, w.length) : w.length; return { whatA: w.slice(0, n), whatB: w.slice(n) }; };
    const proj = k => { const p = C.projects[k]; return { ...p,
      problemF: ph(p.problem, 'the problem this solves, in your own words.'),
      howF: ph(p.how, 'how it works under the hood (only what the code actually does).'),
      contribF: ph(p.contribution, 'what you personally designed or built.'),
      ...typed(k), repoL: lk(p.repo), demoL: lk(p.demo),
      featureRows: p.features.map((f, i) => ({ f, n: String(i + 1).padStart(2, '0') })),
      techRows: p.tech.map((t, i) => ({ t, n: String(i + 1).padStart(2, '0') })),
      techLine: p.tech.join(' · ') }; };
    const stories = [], chals = [];
    C.storm.forEach((b, i) => {
      const on = a === 5 && beat === i, o = on ? 1 : 0, y = on ? 0 : 14;
      if (b.challenge == null) { stories.push({ text: b.text, label: b.label, o, y }); return; }
      const ch = C.challenges[b.challenge];
      chals.push({ project: ch.project, idx: b.challenge + 1, o, y, pe: on ? 'auto' : 'none', rows: [
        ['The challenge', ch.challenge, 'what broke, or where you got stuck.'],
        ['Why it was hard', ch.why, 'why it took longer than expected.'],
        ['What I tried', ch.tried, 'what you changed, tested or rebuilt.'],
        ['What I learned', ch.learned, 'the lesson you kept.']
      ].map(([label, t, h]) => ({ label, ...ph(t, h) })) });
    });
    const open = this.state.open;
    const closeOverlay = () => this.close();
    const continueTo = p => () => { this.close(); setTimeout(() => this.goTo(p), 30); };
    return {
      ...v,
      loading: !this.state.ready,
      sndIdle: !this.state.audioStarted, sndLive: this.state.audioStarted, sndOn: this.state.audioOn, sndOff: !this.state.audioOn,
      sndLabel: this.state.audioOn ? 'Mute ambient sound' : 'Unmute ambient sound', vol: this.state.vol,
      startSound: () => this.startSound(), toggleSound: () => this.toggleSound(), setVol: e => this.setVol(parseFloat(e.target.value)),
      mountRef: this.mountRef, barRef: this.barRef, markRef: this.markRef, homeOn: a === 6 ? "1" : "0",
      sk: proj('skin'), isSkin: open === 'skin' && this.state.show, openSkin: () => this.open('skin'), goSkin: () => this.goTo(Z.skin), continueMood: continueTo(Z.mood),
      mm: proj('mood'), pr: proj('pra'), st: proj('study'),
      isMood: open === 'mood' && this.state.show, isPra: open === 'pra' && this.state.show, isStudy: open === 'study' && this.state.show, dip: this.state.dip || 0, grainRef: this.grainRef,
      openMood: () => this.open('mood'), openPra: () => this.open('pra'), openStudy: () => this.open('study'),
      closeOverlay, closeBackdrop: e => { if (e.target === e.currentTarget) this.close(); },
      continuePra: continueTo(Z.pra), continueStudy: continueTo(Z.study), continueStorm: continueTo(this.BEATS[0] + 0.01),
      stories, chals,
      nextBeat: () => { const nx = this.BEATS.find(p => p > this.scrollP() + 0.004); this.goTo(nx != null ? nx + 0.008 : Z.home); },
      photo: C.about.photo, aboutParas: C.about.paragraphs, offClock: ph(C.about.offClock, 'one line about you outside code (what you do when you’re not building).'),
      linkedin: lk(C.contact.linkedin), github: lk(C.contact.github), resume: lk(C.contact.resume),
      goGarage: () => this.goTo(Z.garage), goPra: () => this.goTo(Z.pra), goStudy: () => this.goTo(Z.study), goMood: () => this.goTo(Z.mood),
      goStorm: () => this.goTo(this.BEATS[0] + 0.01), goHome: () => this.goTo(1), goStart: () => this.goTo(0)
    };
  }

  render() {
    const v: any = this.renderVals();
    return (
      <div style={S('position:relative;height:1800vh;font-family:Manrope, system-ui, sans-serif;color:#fff6ee')}>
        <div ref={v.mountRef} style={S('position:fixed;inset:0;background:linear-gradient(#5d4c9e,#ff9472 62%,#ffc79a)')} />
        <div style={S('position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,10,40,.35) 100%)')} />
        <div ref={v.grainRef} style={S('position:fixed;inset:0;pointer-events:none;opacity:.08;mix-blend-mode:overlay')} />
        <div style={S(`position:fixed;inset:0;z-index:40;background:#000;pointer-events:none;opacity:${v.dip};transition:opacity .45s ease`)} />
        {this.state.noGL && <div role="status" style={S("position:fixed;left:0;right:0;top:84px;text-align:center;padding:0 24px;pointer-events:none;font-family:'JetBrains Mono', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase")}>3D scene unavailable on this device. Scroll for the tour.</div>}
        {v.loading && <div style={S('position:fixed;inset:0;display:flex;align-items:center;justify-content:center;font-family:\'JetBrains Mono\', monospace;font-size:13px;letter-spacing:.16em;text-transform:uppercase')}>Warming up the engine…</div>}
        <header inert={!!this.state.open} style={S('position:fixed;top:0;left:0;right:0;z-index:10;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:20px 28px;text-shadow:0 1px 10px rgba(40,10,40,.35)')}>
          <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600')}>Hrishita — Portfolio</div>
          <nav style={S('display:flex;gap:8px;flex-wrap:wrap')}>
            <Hov onClick={v.goGarage} s={'font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(30,16,40,.45);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:8px 13px;cursor:pointer'} h={'background:rgba(255,255,255,.2)'}>Garage</Hov>
            <Hov onClick={v.goSkin} s={'font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(30,16,40,.45);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:8px 13px;cursor:pointer'} h={'background:rgba(255,255,255,.2)'}>Projects</Hov>
            <Hov onClick={v.goStorm} s={'font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(30,16,40,.45);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:8px 13px;cursor:pointer'} h={'background:rgba(255,255,255,.2)'}>Storm</Hov>
            <Hov onClick={v.goHome} s={'font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:rgba(30,16,40,.45);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:8px 13px;cursor:pointer'} h={'background:rgba(255,255,255,.2)'}>Home</Hov>
          </nav>
        </header>
        <div style={S(`position:fixed;left:0;right:0;top:22vh;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:0 24px;opacity:${v.o0};transform:translateY(${v.y0}px);transition:opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1);pointer-events:none;text-shadow:0 2px 24px rgba(60,20,50,.35)`)}>
          <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:12px;letter-spacing:.24em;text-transform:uppercase;animation:riseBlur 1.2s ease .1s both')}>A portfolio, on two wheels</div>
          <h1 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:clamp(64px, 11vw, 148px);line-height:.92;letter-spacing:-.01em')}>
            <span style={S('display:inline-block;animation:riseBlur 1.5s cubic-bezier(.2,.7,.2,1) .35s both')}>Hrishita</span>
            {' '}
            <span style={S('display:inline-block;animation:riseBlur 1.5s cubic-bezier(.2,.7,.2,1) .6s both')}>Joshi</span>
          </h1>
          <p style={S('margin:0;font-size:17px;max-width:34ch;text-wrap:pretty;color:#fff3ea;animation:riseBlur 1.4s ease 1.1s both')}>Scroll to ride. A garage, a parlour, a café, a cyber cell, a library — and home, after the storm.</p>
        </div>
        <div style={S(`position:fixed;left:0;right:0;bottom:56px;display:flex;justify-content:center;opacity:${v.o0};transition:opacity .6s ease;pointer-events:none;font-family:'JetBrains Mono', monospace;font-size:11px;letter-spacing:.2em;text-transform:uppercase`)}>↓ Scroll to start</div>
        <section inert={v.pe1 === 'none'} data-screen-label="Garage — Skills" style={S(`position:fixed;right:max(16px, 4vw);top:50%;width:min(400px, calc(100vw - 32px));max-height:76vh;overflow:auto;box-sizing:border-box;padding:28px;border-radius:18px;background:rgba(24,16,34,.86);border:1px solid rgba(255,255,255,.14);opacity:${v.o1};transform:translateY(calc(-50% + ${v.y1}px));pointer-events:${v.pe1};transition:opacity .5s ease, transform .7s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;gap:18px`)}>
          <div style={S('display:flex;flex-direction:column;gap:8px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#f2c14e')}>Stop 01 — The Garage</div>
            <h2 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:40px;line-height:1')}>The toolbox</h2>
            <p style={S('margin:0;font-size:15px;line-height:1.5;color:#e9dcd6;text-wrap:pretty')}>Every ride needs a good mechanic. These are the tools I keep within reach, sharpened on 400+ problems in C++. Top 30 of 600+ teams at Industrial Ideathon; top 10 of 500+ at Innovision 2.0.</p>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Languages</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>C++</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Python</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Java</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>JavaScript</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>SQL</span>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Technologies</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>React</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Vue.js</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Node.js</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Express.js</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>MongoDB</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>REST APIs</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>HTML</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>CSS</span>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Workshop tools</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Git</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>GitHub</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Linux</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Postman</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Vercel</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Render</span>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Core CS</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>OOD</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>DSA</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Operating Systems</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>DBMS</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Complexity Analysis</span>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Networking</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>TCP/IP</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>{'Routing & Switching'}</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>OSI Model</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Computer Networks</span>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:10px')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#bfaebc')}>Testing</div>
            <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Unit Testing</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Acceptance Testing</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Cross-browser Debugging</span>
              <span style={S('padding:6px 11px;border:1px solid rgba(255,255,255,.22);border-radius:999px;font-size:13px')}>Performance Optimization</span>
            </div>
          </div>
          <div style={S('display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-top:14px;border-top:1px solid rgba(255,255,255,.14)')}>
            <div style={S('display:flex;flex-direction:column;gap:2px')}>
              <span style={S('font-family:\'DM Serif Display\', serif;font-size:26px;color:#f2c14e')}>400+</span>
              <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#bfaebc')}>DSA problems</span>
            </div>
            <div style={S('display:flex;flex-direction:column;gap:2px')}>
              <span style={S('font-family:\'DM Serif Display\', serif;font-size:26px;color:#f2c14e')}>3★</span>
              <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#bfaebc')}>CodeChef · best rank 671</span>
            </div>
            <div style={S('display:flex;flex-direction:column;gap:2px')}>
              <span style={S('font-family:\'DM Serif Display\', serif;font-size:26px;color:#f2c14e')}>1040</span>
              <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#bfaebc')}>Codeforces</span>
            </div>
          </div>
        </section>
        <div inert={v.pe7 === 'none'} data-screen-label="Skinwise — Approach" style={S(`position:fixed;left:50%;bottom:48px;width:min(540px, calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;border-radius:22px;background:rgba(255,236,241,.96);color:#3a1d2b;border:1px solid #f0a9c0;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;opacity:${v.o7};transform:translate(-50%, ${v.y7}px);pointer-events:${v.pe7};transition:opacity .5s ease, transform .7s cubic-bezier(.2,.7,.2,1)`)}>
          <div style={S('display:flex;flex-direction:column;gap:4px;flex:1 1 240px;min-width:0')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a8285a')}>Stop 02 — The parlour</div>
            <div style={S('font-family:\'DM Serif Display\', serif;font-size:30px;line-height:1')}>Skinwise</div>
            <div style={S('font-size:14px;line-height:1.45;color:#5c3447;text-wrap:pretty')}>Know your skin. Stop guessing.</div>
          </div>
          <div style={S('display:flex;flex-direction:column;align-items:flex-end;gap:6px')}>
            <Hov onClick={v.openSkin} s={'background:#a8285a;color:#fff;border:none;border-radius:999px;padding:11px 18px;font-family:Manrope, sans-serif;font-weight:700;font-size:14px;cursor:pointer'} h={'background:#8c1f4a'}>Step inside →</Hov>
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#80506a')}>or press E</span>
          </div>
        </div>
        <div inert={v.pe2 === 'none'} data-screen-label="MoodMenu — Approach" style={S(`position:fixed;left:50%;bottom:48px;width:min(540px, calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;border-radius:16px;background:rgba(48,26,20,.9);border:1px solid rgba(255,201,138,.35);display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;opacity:${v.o2};transform:translate(-50%, ${v.y2}px);pointer-events:${v.pe2};transition:opacity .5s ease, transform .7s cubic-bezier(.2,.7,.2,1)`)}>
          <div style={S('display:flex;flex-direction:column;gap:4px;flex:1 1 240px;min-width:0')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#ffc98a')}>Stop 03 — The café</div>
            <div style={S('font-family:\'DM Serif Display\', serif;font-size:30px;line-height:1')}>MoodMenu</div>
            <div style={S('font-size:14px;line-height:1.45;color:#f3e2d4;text-wrap:pretty')}>A café where the menu changes with your mood.</div>
          </div>
          <div style={S('display:flex;flex-direction:column;align-items:flex-end;gap:6px')}>
            <Hov onClick={v.openMood} s={'background:#ffc98a;color:#2a1810;border:none;border-radius:999px;padding:11px 18px;font-family:Manrope, sans-serif;font-weight:700;font-size:14px;cursor:pointer'} h={'background:#ffdcb0'}>Step inside →</Hov>
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#d9bfae')}>or press E</span>
          </div>
        </div>
        <div inert={v.pe3 === 'none'} data-screen-label="Prahari — Approach" style={S(`position:fixed;left:50%;bottom:48px;width:min(540px, calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;border-radius:8px;background:rgba(8,14,26,.92);border:1px solid rgba(70,216,234,.4);display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-family:'JetBrains Mono', monospace;opacity:${v.o3};transform:translate(-50%, ${v.y3}px);pointer-events:${v.pe3};transition:opacity .5s ease, transform .7s cubic-bezier(.2,.7,.2,1)`)}>
          <div style={S('display:flex;flex-direction:column;gap:6px;flex:1 1 240px;min-width:0')}>
            <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>Stop 04 — The cyber cell</div>
            <div style={S('font-family:Manrope, sans-serif;font-weight:700;font-size:28px;line-height:1;letter-spacing:.04em')}>PRAHARI</div>
            <div style={S('font-family:Manrope, sans-serif;font-size:14px;line-height:1.45;color:#c7d6e4;text-wrap:pretty')}>An operations room for flagging scam messages and suspicious patterns.</div>
          </div>
          <div style={S('display:flex;flex-direction:column;align-items:flex-end;gap:6px')}>
            <Hov onClick={v.openPra} s={'background:transparent;color:#46d8ea;border:1px solid #46d8ea;border-radius:4px;padding:11px 16px;font-family:\'JetBrains Mono\', monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:rgba(70,216,234,.14)'}>Request access →</Hov>
            <span style={S('font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#7f93a8')}>or press E</span>
          </div>
        </div>
        <div inert={v.pe4 === 'none'} data-screen-label="StudySync — Approach" style={S(`position:fixed;left:50%;bottom:48px;width:min(540px, calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;border-radius:6px;background:rgba(244,236,219,.95);color:#2b2420;border:1px solid #c9b896;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;opacity:${v.o4};transform:translate(-50%, ${v.y4}px);pointer-events:${v.pe4};transition:opacity .5s ease, transform .7s cubic-bezier(.2,.7,.2,1)`)}>
          <div style={S('display:flex;flex-direction:column;gap:4px;flex:1 1 240px;min-width:0')}>
            <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Stop 05 — The library</div>
            <div style={S('font-family:\'DM Serif Display\', serif;font-size:30px;line-height:1')}>StudySync</div>
            <div style={S('font-size:14px;line-height:1.45;color:#4a3f36;text-wrap:pretty')}>A study space that keeps plans, flashcards and quizzes on one desk.</div>
          </div>
          <div style={S('display:flex;flex-direction:column;align-items:flex-end;gap:6px')}>
            <Hov onClick={v.openStudy} s={'background:#2b2420;color:#f4ecdb;border:none;border-radius:4px;padding:11px 18px;font-family:Manrope, sans-serif;font-weight:700;font-size:14px;cursor:pointer'} h={'background:#4a3f36'}>Open the catalog →</Hov>
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#7a6a5a')}>or press E</span>
          </div>
        </div>
        <div data-screen-label="Storm — Story" style={S('position:fixed;left:0;right:0;top:96px;display:grid;justify-items:center;padding:0 20px;pointer-events:none')}>
          {v.stories.map((s: any, s_i: number) => (<Fragment key={s_i}>
            <div aria-hidden={!s.o} style={S(`grid-area:1 / 1;max-width:min(620px, 100%);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:18px 24px;border-radius:14px;background:rgba(14,16,26,.55);opacity:${s.o};transform:translateY(${s.y}px);transition:opacity .7s ease, transform .9s cubic-bezier(.2,.7,.2,1)`)}>
              <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#a9b8e0')}>{s.label}</div>
              <div style={S('font-family:\'DM Serif Display\', serif;font-size:clamp(22px, 2.6vw, 32px);line-height:1.22;color:#f4f2ee;text-wrap:pretty')}>{s.text}</div>
            </div>
          </Fragment>))}
        </div>
        <div data-screen-label="Storm — Challenges" style={S('position:fixed;right:max(16px, 4vw);top:50%;transform:translateY(-50%);width:min(400px, calc(100vw - 32px));display:grid;pointer-events:none')}>
          {v.chals.map((c: any, c_i: number) => (<Fragment key={c_i}>
            <div inert={c.pe === 'none'} style={S(`grid-area:1 / 1;box-sizing:border-box;padding:24px;border-radius:14px;background:rgba(16,18,30,.9);border:1px solid rgba(242,193,78,.35);display:flex;flex-direction:column;gap:14px;opacity:${c.o};transform:translateY(${c.y}px);pointer-events:${c.pe};transition:opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1)`)}>
              <div style={S('display:flex;flex-direction:column;gap:6px')}>
                <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#f2c14e')}>{'Storm event '}{c.idx}{' of 3'}</div>
                <div style={S('font-family:\'DM Serif Display\', serif;font-size:32px;line-height:1')}>{c.project}</div>
              </div>
              {c.rows.map((row: any, row_i: number) => (<Fragment key={row_i}>
                <div style={S('display:flex;flex-direction:column;gap:4px;padding-top:10px;border-top:1px solid rgba(255,255,255,.12)')}>
                  <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#a9b8e0')}>{row.label}</div>
                  {row.filled && (<>
                    <div style={S('font-size:14px;line-height:1.5;color:#e4e6ee;text-wrap:pretty')}>{row.text}</div>
                  </>)}
                  {row.missing && (<>
                    <div style={S('font-size:13px;line-height:1.45;color:#c9cde0;font-style:italic;border:1px dashed rgba(201,205,224,.5);border-radius:6px;padding:7px 10px')}>{row.text}</div>
                  </>)}
                </div>
              </Fragment>))}
            </div>
          </Fragment>))}
        </div>
        <div inert={v.pe5 === 'none'} style={S(`position:fixed;left:50%;bottom:48px;transform:translateX(-50%);display:flex;gap:8px;opacity:${v.o5};pointer-events:${v.pe5};transition:opacity .5s ease`)}>
          <Hov onClick={v.nextBeat} s={'background:rgba(16,18,30,.75);color:#f4f2ee;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:9px 16px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:rgba(255,255,255,.16)'}>Next ↓</Hov>
          <Hov onClick={v.goHome} s={'background:transparent;color:#f4f2ee;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:9px 16px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:rgba(255,255,255,.16)'}>Skip the storm</Hov>
        </div>
        <section inert={v.pe6 === 'none'} data-screen-label="Home — About and Contact" data-cr="1" data-on={v.homeOn} style={S(`position:fixed;left:max(16px, 4vw);top:50%;width:min(460px, calc(100vw - 32px));max-height:min(80vh, calc(100vh - 140px));overflow:auto;box-sizing:border-box;padding:28px;border-radius:18px;background:rgba(54,22,58,.9);border:1px solid rgba(255,255,255,.16);opacity:${v.o6};transform:translateY(calc(-50% + ${v.y6}px));pointer-events:${v.pe6};transition:opacity .6s ease, transform .8s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;gap:20px`)}>
          <div style={S('display:flex;gap:18px;align-items:flex-end;flex-wrap:wrap')}>
            <img src="assets/hrishita-photo.jpeg" alt="Hrishita Joshi" style={S('width:118px;height:148px;object-fit:cover;object-position:46% 34%;border-radius:12px;border:3px solid #fff3e6;box-shadow:0 10px 30px rgba(0,0,0,.35);transform:rotate(-2deg);flex:none')} />
            <div style={S('display:flex;flex-direction:column;gap:8px;flex:1 1 180px;min-width:0')}>
              <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#ffd2a0')}>Last stop — Home</div>
              <h2 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:42px;line-height:1')}>Hi, I’m Hrishita.</h2>
            </div>
          </div>
          <div style={S('display:flex;flex-direction:column;gap:12px')}>
            {v.aboutParas.map((para: any, para_i: number) => (<Fragment key={para_i}>
              <p style={S('margin:0;font-size:15px;line-height:1.6;color:#f1e3dc;text-wrap:pretty')}>{para}</p>
            </Fragment>))}
            {v.offClock.filled && (<>
              <p style={S('margin:0;font-size:15px;line-height:1.6;color:#f1e3dc;text-wrap:pretty')}>{v.offClock.text}</p>
            </>)}
            {v.offClock.missing && (<>
              <p style={S('margin:0;font-size:13px;line-height:1.45;color:#d8c6c0;font-style:italic;border:1px dashed rgba(216,198,192,.5);border-radius:6px;padding:8px 10px')}>{v.offClock.text}</p>
            </>)}
          </div>
          <div style={S('display:flex;flex-direction:column')}>
            <a href="mailto:hrishitajoshi86@gmail.com" style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);color:#fff6ee')}>
              <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>Email</span>
              <span style={S('font-size:14px')}>hrishitajoshi86@gmail.com</span>
            </a>
            {v.linkedin.has && (<>
              <a href={v.linkedin.url} target="_blank" rel="noopener" style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);color:#fff6ee')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>LinkedIn</span>
                <span style={S('font-size:14px')}>Hrishita Joshi →</span>
              </a>
            </>)}
            {v.linkedin.none && (<>
              <div style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14)')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>LinkedIn</span>
                <span style={S('font-size:13px;font-style:italic;color:#bfaebc')}>URL to add</span>
              </div>
            </>)}
            {v.github.has && (<>
              <a href={v.github.url} target="_blank" rel="noopener" style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);color:#fff6ee')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>GitHub</span>
                <span style={S('font-size:14px')}>View profile →</span>
              </a>
            </>)}
            {v.github.none && (<>
              <div style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14)')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>GitHub</span>
                <span style={S('font-size:13px;font-style:italic;color:#bfaebc')}>URL to add</span>
              </div>
            </>)}
            {v.resume.has && (<>
              <a href={v.resume.url} target="_blank" rel="noopener" style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);color:#fff6ee')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>Résumé</span>
                <span style={S('font-size:14px')}>View PDF →</span>
              </a>
            </>)}
            <a href="tel:+918171232590" style={S('display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);border-bottom:1px solid rgba(255,255,255,.14);color:#fff6ee')}>
              <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#bfaebc')}>Phone</span>
              <span style={S('font-size:14px')}>+91 81712 32590</span>
            </a>
          </div>
          <div style={S('display:flex;gap:10px;flex-wrap:wrap')}>
            <Hov as="a" href="mailto:hrishitajoshi86@gmail.com" s={'background:#f2c14e;color:#2a1f2e;padding:12px 18px;border-radius:999px;font-weight:700;font-size:14px'} h={'background:#ffd36b;color:#2a1f2e'}>Say hello →</Hov>
            <Hov onClick={v.goStart} s={'background:transparent;color:#fff6ee;border:1px solid rgba(255,255,255,.3);padding:12px 18px;border-radius:999px;font-family:Manrope, sans-serif;font-size:14px;cursor:pointer'} h={'background:rgba(255,255,255,.12)'}>Ride again</Hov>
          </div>
          <div style={S('font-family:\'DM Serif Display\', serif;font-style:italic;font-size:20px;color:#ffd2a0')}>Thanks for riding along. See you on the next road.</div>
        </section>
        <div data-screen-label="Sound control" inert={!!this.state.open} style={S('position:fixed;left:24px;bottom:44px;z-index:12;display:flex;align-items:center;gap:10px')}>
          {v.sndIdle && (<>
            <Hov onClick={v.startSound} aria-label="Enable ambient sound" s={'display:flex;align-items:center;gap:9px;background:rgba(24,16,34,.7);color:#fff6ee;border:1px solid rgba(255,255,255,.32);border-radius:999px;padding:9px 15px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:rgba(255,255,255,.2)'}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M11 5 6 9H3v6h3l5 4z" />
  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
</svg><span data-snd-text="1">Enable ambient sound</span></Hov>
          </>)}
          {v.sndLive && (<>
            <Hov onClick={v.toggleSound} aria-label={v.sndLabel} s={'width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(24,16,34,.7);color:#fff6ee;border:1px solid rgba(255,255,255,.32);border-radius:50%;cursor:pointer;padding:0'} h={'background:rgba(255,255,255,.2)'}>
              {v.sndOn && (<>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              </>)}
              {v.sndOff && (<>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M22 9l-6 6" />
                  <path d="M16 9l6 6" />
                </svg>
              </>)}
            </Hov>
            <input type="range" min="0" max="1" step="0.05" value={v.vol} onChange={v.setVol} aria-label="Ambient volume" style={S('width:84px;accent-color:#ffd2a0;cursor:pointer;opacity:.85')} />
          </>)}
        </div>
        <div data-screen-label="Route minimap" inert={!!this.state.open} style={S('position:fixed;left:28px;right:28px;bottom:14px;height:28px;z-index:11;pointer-events:none')}>
          <div style={S('position:absolute;left:0;right:0;top:6px;height:2px;background:rgba(255,255,255,.28);border-radius:2px')} />
          <div ref={v.barRef} style={S('position:absolute;left:0;right:0;top:6px;height:2px;background:#fff;transform-origin:left center;transform:scaleX(0);border-radius:2px')} />
          <div style={S('position:absolute;left:52%;width:30%;top:5px;height:4px;border-radius:2px;background:rgba(169,184,224,.6)')} />
          <Hov onClick={v.goGarage} aria-label="Garage" s={'position:absolute;left:7%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#f2c14e'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#f2c14e')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Garage</span>
          </Hov>
          <Hov aria-label="Parlour" onClick={v.goSkin} s={'position:absolute;left:16%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#ff9fc0'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#ff9fc0')} />
            <span data-map-label="1" style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')}>Parlour</span>
          </Hov>
          <Hov onClick={v.goMood} aria-label="Café" s={'position:absolute;left:25%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#ffc98a'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#ffc98a')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Café</span>
          </Hov>
          <Hov onClick={v.goPra} aria-label="Cyber cell" s={'position:absolute;left:34%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#46d8ea'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#46d8ea')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Cyber cell</span>
          </Hov>
          <Hov onClick={v.goStudy} aria-label="Library" s={'position:absolute;left:43%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#f4ecdb'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#f4ecdb')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Library</span>
          </Hov>
          <Hov onClick={v.goStorm} aria-label="Storm" s={'position:absolute;left:67%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#a9b8e0'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#a9b8e0')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Storm</span>
          </Hov>
          <Hov onClick={v.goHome} aria-label="Home" s={'position:absolute;left:94%;top:0;transform:translateX(-50%);pointer-events:auto;background:none;border:none;padding:0 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;color:#fff;text-shadow:0 1px 6px rgba(20,10,30,.7)'} h={'color:#ffd2a0'}>
            <span style={S('width:8px;height:8px;margin-top:3px;border-radius:50%;background:#ffd2a0')} />
            <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase')} data-map-label="1">Home</span>
          </Hov>
          <div ref={v.markRef} style={S('position:absolute;left:0;top:1px;width:12px;height:12px;margin-left:-6px;box-sizing:border-box;border-radius:50%;background:#f2c14e;border:2px solid #fff;box-shadow:0 0 12px rgba(242,193,78,.9)')} />
        </div>
        {v.isSkin && (<>
          <div data-screen-label="Skinwise — Inside" data-bd="1" onClick={v.closeBackdrop} style={S('position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:flex-end;padding:16px max(16px, 3vw);box-sizing:border-box;background:linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(40,10,28,.45))')}>
            <div role="dialog" aria-modal="true" aria-label="Skinwise project" data-pn="1" data-rv="1" style={S('width:min(540px, 100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;border-radius:26px;background:rgba(255,241,244,.97);border:2px solid #f0a9c0;color:#3a1d2b;box-shadow:0 30px 80px rgba(40,0,24,.45);padding:clamp(20px, 3.5vw, 36px);display:flex;flex-direction:column;gap:22px')}>
              <div style={S('display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap')}>
                <div style={S('display:flex;flex-direction:column;gap:6px')}>
                  <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a8285a')}>Skin studio · Stop 02</div>
                  <h2 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:clamp(44px, 6vw, 62px);line-height:.95')}>{v.sk.name}</h2>
                  <div style={S('font-family:\'DM Serif Display\', serif;font-style:italic;font-size:22px;color:#a8285a')}>{v.sk.tagline}</div>
                </div>
                <Hov onClick={v.closeOverlay} s={'background:transparent;color:#3a1d2b;border:1px solid #a8285a;border-radius:999px;padding:9px 15px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:#ffd9e4'}>Back to the road · Esc</Hov>
              </div>
              <div style={S('display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;border-radius:18px;background:#24101c')}>
                <svg viewBox="0 0 200 230" width="180" height="207" role="img" aria-label="Animation of a face being scanned">
                  <ellipse cx="100" cy="112" rx="62" ry="82" fill="#e7ab8c" />
                  <path d="M38 105C34 44 68 24 100 24s66 20 62 81c-10-30-24-45-40-52-18 22-52 36-84 52z" fill="#2a1a1c" />
                  <path d="M70 94q12-8 24 0M106 94q12-8 24 0" fill="none" stroke="#3a2224" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="82" cy="106" r="4" fill="#2a1a1c" />
                  <circle cx="118" cy="106" r="4" fill="#2a1a1c" />
                  <path d="M100 112v22l-8 4" fill="none" stroke="#b9765c" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M80 158q20 14 40 0" fill="none" stroke="#b03a5c" strokeWidth="5" strokeLinecap="round" />
                  <path d="M100 48 72 62 58 94 66 126 82 150 100 164 118 150 134 126 142 94 128 62 100 48M72 62 82 90 100 108 118 90 128 62M58 94 82 90 66 126 100 130 134 126 118 90 142 94M82 150 100 130 118 150" fill="none" stroke="#7ff0ff" strokeWidth="1" opacity=".6" />
                  <circle data-dot="1" cx="100" cy="48" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.00s')} />
                  <circle data-dot="1" cx="72" cy="62" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.22s')} />
                  <circle data-dot="1" cx="128" cy="62" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.44s')} />
                  <circle data-dot="1" cx="58" cy="94" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.66s')} />
                  <circle data-dot="1" cx="82" cy="90" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.88s')} />
                  <circle data-dot="1" cx="118" cy="90" r="2.6" fill="#7ff0ff" style={S('animation-delay:1.10s')} />
                  <circle data-dot="1" cx="142" cy="94" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.00s')} />
                  <circle data-dot="1" cx="100" cy="108" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.22s')} />
                  <circle data-dot="1" cx="66" cy="126" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.44s')} />
                  <circle data-dot="1" cx="134" cy="126" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.66s')} />
                  <circle data-dot="1" cx="100" cy="130" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.88s')} />
                  <circle data-dot="1" cx="82" cy="150" r="2.6" fill="#7ff0ff" style={S('animation-delay:1.10s')} />
                  <circle data-dot="1" cx="118" cy="150" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.00s')} />
                  <circle data-dot="1" cx="100" cy="164" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.22s')} />
                  <circle data-dot="1" cx="100" cy="190" r="2.6" fill="#7ff0ff" style={S('animation-delay:0.44s')} />
                  <path d="M14 40V14h26M160 14h26v26M186 190v26h-26M40 216H14v-26" fill="none" stroke="#ff9fc0" strokeWidth="4" strokeLinecap="round" />
                  <g data-sweep="1">
                    <rect x="18" y="22" width="164" height="12" fill="#7ff0ff" opacity=".22" />
                    <rect x="18" y="33" width="164" height="2" fill="#7ff0ff" />
                  </g>
                </svg>
                <div style={S('display:grid;justify-items:center;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7ff0ff')}>
                  <span data-step="1">Mapping your face</span>
                  <span data-step="1" style={S('animation-delay:2s')}>Reading your skin</span>
                  <span data-step="1" style={S('animation-delay:4s')}>A few quick questions</span>
                  <span data-step="1" style={S('animation-delay:6s')}>Building your routine</span>
                </div>
                <div style={S('font-size:11px;color:#d9b6c6')}>Illustration only · your camera is not used</div>
              </div>
              <p style={S('margin:0;font-size:18px;line-height:1.55;text-wrap:pretty')}>{v.sk.whatA}<span style={S('opacity:0')}>{v.sk.whatB}</span></p>
              <div style={S('display:flex;flex-direction:column;gap:8px')}>
                <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a8285a')}>What it does</div>
                <p style={S('margin:0;font-size:15px;line-height:1.6;text-wrap:pretty')}>{v.sk.how}</p>
              </div>
              <div style={S('display:flex;flex-direction:column;gap:2px')}>
                <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a8285a;padding-bottom:6px')}>Treatment menu</div>
                {v.sk.menu.map((m, i) => (
                  <div key={i} style={S('display:flex;flex-direction:column;gap:2px;padding:9px 0;border-top:1px dotted #d98ba8')}>
                    <span style={S('font-weight:700;font-size:15px')}>{m.title}</span>
                    <span style={S('font-size:14px;line-height:1.45;color:#5c3447')}>{m.text}</span>
                  </div>
                ))}
              </div>
              <div style={S('display:flex;flex-direction:column;gap:10px')}>
                <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a8285a')}>On the shelf</div>
                <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
                  {v.sk.tech.map((t, i) => (
                    <span key={i} style={S('padding:5px 11px;border:1px solid #d98ba8;border-radius:999px;font-size:13px')}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={S('display:flex;gap:10px;flex-wrap:wrap')}>
                <Hov as="a" href={v.sk.demo} target="_blank" rel="noopener" s={'background:#a8285a;color:#fff;border-radius:999px;padding:10px 16px;font-weight:700;font-size:14px'} h={'background:#8c1f4a;color:#fff'}>Try the live demo →</Hov>
                <Hov as="a" href={v.sk.repo} target="_blank" rel="noopener" s={'border:1px solid #a8285a;color:#a8285a;border-radius:999px;padding:10px 16px;font-weight:700;font-size:14px'} h={'background:#ffd9e4;color:#a8285a'}>GitHub →</Hov>
              </div>
              <div style={S('font-size:13px;line-height:1.45;color:#6d4457')}>Cosmetic guidance, not medical advice. Skinwise sells nothing: products only link out.</div>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:16px;border-top:1px solid #f0a9c0')}>
                <span style={S('font-family:Caveat, cursive;font-size:24px;color:#a8285a')}>All glowed up. Next up: the café.</span>
                <Hov onClick={v.continueMood} s={'background:#3a1d2b;color:#fff1f4;border:none;border-radius:999px;padding:10px 18px;font-family:Manrope, sans-serif;font-weight:700;font-size:14px;cursor:pointer'} h={'background:#5c3447'}>Keep riding →</Hov>
              </div>
            </div>
          </div>
        </>)}
        {v.isMood && (<>
          <div data-screen-label="MoodMenu — Inside" data-bd="1" onClick={v.closeBackdrop} style={S('position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:flex-end;padding:16px max(16px, 3vw);box-sizing:border-box;background:linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(20,10,8,.5))')}>
            <div role="dialog" aria-modal="true" aria-label="MoodMenu project" data-pn="1" data-rv="1" style={S('width:min(540px, 100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;border:clamp(8px, 1.4vw, 14px) solid #6b4430;border-radius:10px;background:rgba(31,43,37,.94);box-shadow:inset 0 0 90px rgba(0,0,0,.5), 0 30px 80px rgba(0,0,0,.45);padding:clamp(20px, 4vw, 44px);display:flex;flex-direction:column;gap:28px;color:#f3eee4')}>
              <div style={S('display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap')}>
                <div style={S('display:flex;flex-direction:column;gap:6px')}>
                  <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#ffc98a')}>Today’s special · Stop 03</div>
                  <h2 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:clamp(44px, 6vw, 64px);line-height:.95')}>{v.mm.name}</h2>
                  <div style={S('font-family:Caveat, cursive;font-size:28px;color:#f6d7a8')}>{v.mm.tagline}</div>
                </div>
                <Hov onClick={v.closeOverlay} s={'background:transparent;color:#f3eee4;border:1px solid rgba(243,238,228,.4);border-radius:999px;padding:9px 15px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:rgba(243,238,228,.12)'}>Back to the road · Esc</Hov>
              </div>
              <p style={S('margin:0;font-size:18px;line-height:1.55;max-width:60ch;text-wrap:pretty')}>{v.mm.whatA}<span style={S('opacity:0')}>{v.mm.whatB}</span></p>
              <div data-rv="1" style={S('display:grid;grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr));gap:32px')}>
                <div style={S('display:flex;flex-direction:column;gap:24px')}>
                  <div style={S('display:flex;flex-direction:column;gap:10px')}>
                    <div style={S('font-family:Caveat, cursive;font-size:30px;color:#ffc98a;line-height:1')}>Why it’s on the menu</div>
                    {v.mm.problemF.filled && (<>
                      <p style={S('margin:0;font-size:15px;line-height:1.55;text-wrap:pretty')}>{v.mm.problemF.text}</p>
                    </>)}
                    {v.mm.problemF.missing && (<>
                      <p style={S('margin:0;font-size:14px;line-height:1.45;font-style:italic;opacity:.8;border:1px dashed rgba(243,238,228,.45);border-radius:6px;padding:8px 10px')}>{v.mm.problemF.text}</p>
                    </>)}
                  </div>
                  <div style={S('display:flex;flex-direction:column;gap:6px')}>
                    <div style={S('font-family:Caveat, cursive;font-size:30px;color:#ffc98a;line-height:1')}>On the menu</div>
                    {v.mm.featureRows.map((f: any, f_i: number) => (<Fragment key={f_i}>
                      <div style={S('display:flex;gap:12px;align-items:baseline;padding:9px 0;border-bottom:1px dotted rgba(243,238,228,.35);font-size:15px;line-height:1.4')}>
                        <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;color:#f6d7a8')}>{f.n}</span>
                        <span>{f.f}</span>
                      </div>
                    </Fragment>))}
                  </div>
                </div>
                <div style={S('display:flex;flex-direction:column;gap:24px')}>
                  <div style={S('display:flex;flex-direction:column;gap:10px')}>
                    <div style={S('font-family:Caveat, cursive;font-size:30px;color:#ffc98a;line-height:1')}>Ingredients</div>
                    <div style={S('display:flex;flex-wrap:wrap;gap:7px')}>
                      {v.mm.tech.map((t: any, t_i: number) => (<Fragment key={t_i}>
                        <span style={S('padding:5px 11px;border:1px solid rgba(243,238,228,.35);border-radius:999px;font-size:13px')}>{t}</span>
                      </Fragment>))}
                    </div>
                  </div>
                  <div style={S('display:flex;flex-direction:column;gap:10px')}>
                    <div style={S('font-family:Caveat, cursive;font-size:30px;color:#ffc98a;line-height:1')}>Chef’s note — my part</div>
                    {v.mm.contribF.filled && (<>
                      <p style={S('margin:0;font-size:15px;line-height:1.55;text-wrap:pretty')}>{v.mm.contribF.text}</p>
                    </>)}
                    {v.mm.contribF.missing && (<>
                      <p style={S('margin:0;font-size:14px;line-height:1.45;font-style:italic;opacity:.8;border:1px dashed rgba(243,238,228,.45);border-radius:6px;padding:8px 10px')}>{v.mm.contribF.text}</p>
                    </>)}
                  </div>
                  <div style={S('display:flex;gap:10px;flex-wrap:wrap')}>
                    {v.mm.repoL.has && (<>
                      <Hov as="a" href={v.mm.repoL.url} target="_blank" rel="noopener" s={'background:#ffc98a;color:#2a1810;border-radius:999px;padding:10px 16px;font-weight:700;font-size:14px'} h={'background:#ffdcb0;color:#2a1810'}>GitHub →</Hov>
                    </>)}
                    {v.mm.demoL.has && (<>
                      <a href={v.mm.demoL.url} target="_blank" rel="noopener" style={S('border:1px solid #ffc98a;color:#ffc98a;border-radius:999px;padding:10px 16px;font-weight:700;font-size:14px')}>Live demo →</a>
                    </>)}
                  </div>
                </div>
              </div>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:18px;border-top:1px solid rgba(243,238,228,.2)')}>
                <span style={S('font-family:Caveat, cursive;font-size:24px;color:#f6d7a8')}>Thanks for stopping by. Next up: the cyber cell.</span>
                <Hov onClick={v.continuePra} s={'background:#f3eee4;color:#1f2b25;border:none;border-radius:999px;padding:10px 18px;font-family:Manrope, sans-serif;font-weight:700;font-size:14px;cursor:pointer'} h={'background:#fff'}>Keep riding →</Hov>
              </div>
            </div>
          </div>
        </>)}
        {v.isPra && (<>
          <div data-screen-label="Prahari — Inside" data-bd="1" onClick={v.closeBackdrop} style={S('position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:flex-end;padding:16px max(16px, 3vw);box-sizing:border-box;background:linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(3,7,14,.55))')}>
            <div role="dialog" aria-modal="true" aria-label="Prahari project" data-pn="1" data-rv="1" style={S('width:min(540px, 100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;border:1px solid #1d3346;border-radius:6px;background:rgba(10,17,29,.94);color:#dbe6f0;font-family:\'JetBrains Mono\', monospace;display:flex;flex-direction:column;box-shadow:0 30px 90px rgba(0,0,0,.6)')}>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 20px;border-bottom:1px solid #1d3346;font-size:11px;letter-spacing:.14em;text-transform:uppercase')}>
                <span style={S('color:#46d8ea')}>Prahari // Security operations</span>
                <span style={S('display:flex;align-items:center;gap:8px;color:#5fe39a')}><span style={S('width:7px;height:7px;border-radius:50%;background:#5fe39a')} />Session secure</span>
                <Hov onClick={v.closeOverlay} s={'background:transparent;color:#dbe6f0;border:1px solid #2c4a62;border-radius:4px;padding:7px 12px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'border-color:#46d8ea;color:#46d8ea'}>Exit [Esc]</Hov>
              </div>
              <div style={S('padding:clamp(20px, 3.5vw, 36px);display:flex;flex-direction:column;gap:10px;border-bottom:1px solid #1d3346')}>
                <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#7f93a8')}>Case file · Stop 04</div>
                <h2 style={S('margin:0;font-family:Manrope, sans-serif;font-weight:700;font-size:clamp(40px, 6vw, 60px);line-height:1;letter-spacing:.03em;color:#fff')}>{v.pr.name}</h2>
                <p style={S('margin:0;font-family:Manrope, sans-serif;font-size:17px;line-height:1.55;max-width:62ch;color:#c7d6e4;text-wrap:pretty')}>{v.pr.whatA}<span style={S('opacity:0')}>{v.pr.whatB}</span></p>
              </div>
              <div data-rv="1" style={S('display:grid;grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr));gap:1px;background:#1d3346')}>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:10px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>01 · Threat</div>
                  {v.pr.problemF.filled && (<>
                    <p style={S('margin:0;font-family:Manrope, sans-serif;font-size:15px;line-height:1.55;text-wrap:pretty')}>{v.pr.problemF.text}</p>
                  </>)}
                  {v.pr.problemF.missing && (<>
                    <p style={S('margin:0;font-size:12.5px;line-height:1.5;color:#9fb2c4;border:1px dashed #2c4a62;border-radius:4px;padding:8px 10px')}>{v.pr.problemF.text}</p>
                  </>)}
                </div>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:10px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>02 · How it works</div>
                  {v.pr.howF.filled && (<>
                    <p style={S('margin:0;font-family:Manrope, sans-serif;font-size:15px;line-height:1.55;text-wrap:pretty')}>{v.pr.howF.text}</p>
                  </>)}
                  {v.pr.howF.missing && (<>
                    <p style={S('margin:0;font-size:12.5px;line-height:1.5;color:#9fb2c4;border:1px dashed #2c4a62;border-radius:4px;padding:8px 10px')}>{v.pr.howF.text}</p>
                  </>)}
                </div>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:8px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>03 · Capabilities</div>
                  {v.pr.featureRows.map((f: any, f_i: number) => (<Fragment key={f_i}>
                    <div style={S('display:flex;gap:10px;font-family:Manrope, sans-serif;font-size:15px;line-height:1.45')}>
                      <span style={S('font-family:\'JetBrains Mono\', monospace;color:#5fe39a')}>▸</span>
                      <span>{f.f}</span>
                    </div>
                  </Fragment>))}
                </div>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:6px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>04 · Stack</div>
                  {v.pr.techRows.map((t: any, t_i: number) => (<Fragment key={t_i}>
                    <div style={S('display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid #15263a;font-size:13px')}>
                      <span style={S('color:#7f93a8')}>{'MOD '}{t.n}</span>
                      <span>{t.t}</span>
                    </div>
                  </Fragment>))}
                </div>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:10px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>05 · Operator — my part</div>
                  {v.pr.contribF.filled && (<>
                    <p style={S('margin:0;font-family:Manrope, sans-serif;font-size:15px;line-height:1.55;text-wrap:pretty')}>{v.pr.contribF.text}</p>
                  </>)}
                  {v.pr.contribF.missing && (<>
                    <p style={S('margin:0;font-size:12.5px;line-height:1.5;color:#9fb2c4;border:1px dashed #2c4a62;border-radius:4px;padding:8px 10px')}>{v.pr.contribF.text}</p>
                  </>)}
                </div>
                <div style={S('background:#0a111d;padding:22px;display:flex;flex-direction:column;gap:12px')}>
                  <div style={S('font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#46d8ea')}>06 · Access</div>
                  <div style={S('display:flex;gap:10px;flex-wrap:wrap')}>
                    {v.pr.repoL.has && (<>
                      <a href={v.pr.repoL.url} target="_blank" rel="noopener" style={S('border:1px solid #46d8ea;color:#46d8ea;border-radius:4px;padding:9px 14px;font-size:12px;letter-spacing:.1em;text-transform:uppercase')}>Open repo →</a>
                    </>)}
                    {v.pr.demoL.has && (<>
                      <a href={v.pr.demoL.url} target="_blank" rel="noopener" style={S('background:#46d8ea;color:#06111d;border-radius:4px;padding:9px 14px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:600')}>Launch demo →</a>
                    </>)}
                  </div>
                </div>
              </div>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 20px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7f93a8')}>
                <span>End of file · next: the library</span>
                <Hov onClick={v.continueStudy} s={'background:transparent;color:#5fe39a;border:1px solid #2f6a4c;border-radius:4px;padding:8px 14px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'border-color:#5fe39a'}>Keep riding →</Hov>
              </div>
            </div>
          </div>
        </>)}
        {v.isStudy && (<>
          <div data-screen-label="StudySync — Inside" data-bd="1" onClick={v.closeBackdrop} style={S('position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:flex-end;padding:16px max(16px, 3vw);box-sizing:border-box;background:linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(26,18,30,.5))')}>
            <div role="dialog" aria-modal="true" aria-label="StudySync project" data-pn="1" data-rv="1" style={S('width:min(540px, 100%);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;border-radius:4px;background-color:rgba(244,236,219,.96);background-image:repeating-linear-gradient(transparent 0 31px, rgba(80,110,160,.13) 31px 32px);color:#2b2420;box-shadow:0 30px 80px rgba(0,0,0,.45);padding:clamp(20px, 4vw, 44px);display:flex;flex-direction:column;gap:26px')}>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-bottom:12px;border-bottom:2px solid #8a2b2b')}>
                <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Catalog card · No. SS-05</span>
                <Hov onClick={v.closeOverlay} s={'background:transparent;color:#2b2420;border:1px solid #2b2420;border-radius:3px;padding:7px 12px;font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;cursor:pointer'} h={'background:#2b2420;color:#f4ecdb'}>Return · Esc</Hov>
              </div>
              <div style={S('display:flex;flex-direction:column;gap:6px')}>
                <h2 style={S('margin:0;font-family:\'DM Serif Display\', serif;font-weight:400;font-size:clamp(44px, 6vw, 62px);line-height:.95')}>{v.st.name}</h2>
                <div style={S('font-family:\'DM Serif Display\', serif;font-style:italic;font-size:22px;color:#5a4a3e')}>{v.st.tagline}</div>
              </div>
              <div data-rv="1" style={S('display:grid;grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr));gap:34px')}>
                <div style={S('display:flex;flex-direction:column;gap:22px')}>
                  <div style={S('display:flex;flex-direction:column;gap:8px')}>
                    <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Abstract</div>
                    <p style={S('margin:0;font-size:16px;line-height:1.6;text-wrap:pretty')}>{v.st.whatA}<span style={S('opacity:0')}>{v.st.whatB}</span></p>
                  </div>
                  <div style={S('display:flex;flex-direction:column;gap:8px')}>
                    <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Why it exists</div>
                    {v.st.problemF.filled && (<>
                      <p style={S('margin:0;font-size:15px;line-height:1.6;text-wrap:pretty')}>{v.st.problemF.text}</p>
                    </>)}
                    {v.st.problemF.missing && (<>
                      <p style={S('margin:0;font-size:14px;line-height:1.45;font-style:italic;color:#6a5a4e;border:1px dashed #a8957a;border-radius:4px;padding:8px 10px')}>{v.st.problemF.text}</p>
                    </>)}
                  </div>
                  <div style={S('display:flex;flex-direction:column;gap:8px')}>
                    <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Author’s note — my part</div>
                    {v.st.contribF.filled && (<>
                      <p style={S('margin:0;font-size:15px;line-height:1.6;text-wrap:pretty')}>{v.st.contribF.text}</p>
                    </>)}
                    {v.st.contribF.missing && (<>
                      <p style={S('margin:0;font-size:14px;line-height:1.45;font-style:italic;color:#6a5a4e;border:1px dashed #a8957a;border-radius:4px;padding:8px 10px')}>{v.st.contribF.text}</p>
                    </>)}
                  </div>
                </div>
                <div style={S('display:flex;flex-direction:column;gap:22px')}>
                  <div style={S('display:flex;flex-direction:column;gap:2px')}>
                    <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b;padding-bottom:6px')}>Contents</div>
                    {v.st.featureRows.map((f: any, f_i: number) => (<Fragment key={f_i}>
                      <div style={S('display:flex;gap:14px;align-items:baseline;padding:6px 0;font-size:15px;line-height:1.4')}>
                        <span style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;color:#8a7a6a;flex:none')}>{'Ch. '}{f.n}</span>
                        <span>{f.f}</span>
                      </div>
                    </Fragment>))}
                  </div>
                  <div style={S('display:flex;flex-direction:column;gap:8px')}>
                    <div style={S('font-family:\'JetBrains Mono\', monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a2b2b')}>Bound with</div>
                    <div style={S('font-family:\'DM Serif Display\', serif;font-style:italic;font-size:17px;line-height:1.5;color:#3a302a')}>{v.st.techLine}</div>
                  </div>
                  <div style={S('display:flex;gap:10px;flex-wrap:wrap')}>
                    {v.st.repoL.has && (<>
                      <Hov as="a" href={v.st.repoL.url} target="_blank" rel="noopener" s={'background:#2b2420;color:#f4ecdb;border-radius:3px;padding:10px 16px;font-weight:700;font-size:14px'} h={'background:#4a3f36;color:#f4ecdb'}>Borrow on GitHub →</Hov>
                    </>)}
                    {v.st.demoL.has && (<>
                      <a href={v.st.demoL.url} target="_blank" rel="noopener" style={S('border:1px solid #2b2420;color:#2b2420;border-radius:3px;padding:10px 16px;font-weight:700;font-size:14px')}>Read online →</a>
                    </>)}
                  </div>
                </div>
              </div>
              <div style={S('display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:16px;border-top:1px solid #c9b896')}>
                <span style={S('font-family:\'DM Serif Display\', serif;font-style:italic;font-size:17px;color:#5a4a3e')}>The sky is turning. The road ahead gets rougher.</span>
                <Hov onClick={v.continueStorm} s={'background:transparent;color:#8a2b2b;border:2px solid #8a2b2b;border-radius:3px;padding:8px 16px;font-family:\'JetBrains Mono\', monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transform:rotate(-1.5deg)'} h={'background:#8a2b2b;color:#f4ecdb'}>Ride into the storm →</Hov>
              </div>
            </div>
          </div>
        </>)}
      </div>
    );
  }
}

export default Ride;
