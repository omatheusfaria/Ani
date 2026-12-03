// Efeitos sonoros sintetizados com Web Audio (não precisa de arquivos de som).
// O navegador só libera áudio depois de um clique ou tecla: chame unlock() nesse momento.

export class Sfx {
  constructor() {
    this.ctx = null;
    this.volume = 1;
    this.ambientNodes = null;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    // Saída "macia": tira o brilho áspero de cima (era o que soava como chiado).
    const shelf = ctx.createBiquadFilter();
    shelf.type = 'highshelf';
    shelf.frequency.value = 5500;
    shelf.gain.value = -7;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 10000;
    lp.Q.value = 0.707;
    this.master.connect(shelf).connect(lp).connect(ctx.destination);

    // Ruídos: o branco (todas as frequências iguais) chiava demais. Agora os efeitos usam
    // ruído rosa (menos agudo) e os ambientes usam ruído marrom (grave, tipo vento/cidade).
    this.whiteBuf = this._makeNoise('white');
    this.pinkBuf = this._makeNoise('pink');
    this.brownBuf = this._makeNoise('brown');
    this.noiseBuf = this.pinkBuf;
  }

  // Buffer de 4 s que fecha o loop sem estalo (começo e fim no mesmo valor).
  _makeNoise(kind) {
    const len = this.ctx.sampleRate * 4;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') d[i] = w;
      else if (kind === 'pink') {
        // filtro de Paul Kellet
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
        b6 = w * 0.115926;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last;
      }
    }
    // tira a deriva para o fim encontrar o começo (loop sem clique) e normaliza
    const a = d[0], b = d[len - 1];
    let mean = 0;
    for (let i = 0; i < len; i++) { d[i] -= a + (b - a) * (i / (len - 1)); mean += d[i]; }
    mean /= len;
    let peak = 0;
    for (let i = 0; i < len; i++) { d[i] -= mean; peak = Math.max(peak, Math.abs(d[i])); }
    const k = 0.95 / (peak || 1);
    for (let i = 0; i < len; i++) d[i] *= k;
    // emenda curtinha para o loop não estalar
    const fade = 256;
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[i] *= t;
      d[len - 1 - i] *= t;
    }
    return buf;
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  _env(node, t0, attack, peak, decay) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
    node.connect(g);
    return g;
  }

  tone(freq, { type = 'square', dur = 0.06, vol = 0.06, slide = 0, delay = 0, attack = 0.004, pan = 0 } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    let out = this._env(o, t, attack, vol, dur);
    if (pan && this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      out.connect(p);
      out = p;
    }
    out.connect(this.master);
    o.start(t);
    o.stop(t + attack + dur + 0.05);
  }

  noise({ dur = 0.3, vol = 0.08, from = 400, to = 4000, q = 1, delay = 0, attack = 0.01, type = 'bandpass' } = {}) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    src.connect(f);
    this._env(f, t, attack, vol, dur).connect(this.master);
    src.start(t, Math.random());
    src.stop(t + attack + dur + 0.05);
  }

  // --- Interface ---
  hover() { this.tone(1480, { dur: 0.025, vol: 0.025 }); }
  select() {
    this.tone(660, { dur: 0.05, vol: 0.05 });
    this.tone(990, { dur: 0.09, vol: 0.05, delay: 0.05 });
  }
  back() {
    this.tone(740, { dur: 0.05, vol: 0.04 });
    this.tone(494, { dur: 0.08, vol: 0.04, delay: 0.05 });
  }
  deny() {
    this.tone(150, { type: 'sawtooth', dur: 0.1, vol: 0.05 });
    this.tone(118, { type: 'sawtooth', dur: 0.14, vol: 0.05, delay: 0.09 });
  }
  toggle() { this.tone(1100, { dur: 0.03, vol: 0.04 }); this.tone(1650, { dur: 0.04, vol: 0.03, delay: 0.03 }); }

  // --- Olho / cinema ---
  whoosh() { this.noise({ dur: 1.8, vol: 0.1, from: 180, to: 2600, q: 0.7, attack: 0.4 }); }
  blink() { this.noise({ dur: 0.1, vol: 0.025, from: 2400, to: 700, q: 2 }); }
  riser() {
    this.noise({ dur: 0.9, vol: 0.08, from: 300, to: 4500, q: 1.2, attack: 0.6 });
    this.tone(220, { type: 'sine', dur: 0.9, vol: 0.05, slide: 660, attack: 0.5 });
  }
  impact() {
    this.tone(90, { type: 'sine', dur: 0.5, vol: 0.35, slide: -50 });
    this.noise({ dur: 0.4, vol: 0.1, from: 3000, to: 200, q: 0.5 });
  }

  // --- Celular ---
  tap() { this.tone(2400, { type: 'sine', dur: 0.018, vol: 0.05 }); }
  scrollTick() { this.tone(3200, { type: 'sine', dur: 0.008, vol: 0.012 }); }
  unlockPhone() {
    this.tone(880, { type: 'sine', dur: 0.05, vol: 0.06 });
    this.tone(1320, { type: 'sine', dur: 0.08, vol: 0.05, delay: 0.06 });
  }
  notify() {
    this.tone(1046, { type: 'sine', dur: 0.08, vol: 0.06 });
    this.tone(1568, { type: 'sine', dur: 0.14, vol: 0.05, delay: 0.09 });
  }
  like() {
    this.tone(523, { type: 'triangle', dur: 0.06, vol: 0.08 });
    this.tone(1046, { type: 'triangle', dur: 0.12, vol: 0.07, delay: 0.05 });
  }
  heartbeat(intensity = 1) {
    this.tone(62, { type: 'sine', dur: 0.14, vol: 0.45 * intensity, slide: -25 });
    this.tone(55, { type: 'sine', dur: 0.18, vol: 0.32 * intensity, slide: -20, delay: 0.17 });
  }
  type() { this.tone(820 + Math.random() * 360, { dur: 0.012, vol: 0.012 }); }

  // --- Quarto ---
  step() {
    this.noise({ dur: 0.07, vol: 0.05, from: 900, to: 300, q: 0.8, type: 'lowpass' });
    this.tone(80 + Math.random() * 20, { type: 'sine', dur: 0.06, vol: 0.06 });
  }
  powerDown() {
    this.tone(660, { type: 'sine', dur: 0.5, vol: 0.06, slide: -600 });
    this.noise({ dur: 0.25, vol: 0.03, from: 4000, to: 300, q: 1 });
  }
  warn() {
    this.tone(880, { type: 'square', dur: 0.08, vol: 0.04 });
    this.tone(660, { type: 'square', dur: 0.12, vol: 0.04, delay: 0.12 });
  }
  rustle() { this.noise({ dur: 0.7, vol: 0.06, from: 1500, to: 600, q: 0.5, attack: 0.15 }); }
  creak() { this.tone(140, { type: 'sawtooth', dur: 0.35, vol: 0.025, slide: 60, attack: 0.08 }); }
  click() {
    this.tone(2600, { type: 'square', dur: 0.012, vol: 0.06 });
    this.noise({ dur: 0.04, vol: 0.05, from: 3000, to: 1500, q: 2 });
  }
  hum() { this.tone(100, { type: 'sawtooth', dur: 0.5, vol: 0.012, attack: 0.05 }); }
  drawer() {
    this.noise({ dur: 0.45, vol: 0.07, from: 300, to: 700, q: 1.5, attack: 0.05 });
    this.tone(70, { type: 'sine', dur: 0.15, vol: 0.12, delay: 0.42 });
  }
  // tecido arrastando + argolas da cortina no varão
  cloth() { this.noise({ dur: 0.9, vol: 0.07, from: 900, to: 300, q: 0.6, attack: 0.12 }); }
  rings() {
    for (let i = 0; i < 6; i++) this.tone(2600 + Math.random() * 900, { type: 'triangle', dur: 0.03, vol: 0.012, delay: i * 0.07 + Math.random() * 0.03 });
  }
  page() { this.noise({ dur: 0.22, vol: 0.08, from: 3800, to: 1500, q: 0.9, attack: 0.01 }); }
  zipper() {
    for (let i = 0; i < 14; i++) this.noise({ dur: 0.025, vol: 0.05, from: 3500, to: 2500, q: 3, delay: i * 0.035 });
  }
  pop() { this.tone(660, { type: 'sine', dur: 0.06, vol: 0.05, slide: 420 }); }
  // chaveiro: argola e correntinha tilintando
  jingle() {
    for (let i = 0; i < 7; i++) {
      const f = 3200 + Math.random() * 2600;
      this.tone(f, { type: 'triangle', dur: 0.05 + Math.random() * 0.06, vol: 0.022, delay: i * 0.045 + Math.random() * 0.03 });
    }
    this.noise({ dur: 0.12, vol: 0.02, from: 7000, to: 5000, q: 6 });
  }
  // zíper curtinho (estojo)
  zipShort() {
    for (let i = 0; i < 6; i++) this.noise({ dur: 0.02, vol: 0.045, from: 4200, to: 3000, q: 3, delay: i * 0.028 });
    this.tone(1900, { type: 'sine', dur: 0.03, vol: 0.02, delay: 0.17 });
  }
  // fone: plástico batendo + musiquinha saindo só de um lado (o esquerdo)
  earbud() {
    this.tone(2100, { type: 'sine', dur: 0.015, vol: 0.04 });
    [784, 988, 1175, 988].forEach((f, i) => this.tone(f, { type: 'square', dur: 0.07, vol: 0.012, delay: 0.12 + i * 0.09, pan: -0.95 }));
  }
  whooshSoft() { this.noise({ dur: 0.5, vol: 0.05, from: 300, to: 1800, q: 0.7, attack: 0.12 }); }
  zap() {
    this.noise({ dur: 0.08, vol: 0.03, from: 6000, to: 3000, q: 4 });
    this.tone(180 + Math.random() * 80, { type: 'sawtooth', dur: 0.06, vol: 0.01 });
  }
  thump() { this.tone(60, { type: 'sine', dur: 0.2, vol: 0.2, slide: -20 }); }
  // --- Parque ---
  // flash da cabine: carga subindo, obturador e o estouro da lâmpada
  flashCharge() { this.tone(700, { type: 'sine', dur: 0.55, vol: 0.018, slide: 3400, attack: 0.45 }); }
  flash() {
    this.tone(1900, { type: 'square', dur: 0.012, vol: 0.06 });
    this.noise({ dur: 0.05, vol: 0.14, from: 7000, to: 2500, q: 1.2 });
    this.noise({ dur: 1.1, vol: 0.07, from: 5000, to: 400, q: 0.6, delay: 0.02, attack: 0.005 });
    this.tone(3600, { type: 'sine', dur: 0.9, vol: 0.018, slide: -3000, delay: 0.03 });
    this.tone(70, { type: 'sine', dur: 0.4, vol: 0.18, slide: -30 });
  }
  // motorzinho da cabine empurrando a tirinha
  printer() {
    this.tone(110, { type: 'sawtooth', dur: 2.3, vol: 0.012, attack: 0.1 });
    for (let i = 0; i < 14; i++) this.noise({ dur: 0.06, vol: 0.04, from: 1800, to: 900, q: 4, delay: i * 0.17 });
  }
  balloonPop(v = 1) {
    this.noise({ dur: 0.09, vol: 0.22 * v, from: 3500, to: 300, q: 0.6 });
    this.tone(160, { type: 'sine', dur: 0.07, vol: 0.08 * v, slide: -70 });
  }
  // parque: moeda no balcão, mordida, dardo, bola, lata, água
  coin() {
    this.tone(1800, { type: 'square', dur: 0.05, vol: 0.03 });
    this.tone(2700, { type: 'square', dur: 0.12, vol: 0.025, delay: 0.05 });
  }
  munch() {
    this.noise({ dur: 0.08, vol: 0.05, from: 900, to: 400, q: 1.2 });
    this.noise({ dur: 0.07, vol: 0.04, from: 700, to: 300, q: 1.2, delay: 0.12 });
  }
  dart() { this.noise({ dur: 0.18, vol: 0.05, from: 2200, to: 600, q: 2, attack: 0.02 }); }
  thunk() { this.tone(180, { type: 'triangle', dur: 0.08, vol: 0.08, slide: -60 }); this.noise({ dur: 0.05, vol: 0.04, from: 1200, to: 500 }); }
  throwBall() { this.noise({ dur: 0.25, vol: 0.05, from: 500, to: 1600, q: 0.8, attack: 0.05 }); }
  can(v = 1) {
    this.tone(900 + Math.random() * 500, { type: 'square', dur: 0.06, vol: 0.035 * v, slide: -300 });
    this.noise({ dur: 0.12, vol: 0.05 * v, from: 3000, to: 1200, q: 3 });
  }
  splash(v = 1) { this.noise({ dur: 0.35, vol: 0.06 * v, from: 2400, to: 400, q: 0.7, attack: 0.01 }); }
  reel() { this.tone(1200, { type: 'square', dur: 0.015, vol: 0.02 }); }
  win() {
    [0, 4, 7, 12].forEach((n, i) => this.tone(523 * Math.pow(2, n / 12), { type: 'square', dur: 0.12, vol: 0.04, delay: i * 0.09 }));
  }
  shimmer() {
    [523, 659, 784, 1046].forEach((f, i) => this.tone(f, { type: 'sine', dur: 1.4, vol: 0.025, delay: i * 0.18, attack: 0.3 }));
  }

  // --- Trilha do quarto ---
  // Ré menor, lenta e baixinha: um colchão de acordes abafado, um baixo macio e
  // notas soltas de "piano" com eco, como alguém tocando sozinho de madrugada.
  // Ciclo de 8 acordes (6,4 s cada, ~51 s); a melodia descansa em parte das voltas.
  _quartoMusic(out) {
    const ctx = this.ctx;
    const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

    const bus = ctx.createGain();
    bus.gain.value = 0.0001;
    bus.gain.setValueAtTime(0.0001, ctx.currentTime);
    // bem baixinha (~10 dB abaixo do resto): fica de fundo e não estoura em caixa de som alta
    bus.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 8); // entra devagar
    bus.connect(out);

    // colchão: bem abafado, quase só sentido
    const padLp = ctx.createBiquadFilter();
    padLp.type = 'lowpass';
    padLp.frequency.value = 700;
    padLp.Q.value = 0.5;
    padLp.connect(bus);

    // piano: um passa-baixa para tirar o "bip" e um eco escuro que se apaga
    const keyLp = ctx.createBiquadFilter();
    keyLp.type = 'lowpass';
    keyLp.frequency.value = 2200;
    keyLp.Q.value = 0.5;
    keyLp.connect(bus);
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.62;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const echoLp = ctx.createBiquadFilter();
    echoLp.type = 'lowpass';
    echoLp.frequency.value = 1400;
    const echoOut = ctx.createGain();
    echoOut.gain.value = 0.45;
    keyLp.connect(delay);
    delay.connect(echoLp).connect(fb).connect(delay);
    echoLp.connect(echoOut).connect(bus);

    const pad = (m, t0, dur) => {
      [[0, 'sine', 0.0075], [6, 'triangle', 0.0035], [-6, 'triangle', 0.0035]].forEach(([det, type, vol]) => {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = midi(m);
        o.detune.value = det;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol, t0 + 2.2);
        g.gain.setValueAtTime(vol, t0 + dur);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 3);
        o.connect(g).connect(padLp);
        o.start(t0);
        o.stop(t0 + dur + 3.1);
      });
    };
    const bass = (m, t0, dur) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = midi(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.022, t0 + 0.9);
      g.gain.exponentialRampToValueAtTime(0.008, t0 + dur);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 1.5);
      o.connect(g).connect(padLp);
      o.start(t0);
      o.stop(t0 + dur + 1.6);
    };
    // nota de piano: fundamental + harmônicos curtinhos, ataque suave, cauda longa
    const key = (m, t0, vel = 1) => {
      [[1, 0.014], [2, 0.004], [3, 0.0012]].forEach(([h, vol]) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = midi(m) * h;
        const g = ctx.createGain();
        const v = vol * vel;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(v, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2 / h);
        o.connect(g).connect(keyLp);
        o.start(t0);
        o.stop(t0 + 3.3 / h);
      });
    };

    const BAR = 6.4;
    // [baixo, colchão, melodia [[tempo, nota]]]
    const SONG = [
      [38, [57, 62, 65, 69], [[0, 74], [1.6, 72], [3.2, 69]]], // Rém
      [46, [58, 62, 65, 69], [[0.8, 70], [3.2, 69]]], // Si♭7M
      [45, [57, 60, 65, 69], [[0, 72], [2.4, 77], [4, 76]]], // Fá/Lá
      [43, [55, 58, 62, 65], [[0.8, 74], [3.2, 70]]], // Solm7
      [38, [57, 62, 65, 69], [[0, 69], [1.6, 74], [3.2, 76], [4.8, 77]]], // Rém
      [46, [58, 62, 65, 70], [[0.8, 74], [3.2, 72]]], // Si♭
      [43, [55, 58, 62, 67], [[0, 70], [2.4, 69], [4, 67]]], // Solm
      [45, [57, 61, 64, 69], [[0.8, 69], [3.2, 73]]], // Lá (volta para o ré)
    ];

    let bar = 0;
    let next = ctx.currentTime + 0.5;
    const tick = () => {
      while (next < ctx.currentTime + (this.musicAhead || 1.5)) {
        const [b, chord, mel] = SONG[bar % SONG.length];
        const loop = Math.floor(bar / SONG.length);
        bass(b, next, BAR);
        chord.forEach((m) => pad(m, next, BAR));
        // os dois primeiros acordes só com o colchão; depois a melodia, às vezes com notas faltando
        if (bar >= 2) {
          for (const [dt, m] of mel) {
            if (loop % 3 === 2 && Math.random() < 0.5) continue;
            key(m, next + dt + Math.random() * 0.05, 0.75 + Math.random() * 0.25);
          }
        }
        next += BAR;
        bar++;
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return {
      stop: () => {
        clearInterval(id);
        // o eco fica realimentando: desliga depois que o fade de saída terminar
        setTimeout(() => {
          try { fb.disconnect(); bus.disconnect(); } catch (e) { /* já desligado */ }
        }, 4000);
      },
    };
  }

  // --- Ambiente em loop ---
  ambient(kind) {
    if (!this.ctx) return;
    this.stopAmbient(0.8);
    const ctx = this.ctx;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, ctx.currentTime);
    out.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 2.5);
    out.connect(this.master);
    const nodes = [];

    const osc = (freq, type, vol) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = vol;
      o.connect(g).connect(out);
      o.start();
      nodes.push(o);
      return o;
    };
    // ruído de fundo: marrom por padrão, sempre passando por um passa-baixa extra
    // (fundo contínuo com agudo cansa o ouvido e vira chiado)
    const noise = (freq, q, vol, type = 'lowpass', buf = this.brownBuf) => {
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = vol;
      const soft = ctx.createBiquadFilter();
      soft.type = 'lowpass';
      soft.frequency.value = Math.min(2400, Math.max(600, freq * 2.2));
      soft.Q.value = 0.5;
      s.connect(f).connect(soft).connect(g).connect(out);
      s.start();
      nodes.push(s);
      return g;
    };

    if (kind === 'menu') {
      osc(55, 'sine', 0.07);
      osc(82.6, 'sine', 0.04);
      osc(110.3, 'triangle', 0.012);
      const air = noise(900, 0.7, 0.012, 'bandpass', this.pinkBuf);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.08;
      const lg = ctx.createGain();
      lg.gain.value = 0.008;
      lfo.connect(lg).connect(air.gain);
      lfo.start();
      nodes.push(lfo);
    } else if (kind === 'quarto') {
      noise(420, 0.5, 0.014); // ar do quarto / cidade distante, bem no fundo
      osc(73.4, 'sine', 0.012); // ré grave: a "nota" do quarto, combina com a trilha
      nodes.push(this._quartoMusic(out));
    }
    if (kind === 'parque') {
      noise(520, 0.8, 0.05, 'bandpass', this.pinkBuf); // gente conversando
      const chatter = noise(1100, 1.1, 0.012, 'bandpass', this.pinkBuf);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.23;
      const lg = ctx.createGain();
      lg.gain.value = 0.009;
      lfo.connect(lg).connect(chatter.gain);
      lfo.start();
      nodes.push(lfo);
      noise(160, 0.6, 0.012); // gerador e o ronco da cidade
      // valsa do carrossel ao longe (realejo), abafada
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1500;
      const mg = ctx.createGain();
      mg.gain.value = 0.55;
      lp.connect(mg).connect(out);
      const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
      const note = (m, t0, dur, vol, type = 'triangle', detune = 0) => {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = midi(m);
        o.detune.value = detune;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g).connect(lp);
        o.start(t0);
        o.stop(t0 + dur + 0.05);
      };
      const MEL = [[[76, 2], [79, 1]], [[84, 2], [83, 1]], [[81, 2], [79, 1]], [[74, 3]], [[74, 2], [77, 1]], [[83, 2], [81, 1]], [[79, 2], [76, 1]], [[72, 3]],
        [[77, 2], [81, 1]], [[84, 2], [81, 1]], [[79, 2], [76, 1]], [[72, 1], [76, 1], [79, 1]], [[81, 2], [79, 1]], [[77, 1], [76, 1], [74, 1]], [[72, 3]], [[0, 3]]];
      const CH = { C: [48, [60, 64, 67]], G: [43, [59, 62, 65]], F: [41, [60, 65, 69]] };
      const PROG = 'CCGGGGCCFFCCGGCC';
      const beat = 0.4;
      let bar = 0, next = ctx.currentTime + 0.3;
      const tick = () => {
        while (next < ctx.currentTime + 0.6) {
          const [root, chord] = CH[PROG[bar % 16]];
          note(root, next, beat * 0.9, 0.05, 'triangle');
          for (let b = 1; b < 3; b++) chord.forEach((m) => note(m, next + b * beat, beat * 0.5, 0.012, 'square'));
          let tt = next;
          for (const [m, beats] of MEL[bar % 16]) {
            if (m) {
              note(m, tt, beats * beat * 0.95, 0.03, 'triangle');
              note(m, tt, beats * beat * 0.95, 0.012, 'sine', 7); // segundo tubo levemente desafinado
            }
            tt += beats * beat;
          }
          // sininho de alguma barraca de vez em quando
          if (Math.random() < 0.18) [1568, 2093, 2637].forEach((f, i) => this.tone(f, { type: 'triangle', dur: 0.25, vol: 0.006, delay: next - ctx.currentTime + 0.5 + i * 0.09, pan: Math.random() * 1.6 - 0.8 }));
          next += beat * 3;
          bar++;
        }
      };
      tick();
      const id = setInterval(tick, 120);
      nodes.push({ stop: () => clearInterval(id) });
    }
    this.ambientNodes = { out, nodes };
  }

  stopAmbient(fade = 1) {
    if (!this.ctx || !this.ambientNodes) return;
    const { out, nodes } = this.ambientNodes;
    const t = this.ctx.currentTime;
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
    out.gain.exponentialRampToValueAtTime(0.0001, t + fade);
    nodes.forEach((n) => n.stop(t + fade + 0.1));
    this.ambientNodes = null;
  }
}
